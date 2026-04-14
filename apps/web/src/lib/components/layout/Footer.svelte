<script lang="ts">
	/**
	 * Site Footer — CMS-connected.
	 *
	 * Accepts CMS props from (app)/+layout.svelte (sourced from Sanity).
	 * Displays hardcoded fallback values when Sanity is not configured.
	 */
	import type { BusinessAddress, SocialProfile, FooterSettings } from '$lib/types';

	interface Props {
		businessName?: string;
		tagline?: string;
		phone?: string;
		email?: string;
		address?: BusinessAddress | null;
		socialProfiles?: SocialProfile[] | null;
		footerSettings?: FooterSettings | null;
	}

	let {
		businessName = 'Your Business Name',
		tagline = 'Professional Service You Can Trust',
		phone = '(555) 123-4567',
		email = 'hello@yourbusiness.com',
		address,
		socialProfiles,
		footerSettings
	}: Props = $props();

	const year = new Date().getFullYear();

	// Use Sanity footer columns when available; fall back to static defaults
	const footerColumns = $derived(
		footerSettings?.columns?.length
			? footerSettings.columns
			: [
					{
						_key: 'services',
						heading: 'Services',
						links: [{ _key: 'all-services', label: 'All Services', href: '/services' }]
					},
					{
						_key: 'company',
						heading: 'Company',
						links: [
							{ _key: 'about', label: 'About Us', href: '/about' },
							{ _key: 'areas', label: 'Service Areas', href: '/service-areas' },
							{ _key: 'blog', label: 'Blog', href: '/blog' },
							{ _key: 'faq', label: 'FAQ', href: '/faq' },
							{ _key: 'contact', label: 'Contact', href: '/contact' }
						]
					},
					{
						_key: 'legal',
						heading: 'Legal',
						links: [
							{ _key: 'privacy', label: 'Privacy Policy', href: '/privacy' },
							{ _key: 'terms', label: 'Terms of Service', href: '/terms' }
						]
					}
				]
	);

	const copyrightText = $derived(footerSettings?.copyrightText ?? businessName);

	// Format the address for display
	const formattedAddress = $derived(
		address
			? [
					address.street,
					[address.city, address.state].filter(Boolean).join(', '),
					address.zip
				]
					.filter(Boolean)
					.join(', ')
			: '123 Main Street, City, ST 00000'
	);
</script>

<footer class="bg-surface-raised border-t border-border-default mt-auto">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">

		<!-- ── Main Footer Grid ──────────────────────────────────── -->
		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">

			<!-- ── Brand + Contact Column ─────────────────────── -->
			<div class="lg:col-span-1">
				<p class="font-display text-xl font-bold text-text-primary mb-2">
					{businessName}
				</p>

				{#if tagline}
					<p class="text-sm text-text-muted mb-5 leading-relaxed">{tagline}</p>
				{/if}

				<address class="not-italic space-y-1.5 text-sm text-text-secondary mb-6">
					{#if phone}
						<p>
							<a href="tel:{phone.replace(/\D/g, '')}" class="hover:text-text-primary transition-colors">
								{phone}
							</a>
						</p>
					{/if}
					{#if email}
						<p>
							<a href="mailto:{email}" class="hover:text-text-primary transition-colors">
								{email}
							</a>
						</p>
					{/if}
					<p>{formattedAddress}</p>
				</address>

				<!-- Social profiles from Sanity, with text labels -->
				{#if socialProfiles?.length}
					<div class="flex flex-wrap items-center gap-3">
						{#each socialProfiles as profile (profile._key)}
							<a
								href={profile.url}
								aria-label={profile.label ?? `Follow us on ${profile.platform}`}
								class="text-sm text-text-muted hover:text-text-primary transition-colors capitalize"
								target="_blank"
								rel="noopener noreferrer"
							>
								{profile.platform}
							</a>
						{/each}
					</div>
				{/if}
			</div>

			<!-- ── Dynamic Link Columns (from Sanity or fallback) ── -->
			{#each footerColumns as column (column._key)}
				<div>
					<h3 class="text-xs font-semibold text-text-primary uppercase tracking-widest mb-4">
						{column.heading}
					</h3>
					<ul class="space-y-2.5">
						{#each column.links as link (link._key)}
							<li>
								<a href={link.href} class="text-sm text-text-muted hover:text-text-primary transition-colors">
									{link.label}
								</a>
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>

		<!-- ── Footer Bottom Bar ─────────────────────────────────── -->
		<div class="mt-12 pt-8 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4">
			<p class="text-sm text-text-muted">
				&copy; {year} {copyrightText}. All rights reserved.
			</p>

			<!-- Bottom links (Privacy, Terms, etc.) from Sanity -->
			{#if footerSettings?.bottomLinks?.length}
				<div class="flex items-center gap-4">
					{#each footerSettings.bottomLinks as link (link._key)}
						<a href={link.href} class="text-xs text-text-muted hover:text-text-primary transition-colors">
							{link.label}
						</a>
					{/each}
				</div>
			{/if}
		</div>
	</div>
</footer>
