<script lang="ts">
	/**
	 * TestimonialCard — single testimonial with star rating.
	 */

	interface Props {
		authorName: string;
		authorTitle?: string;
		body: string;
		rating?: number;
		source?: string;
	}

	let { authorName, authorTitle, body, rating, source }: Props = $props();

	const stars = $derived(Math.min(5, Math.max(0, Math.round(rating ?? 5))));
</script>

<article
	class="bg-surface-raised border border-border-default rounded-lg p-6 shadow-sm flex flex-col gap-4 h-full"
>
	<!-- Star rating -->
	{#if rating}
		<div class="flex gap-0.5" aria-label="{stars} out of 5 stars">
			{#each { length: 5 } as _, i}
				<svg
					width="18"
					height="18"
					viewBox="0 0 24 24"
					fill={i < stars ? '#f59e0b' : 'none'}
					stroke={i < stars ? '#f59e0b' : '#d1d5db'}
					stroke-width="1.5"
					aria-hidden="true"
				>
					<polygon
						points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
					/>
				</svg>
			{/each}
		</div>
	{/if}

	<!-- Quote body -->
	<blockquote class="text-text-secondary leading-relaxed italic flex-1">
		"{body}"
	</blockquote>

	<!-- Author -->
	<footer class="flex items-center justify-between gap-2">
		<div>
			<p class="font-semibold text-text-primary text-sm">{authorName}</p>
			{#if authorTitle}
				<p class="text-xs text-text-muted">{authorTitle}</p>
			{/if}
		</div>
		{#if source}
			<span class="text-xs text-text-muted bg-surface-overlay px-2 py-1 rounded-full"
				>{source}</span
			>
		{/if}
	</footer>
</article>
