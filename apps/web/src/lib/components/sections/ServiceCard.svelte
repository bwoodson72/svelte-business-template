<script lang="ts">
	/**
	 * ServiceCard — card linking to a service detail page.
	 */
	import type { SanityImage } from '$lib/types';

	interface Props {
		title: string;
		shortDescription?: string;
		slug: string;
		image?: SanityImage | null;
	}

	let { title, shortDescription, slug, image }: Props = $props();
</script>

<article>
	<a
		href="/services/{slug}"
		class="group block bg-surface-raised border border-border-default rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow h-full"
	>
		{#if image?.url}
			<div class="aspect-[16/9] overflow-hidden">
				<img
					src={image.url}
					alt={image.alt ?? title}
					class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
					loading="lazy"
				/>
			</div>
		{:else}
			<div
				class="aspect-[16/9] bg-surface-overlay flex items-center justify-center"
				aria-hidden="true"
			>
				<span class="text-text-muted text-sm">Service image</span>
			</div>
		{/if}

		<div class="p-5">
			<h3
				class="font-display text-lg font-semibold text-text-primary mb-2 group-hover:text-brand-primary transition-colors"
			>
				{title}
			</h3>
			{#if shortDescription}
				<p class="text-sm text-text-secondary leading-relaxed line-clamp-3">{shortDescription}</p>
			{/if}
			<span
				class="inline-block mt-4 text-sm font-semibold text-brand-primary group-hover:underline"
			>
				Learn more →
			</span>
		</div>
	</a>
</article>
