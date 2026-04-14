/**
 * Better Auth extension stub.
 *
 * This is a documentation stub only — do not implement a full auth system
 * in the base template. Replace with Better Auth initialization when a
 * specific project requires gated content or account workflows.
 *
 * Enable: set features.auth.betterAuth = true in src/lib/config/features.ts
 *
 * See docs/extensions/BETTER_AUTH.md for the full integration guide.
 */

/**
 * Returns the current session, or null if no auth is configured.
 *
 * Replace this stub with Better Auth's `auth.api.getSession()` call
 * and configure SvelteKit hooks.server.ts for session injection.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function getSession(): Promise<null> {
	// Replace this stub with Better Auth initialization when auth is needed
	// for a specific project. See docs/extensions/BETTER_AUTH.md.
	return null;
}
