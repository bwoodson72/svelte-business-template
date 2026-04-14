<script lang="ts">
	import type { PageData } from './$types';
	import FaqAccordion from '$lib/components/sections/FaqAccordion.svelte';
	import CtaBand from '$lib/components/sections/CtaBand.svelte';
	import SectionWrapper from '$lib/components/ui/SectionWrapper.svelte';
	import Container from '$lib/components/ui/Container.svelte';
	import type { FaqItem } from '$lib/types';

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();

	const page = $derived(data.faqPage);
	const allItems = $derived((data.faqItems ?? []) as FaqItem[]);

	// Group items by category if categories are populated
	const grouped = $derived(() => {
		const hasCats = allItems.some((item) => item.category);
		if (!hasCats) return [{ category: null, items: allItems }];

		const map = new Map<string, FaqItem[]>();
		for (const item of allItems) {
			const cat = item.category ?? 'General';
			if (!map.has(cat)) map.set(cat, []);
			map.get(cat)!.push(item);
		}
		return Array.from(map.entries()).map(([category, items]) => ({ category, items }));
	});
</script>

<svelte:head>
	<title>{page?.seo?.seoTitle ?? 'FAQ'}</title>
	{#if page?.seo?.metaDescription}
		<meta name="description" content={page.seo.metaDescription} />
	{/if}
</svelte:head>

<!-- 1. Page Hero -->
<section class="bg-surface-base py-16 md:py-24">
	<Container class="max-w-3xl text-center">
		<h1 class="font-display text-4xl md:text-5xl font-bold text-text-primary mb-4">
			{page?.headline ?? 'Frequently Asked Questions'}
		</h1>
		{#if page?.subheadline}
			<p class="text-xl text-text-secondary leading-relaxed">{page.subheadline}</p>
		{/if}
	</Container>
</section>

<!-- 2. FAQ Accordion (grouped by category) -->
{#if allItems.length}
	<SectionWrapper id="faq-list" class="bg-surface-raised">
		<Container class="max-w-3xl">
			{#each grouped() as group}
				{#if group.category}
					<h2 class="font-display text-2xl font-bold text-text-primary mb-6 mt-10 first:mt-0">
						{group.category}
					</h2>
				{/if}
				<FaqAccordion items={group.items} />
			{/each}
		</Container>
	</SectionWrapper>
{:else}
	<SectionWrapper class="bg-surface-raised">
		<Container>
			<p class="text-center text-text-muted">FAQ items coming soon.</p>
		</Container>
	</SectionWrapper>
{/if}

<!-- 3. CTA Band -->
<CtaBand
	headline={page?.ctaHeadline ?? 'Still Have Questions?'}
	body="Our team is happy to help. Contact us for a free consultation."
	primaryCtaLabel={data.siteSettings?.primaryCtaLabel ?? 'Contact Us'}
	primaryCtaHref={data.siteSettings?.primaryCtaHref ?? '/contact'}
/>
