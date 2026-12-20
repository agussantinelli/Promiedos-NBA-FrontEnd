import { env } from '$env/dynamic/public';
import type { ApiErrorPayload } from '$lib/types/api';

const REQUEST_TIMEOUT_MS = 10_000;

export class ApiError extends Error {
	readonly status: number;

	constructor(status: number, message: string) {
		super(message);
		this.name = 'ApiError';
		this.status = status;
	}
}

export interface ApiRequestOptions {
	fetchFn?: typeof fetch;
	baseUrl?: string;
	timeoutMs?: number;
}

function normalizeBaseUrl(baseUrl?: string): string {
	const raw = baseUrl?.trim() || env.PUBLIC_API_URL?.trim();
	if (!raw) {
		throw new ApiError(500, 'Missing required environment variable: PUBLIC_API_URL');
	}
	return raw.replace(/\/+$/, '');
}

async function parseErrorMessage(response: Response): Promise<string> {
	try {
		const body = (await response.json()) as ApiErrorPayload;
		if (body.message) {
			return body.message;
		}
		if (body.error) {
			return body.error;
		}
	} catch {
		return `Error HTTP ${response.status}`;
	}
	return `Error HTTP ${response.status}`;
}

export async function apiGet<T>(path: string, options: ApiRequestOptions = {}): Promise<T> {
	const fetchImpl = options.fetchFn ?? fetch;
	const baseUrl = normalizeBaseUrl(options.baseUrl);
	const normalizedPath = path.startsWith('/') ? path : `/${path}`;
	const url = `${baseUrl}${normalizedPath}`;

	let response: Response;
	try {
		response = await fetchImpl(url, {
			method: 'GET',
			headers: {
				Accept: 'application/json',
			},
			signal: AbortSignal.timeout(options.timeoutMs ?? REQUEST_TIMEOUT_MS),
		});
	} catch (err) {
		if (err instanceof Error && err.name === 'TimeoutError') {
			throw new ApiError(504, 'Tiempo de espera agotado al conectar con el servidor.');
		}
		throw new ApiError(503, 'No se pudo conectar con el servidor de Promiedos NBA.');
	}

	if (!response.ok) {
		const message = await parseErrorMessage(response);
		throw new ApiError(response.status, message);
	}

	return (await response.json()) as T;
}
