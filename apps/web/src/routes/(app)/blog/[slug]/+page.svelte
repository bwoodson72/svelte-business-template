<script lang="ts">
	import type { PageData } from './$types';
	import PortableText from '$lib/components/sections/PortableText.svelte';
	import CtaBand from '$lib/components/sections/CtaBand.svelte';
	import Container from '$lib/components/ui/Container.svelte';
	import SectionWrapper from '$lib/components/ui/SectionWrapper.svelte';

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();

	const post = $derived(data.post);

	const formattedDate = $derived(
		post?.publishedAt
			? new Date(post.publishedAt).toLocaleDateString('en-US', {
					year: 'numeric',
					month: 'long',
					day: 'numeric'
				})
			: ''
	);
</script>

<svelte:head>
	<title>{post?.seo?.seoTitle ?? post?.title ?? 'Blog Post'}</title>
	{#if post?.seo?.metaDescription}
		<meta name="description" content={post.seo.metaDescription} />
	{/if}
</svelte:head>

{#if post}
	<!-- 1. Article Header -->
	<header class="bg-surface-base py-12 md:py-20 border-b border-border-default">
		<Container class="max-w-3xl">
			<!-- Categories -->
			{#if post.categories?.length}
				<div class="flex flex-wrap gap-2 mb-4">
					{#each post.categories as category (category._id)}
						<a
							href="/blog?category={category.slug}"
							class="text-xs font-medium text-brand-primary bg-surface-overlay px-2.5 py-1 rounded-full hover:bg-surface-muted transition-colors"
						>
							{category.title}
						</a>
					{/each}
				</div>
			{/if}

			<h1 class="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary mb-6">
				{post.title}
			</h1>

			<!-- Meta: date + author -->
			<div class="flex flex-wrap items-center gap-4 text-sm text-text-muted">
				{#if formattedDate}
					<time datetime={post.publishedAt}>{formattedDate}</time>
				{/if}
				{#if post.author}
					<span>by <span class="font-medium text-text-secondary">{post.author.name}</span></span>
				{/if}
			</div>
		</Container>
	</header>

	<!-- 2. Featured Image -->
	{#if post.featuredImage?.url}
		<div class="bg-surface-raised">
			<Container class="max-w-4xl py-8">
				<img
					src={post.featuredImage.url}
					alt={post.featuredImage.alt ?? post.title}
					class="w-full aspect-[16/9] object-cover rounded-xl shadow-md"
				/>
			</Container>
		</div>
	{/if}

	<!-- 3. Article Body -->
	{#if post.body}
		<SectionWrapper id="article-body" class="bg-surface-base">
			<Container class="max-w-3xl">
				<article>
					<PortableText value={post.body} />
				</article>
			</Container>
		</SectionWrapper>
	{/if}

	<!-- 4. CTA Band -->
	<CtaBand
		headline="Ready to Get Started?"
		primaryCtaLabel={data.siteSettings?.primaryCtaLabel ?? 'Get a Free Quote'}
		primaryCtaHref={data.siteSettings?.primaryCtaHref ?? '/contact'}
	/>
{:else}
	<section class="py-24 text-center">
		<Container>
			<p class="text-text-muted">Post not found.</p>
			<a href="/blog" class="mt-4 inline-block text-brand-primary hover:underline">← All Posts</a>
		</Container>
	</section>
{/if}
