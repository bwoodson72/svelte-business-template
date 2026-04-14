/**
 * Feature flags for optional extensions.
 *
 * All flags default to false. Activating an extension requires:
 *   1. Setting the flag to true here
 *   2. Adding the required env vars to .env
 *   3. Reading the extension's doc in docs/extensions/
 *
 * These are code-level toggles, not runtime env-var toggles.
 * They control whether extension modules are called at all.
 *
 * See docs/extensions/README.md for the full extension guide.
 */
export const features = {
	crm: {
		/** Push leads to HubSpot CRM. Requires HUBSPOT_API_KEY. */
		hubspot: false,
		/** Push leads to Pipedrive CRM. Requires PIPEDRIVE_API_TOKEN. */
		pipedrive: false
	},
	booking: {
		/** Render a Calendly inline embed. Requires a Calendly URL prop. */
		calendly: false,
		/** Render a Square Appointments embed. Requires a Square embed URL prop. */
		square: false
	},
	payments: {
		/** Enable Stripe deposit checkout flow. Requires STRIPE_SECRET_KEY. */
		stripe: false
	},
	auth: {
		/** Enable Better Auth session handling. See docs/extensions/BETTER_AUTH.md. */
		betterAuth: false
	}
} as const;

export type Features = typeof features;

/**
 * Read a nested feature flag by dot-notation path.
 *
 * @example
 * isEnabled('crm.hubspot')    // → false
 * isEnabled('payments.stripe') // → false
 */
export function isEnabled(flag: string): boolean {
	const parts = flag.split('.');
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	let node: any = features;
	for (const part of parts) {
		if (node == null || typeof node !== 'object') return false;
		node = node[part];
	}
	return node === true;
}
