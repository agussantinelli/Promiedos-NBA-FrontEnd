import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	plugins: [sveltekit()],
	ssr: {
		noExternal: ['@lucide/svelte'],
	},
	test: {
		exclude: ['tests/e2e/**', '**/node_modules/**', '**/.svelte-kit/**'],
	},
});
