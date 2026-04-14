<script lang="ts">
	/**
	 * BlogCard — card linking to a blog post detail page.
	 */
	import type { SanityImage, PostCategory } from '$lib/types';

	interface Props {
		title: string;
		slug: string;
		excerpt?: string;
		featuredImage?: SanityImage | null;
		publishedAt: string;
		categories?: PostCategory[];
	}

	let { title, slug, excerpt, featuredImage, publishedAt, categories }: Props = $props();

	const formattedDate = $derived(
		publishedAt
			? new Date(publishedAt).toLocaleDateString('en-US', {
					year: 'numeric',
					month: 'long',
					day: 'numeric'
				})
			: ''
	);
</script>

<article>
	<a
		href="/blog/{slug}"
		class="group block bg-surface-raised border border-border-default rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow h-full"
	>
		{#if featuredImage?.url}
			<div class="aspect-[16/9] overflow-hidden">
				<img
					src={featuredImage.url}
					alt={featuredImage.alt ?? title}
					class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
					loading="lazy"
				/>
			</div>
		{/if}

		<div class="p-5 flex flex-col gap-3">
			<!-- Categories -->
			{#if categories?.length}
				<div class="flex flex-wrap gap-2">
					{#each categories as category (category._id)}
						<span
							class="text-xs font-medium text-brand-primary bg-surface-overlay px-2.5 py-1 rounded-full"
						>
							{category.title}
						</span>
					{/each}
				</div>
			{/if}

			<h3
				class="font-display text-lg font-semibold text-text-primary group-hover:text-brand-primary transition-colors line-clamp-2"
			>
				{title}
			</h3>

			{#if excerpt}
				<p class="text-sm text-text-secondary leading-relaxed line-clamp-3">{excerpt}</p>
			{/if}

			{#if formattedDate}
				<time datetime={publishedAt} class="text-xs text-text-muted mt-auto">
					{formattedDate}
				</time>
			{/if}
		</div>
	</a>
</article>
