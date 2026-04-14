<script lang="ts">
	/**
	 * Hero — full-width page hero with background image, headline, subheadline, and CTAs.
	 * The image is darkened with an overlay to ensure text contrast.
	 */
	import type { SanityImage } from '$lib/types';

	interface Props {
		headline: string;
		subheadline?: string;
		image?: SanityImage | null;
		primaryCtaLabel?: string;
		primaryCtaHref?: string;
		secondaryCtaLabel?: string;
		secondaryCtaHref?: string;
	}

	let {
		headline,
		subheadline,
		image,
		primaryCtaLabel = 'Get a Free Quote',
		primaryCtaHref = '/contact',
		secondaryCtaLabel,
		secondaryCtaHref
	}: Props = $props();

	const hasImage = $derived(Boolean(image?.url));
</script>

<section
	class="relative isolate overflow-hidden py-28 lg:py-40 bg-gray-900 h-dvh flex items-center justify-center"
	style={hasImage ? `background-image: url('${image!.url}'); background-size: cover; background-position: center;` : ''}
>
	<!-- Darkening overlay — only rendered when a background image is present -->
	{#if hasImage}
		<div class="absolute inset-0 -z-10 bg-black/55" aria-hidden="true"></div>
	{/if}

	<div class="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center ">
		<h1
			class="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 {hasImage
				? 'text-white'
				: 'text-content-heading'}"
		>
			{headline}
		</h1>

		{#if subheadline}
			<p
				class="text-xl leading-relaxed mb-10 max-w-2xl mx-auto {hasImage
					? 'text-white/85'
					: 'text-content-body'}"
			>
				{subheadline}
			</p>
		{/if}

		<div class="flex flex-wrap justify-center gap-4 ">
			<a
				href={primaryCtaHref}
				class="inline-flex items-center px-7 py-3.5 rounded-md font-semibold transition-colors shadow-sm bg-brand-primary text-white hover:bg-brand-primary/90"
			>
				{primaryCtaLabel}
			</a>
			{#if secondaryCtaLabel && secondaryCtaHref}
				<a
					href={secondaryCtaHref}
					class="inline-flex items-center px-7 py-3.5 rounded-md font-semibold transition-colors border-2 {hasImage
						? 'border-white text-white hover:bg-white/15'
						: 'border-brand-primary text-brand-primary hover:bg-surface-overlay'}"
				>
					{secondaryCtaLabel}
				</a>
			{/if}
		</div>
	</div>
</section>
