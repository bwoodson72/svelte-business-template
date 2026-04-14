/**
 * Server-side site configuration.
 *
 * Used by email templates when Sanity data is not available at send time
 * (e.g., queue-based flows, background jobs).
 *
 * Keep in sync with Sanity siteSettings — these are used when Sanity is not
 * available at email send time (e.g. queue-based flows).
 *
 * Replace placeholder values during per-client project setup.
 */
export const siteConfig = {
	businessName: process.env.SITE_BUSINESS_NAME ?? 'Your Business Name',
	primaryPhone: process.env.SITE_PRIMARY_PHONE ?? '(555) 123-4567',
	email: process.env.SITE_EMAIL ?? 'hello@yourbusiness.com',
	address: process.env.SITE_ADDRESS ?? '123 Main Street, City, ST 00000',
	replyWithinHours: 24
} as const;
