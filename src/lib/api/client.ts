import { treaty } from '@elysiajs/eden';
import { env } from '$env/dynamic/public';
import type { PromiedosApi } from '$lib/api/contract';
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

function extractErrorMessage(status: number, value: unknown): string {
	if (typeof value === 'string' && value.trim()) {
		return value;
	}
	if (typeof value === 'object' && value !== null) {
		const payload = value as ApiErrorPayload;
		if (payload.message) {
			return payload.message;
		}
		if (payload.error) {
			return payload.error;
		}
	}
	return `Error HTTP ${status}`;
}

export function createApiClient(options: ApiRequestOptions = {}) {
	const baseUrl = normalizeBaseUrl(options.baseUrl);
	const fetchImpl = options.fetchFn ?? fetch;
	const timeoutMs = options.timeoutMs ?? REQUEST_TIMEOUT_MS;

	return treaty<PromiedosApi>(baseUrl, {
		parseDate: false,
		fetcher: async (input, init) => {
			try {
				return await fetchImpl(input, {
					...init,
					signal: init?.signal ?? AbortSignal.timeout(timeoutMs),
				});
			} catch (err) {
				if (err instanceof Error && err.name === 'TimeoutError') {
					throw new ApiError(504, 'Tiempo de espera agotado al conectar con el servidor.');
				}
				throw new ApiError(503, 'No se pudo conectar con el servidor de Promiedos NBA.');
			}
		},
	});
}

export function unwrapEdenResponse<T>(result: {
	data: T | null;
	error: { status: unknown; value: unknown } | null;
	status?: number;
}): T {
	if (result.error) {
		if (result.error.value instanceof ApiError) {
			throw result.error.value;
		}
		const status =
			typeof result.error.status === 'number'
				? result.error.status
				: typeof result.status === 'number'
					? result.status
					: 500;
		throw new ApiError(status, extractErrorMessage(status, result.error.value));
	}
	return result.data as T;
}
