// @ts-nocheck
import type { LayoutServerLoad } from './$types';
import { client, isSanityConfigured } from '$lib/sanity/client';
import {
	getSiteSettings,
	getNavigation,
	getFooterSettings
} from '$lib/sanity/queries';
import type { SiteSettings, Navigation, FooterSettings } from '$lib/types';

/**
 * Root layout server load.
 *
 * Fetches site-wide content (site settings, navigation, footer) from Sanity
 * on every request. This data is available to all child layouts via `data`.
 *
 * Gracefully returns nulls when Sanity is not yet configured (fresh template setup).
 */
export const load = async () => {
	if (!isSanityConfigured()) {
		console.warn(
			'[layout.server] Sanity is not configured. ' +
				'Copy .env.example → .env and set SANITY_PROJECT_ID to enable CMS data.'
		);
		return {
			siteSettings: null as SiteSettings | null,
			navigation: null as Navigation | null,
			footerSettings: null as FooterSettings | null
		};
	}

	try {
		const [siteSettings, navigation, footerSettings] = await Promise.all([
			client.fetch<SiteSettings>(getSiteSettings),
			client.fetch<Navigation>(getNavigation),
			client.fetch<FooterSettings>(getFooterSettings)
		]);

		return { siteSettings, navigation, footerSettings };
	} catch (error) {
		console.error('[layout.server] Sanity fetch error:', error);
		return {
			siteSettings: null as SiteSettings | null,
			navigation: null as Navigation | null,
			footerSettings: null as FooterSettings | null
		};
	}
};
;null as any as LayoutServerLoad;