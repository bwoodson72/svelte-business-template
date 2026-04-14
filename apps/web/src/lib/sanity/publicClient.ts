/**
 * Public Sanity client — safe for universal load functions (+page.ts).
 *
 * Uses PUBLIC_ environment variables only, so this module can be imported
 * in any context: server, client, universal load functions.
 *
 * For server-only contexts (secret token, preview), use client.ts instead.
 */
import { createClient } from '@sanity/client';
import { env } from '$env/dynamic/public';

export const publicClient = createClient({
	projectId: env.PUBLIC_SANITY_PROJECT_ID ?? '',
	dataset: env.PUBLIC_SANITY_DATASET ?? 'production',
	apiVersion: '2024-01-01',
	useCdn: true
});

/** Returns true if the public Sanity env vars are configured. */
export function isPublicSanityConfigured(): boolean {
	return Boolean(env.PUBLIC_SANITY_PROJECT_ID);
}
