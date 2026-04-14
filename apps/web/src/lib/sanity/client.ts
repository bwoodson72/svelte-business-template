/**
 * Sanity server-side client.
 *
 * SERVER-ONLY: This module imports $env/dynamic/private.
 * SvelteKit will throw a build error if it is imported in any
 * client-side context (+page.svelte, +layout.svelte, browser code, etc.).
 *
 * Use only in:
 *   - +layout.server.ts
 *   - +page.server.ts
 *   - +server.ts (API routes)
 */
import { createClient } from '@sanity/client';
import { env } from '$env/dynamic/private';

const projectId = env.SANITY_PROJECT_ID ?? '';
const dataset = env.SANITY_DATASET ?? 'production';
const apiVersion = env.SANITY_API_VERSION ?? '2024-01-01';

/** Public CDN client — for standard server-side data fetching. */
export const client = createClient({
	projectId,
	dataset,
	apiVersion,
	useCdn: true
});

/**
 * Preview / write client — uses the API token.
 * Required for draft document access and mutating data.
 * Falls back to the standard client if no token is configured.
 */
export const previewClient = createClient({
	projectId,
	dataset,
	apiVersion,
	useCdn: false,
	token: env.SANITY_API_TOKEN ?? undefined
});

/** Returns true if Sanity environment variables are configured. */
export function isSanityConfigured(): boolean {
	return Boolean(projectId && projectId !== '');
}
