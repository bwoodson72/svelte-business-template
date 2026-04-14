// @ts-nocheck
import type { LayoutLoad } from './$types';

/**
 * App shell layout load.
 * Site-wide data (siteSettings, navigation, footerSettings) flows down
 * automatically from the root +layout.server.ts via SvelteKit data merging.
 * Individual pages declare their own prerender setting.
 */
export const load = async () => {
	return {};
};
;null as any as LayoutLoad;