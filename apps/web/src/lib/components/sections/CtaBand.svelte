<script lang="ts">
	/**
	 * CtaBand — full-width call-to-action section with dark/brand background.
	 */

	interface Props {
		headline: string;
		body?: string;
		primaryCtaLabel?: string;
		primaryCtaHref?: string;
		secondaryCtaLabel?: string;
		secondaryCtaHref?: string;
	}

	let {
		headline,
		body,
		primaryCtaLabel = 'Get a Free Quote',
		primaryCtaHref = '/contact',
		secondaryCtaLabel,
		secondaryCtaHref
	}: Props = $props();
</script>

<section class="bg-brand-primary py-16 md:py-20">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
		<h2 class="font-display text-3xl md:text-4xl font-bold text-text-on-brand mb-4">
			{headline}
		</h2>
		{#if body}
			<p class="text-lg text-text-on-brand opacity-90 mb-8 max-w-2xl mx-auto leading-relaxed">
				{body}
			</p>
		{/if}
		<div class="flex flex-wrap items-center justify-center gap-4">
			<a
				href={primaryCtaHref}
				class="inline-flex items-center px-8 py-3.5 bg-text-on-brand text-brand-primary rounded-md font-bold hover:opacity-90 transition-opacity shadow-md"
			>
				{primaryCtaLabel}
			</a>
			{#if secondaryCtaLabel && secondaryCtaHref}
				<a
					href={secondaryCtaHref}
					class="inline-flex items-center px-8 py-3.5 border-2 border-text-on-brand text-text-on-brand rounded-md font-semibold hover:bg-white/10 transition-colors"
				>
					{secondaryCtaLabel}
				</a>
			{/if}
		</div>
	</div>
</section>
