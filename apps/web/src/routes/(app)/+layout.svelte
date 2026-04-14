<script lang="ts">
	/**
	 * Application shell layout.
	 *
	 * Receives siteSettings, navigation, and footerSettings from the root
	 * +layout.server.ts via SvelteKit's automatic data merging, then passes
	 * the relevant slices to Header and Footer.
	 */
	import Header from '$lib/components/layout/Header.svelte';
	import Footer from '$lib/components/layout/Footer.svelte';
	import type { SiteSettings, Navigation, FooterSettings } from '$lib/types';
	import type { Snippet } from 'svelte';

	interface Props {
		data: {
			siteSettings?: SiteSettings | null;
			navigation?: Navigation | null;
			footerSettings?: FooterSettings | null;
		};
		children: Snippet;
	}

	let { data, children }: Props = $props();

	const siteSettings = $derived(data.siteSettings);
	const navigation = $derived(data.navigation);
	const footerSettings = $derived(data.footerSettings);
</script>

<Header
	businessName={siteSettings?.businessName}
	navItems={navigation?.items}
	primaryCtaLabel={siteSettings?.primaryCtaLabel}
	primaryCtaHref={siteSettings?.primaryCtaHref}
/>

<main id="main-content" tabindex="-1">
	{@render children()}
</main>

<Footer
	businessName={siteSettings?.businessName}
	tagline={siteSettings?.tagline}
	phone={siteSettings?.primaryPhone}
	email={siteSettings?.email}
	address={siteSettings?.address}
	socialProfiles={siteSettings?.socialProfiles}
	footerSettings={footerSettings}
/>
