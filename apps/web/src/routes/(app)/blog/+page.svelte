<script lang="ts">
	import type { PageData } from './$types';
	import BlogCard from '$lib/components/sections/BlogCard.svelte';
	import SectionWrapper from '$lib/components/ui/SectionWrapper.svelte';
	import Container from '$lib/components/ui/Container.svelte';

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();

	const page = $derived(data.blogIndexPage);
	const posts = $derived(data.posts ?? []);
</script>

<svelte:head>
	<title>{page?.seo?.seoTitle ?? 'Blog'}</title>
	{#if page?.seo?.metaDescription}
		<meta name="description" content={page.seo.metaDescription} />
	{/if}
</svelte:head>

<!-- 1. Page Hero -->
<section class="bg-surface-base py-16 md:py-24">
	<Container class="max-w-3xl text-center">
		<h1 class="font-display text-4xl md:text-5xl font-bold text-text-primary mb-4">
			{page?.headline ?? 'Blog'}
		</h1>
		{#if page?.subheadline}
			<p class="text-xl text-text-secondary leading-relaxed">{page.subheadline}</p>
		{/if}
	</Container>
</section>

<!-- 2. Blog Cards Grid -->
{#if posts.length}
	<SectionWrapper id="posts" class="bg-surface-raised">
		<Container>
			<ul class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
				{#each posts as post (post._id)}
					<li>
						<BlogCard
							title={post.title}
							slug={post.slug}
							excerpt={post.excerpt}
							featuredImage={post.featuredImage}
							publishedAt={post.publishedAt}
							categories={post.categories}
						/>
					</li>
				{/each}
			</ul>
		</Container>
	</SectionWrapper>
{:else}
	<SectionWrapper class="bg-surface-raised">
		<Container>
			<p class="text-center text-text-muted">No posts yet. Check back soon.</p>
		</Container>
	</SectionWrapper>
{/if}
