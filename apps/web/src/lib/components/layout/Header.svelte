<script lang="ts">
	/**
	 * Site Header — CMS-connected.
	 *
	 * Accepts CMS props from (app)/+layout.svelte (sourced from Sanity).
	 * All props have sensible fallback values so the header renders correctly
	 * before Sanity is configured and during template setup.
	 */
	import type { NavItem } from '$lib/types';

	interface Props {
		/** Business name shown as the text logo. */
		businessName?: string;
		/** Navigation items from Sanity navigation document. */
		navItems?: NavItem[];
		/** Primary CTA button label. */
		primaryCtaLabel?: string;
		/** Primary CTA button URL. */
		primaryCtaHref?: string;
	}

	let {
		businessName = 'Your Business Name',
		navItems,
		primaryCtaLabel = 'Get a Free Quote',
		primaryCtaHref = '/contact'
	}: Props = $props();
    $inspect(primaryCtaHref,primaryCtaLabel
	);
	// Fallback navigation used when Sanity is not yet configured
	const fallbackNavLinks: NavItem[] = [
		{ _key: 'home', label: 'Home', href: '/' },
		{ _key: 'about', label: 'About', href: '/about' },
		{ _key: 'services', label: 'Services', href: '/services' },
		{ _key: 'areas', label: 'Service Areas', href: '/service-areas' },
		{ _key: 'blog', label: 'Blog', href: '/blog' },
		{ _key: 'faq', label: 'FAQ', href: '/faq' },
		{ _key: 'contact', label: 'Contact', href: '/contact' }
	];

	const navLinks = $derived(navItems?.length ? navItems : fallbackNavLinks);

	let isMenuOpen = $state(false);

	function toggleMenu() {
		isMenuOpen = !isMenuOpen;
	}

	function closeMenu() {
		isMenuOpen = false;
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape' && isMenuOpen) {
			closeMenu();
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

<header class="sticky top-0 z-50 bg-surface-base border-b border-border-default shadow-sm">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="flex items-center justify-between h-16 lg:h-20">

			<!-- ── Business Name / Logo ─────────────────────────── -->
			<a
				href="/"
				class="font-display text-xl font-bold text-text-primary hover:text-brand-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 rounded-sm"
				aria-label="{businessName} — home"
			>
				{businessName}
			</a>

			<!-- ── Desktop Navigation ──────────────────────────── -->
			<nav aria-label="Main navigation" class="hidden lg:flex items-center gap-1">
				{#each navLinks as link (link._key)}
					<a
						href={link.href}
						class="px-3 py-2 rounded-md text-lg font-medium text-text-secondary hover:text-text-primary hover:bg-surface-overlay transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
					>
						{link.label}
					</a>
				{/each}
			</nav>

			<!-- ── Desktop CTA ─────────────────────────────────── -->
			<a
				href={primaryCtaHref}
				class="hidden lg:inline-flex items-center px-5 py-2.5 bg-brand-primary text-text-on-brand rounded-md text-sm font-semibold hover:bg-brand-primary-hover transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2"
			>
				{primaryCtaLabel}
			</a>

			<!-- ── Mobile Menu Toggle ──────────────────────────── -->
			<button
				type="button"
				class="lg:hidden inline-flex items-center justify-center p-2 rounded-md text-text-secondary hover:text-text-primary hover:bg-surface-overlay transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
				aria-label="Toggle navigation menu"
				aria-expanded={isMenuOpen}
				aria-controls="mobile-menu"
				onclick={toggleMenu}
			>
				{#if isMenuOpen}
					<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
						<line x1="18" y1="6" x2="6" y2="18" />
						<line x1="6" y1="6" x2="18" y2="18" />
					</svg>
				{:else}
					<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
						<line x1="3" y1="6" x2="21" y2="6" />
						<line x1="3" y1="12" x2="21" y2="12" />
						<line x1="3" y1="18" x2="21" y2="18" />
					</svg>
				{/if}
			</button>
		</div>
	</div>

	<!-- ── Mobile Navigation Drawer ──────────────────────────────── -->
	{#if isMenuOpen}
		<div id="mobile-menu" class="lg:hidden border-t border-border-default bg-surface-base">
			<nav aria-label="Mobile navigation" class="px-4 py-4 flex flex-col gap-1">
				{#each navLinks as link (link._key)}
					<a
						href={link.href}
						class="px-3 py-2.5 rounded-md text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-surface-overlay transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
						onclick={closeMenu}
					>
						{link.label}
					</a>
				{/each}

				<a
					href={primaryCtaHref}
					class="mt-3 px-5 py-3 bg-brand-primary text-text-on-brand rounded-md text-sm font-semibold hover:bg-brand-primary-hover transition-colors text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2"
					onclick={closeMenu}
				>
					{primaryCtaLabel}
				</a>
			</nav>
		</div>
	{/if}
</header>
