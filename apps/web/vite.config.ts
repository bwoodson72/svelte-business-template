import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		// tailwindcss() must come before sveltekit() so CSS transforms run first
		tailwindcss(),
		sveltekit()
	],
	// Deduplicate React instances so Sanity Studio's hooks work correctly
	resolve: {
		dedupe: ['react', 'react-dom', 'react-is']
	},
	optimizeDeps: {
		// Pre-bundle React so it's available before the Studio mounts
		include: ['react', 'react-dom']
	}
});
