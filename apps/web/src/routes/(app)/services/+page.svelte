<script lang="ts">
	import type { PageData } from './$types';
	import ServiceCard from '$lib/components/sections/ServiceCard.svelte';
	import CtaBand from '$lib/components/sections/CtaBand.svelte';
	import SectionWrapper from '$lib/components/ui/SectionWrapper.svelte';
	import Container from '$lib/components/ui/Container.svelte';

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();

	const page = $derived(data.servicesIndexPage);
	const services = $derived(data.services ?? []);
</script>

<svelte:head>
	<title>{page?.seo?.seoTitle ?? 'Our Services'}</title>
	{#if page?.seo?.metaDescription}
		<meta name="description" content={page.seo.metaDescription} />
	{/if}
</svelte:head>

<!-- 1. Page Hero -->
<section class="bg-surface-base py-16 md:py-24">
	<Container class="max-w-3xl text-center">
		<h1 class="font-display text-4xl md:text-5xl font-bold text-text-primary mb-4">
			{page?.headline ?? 'Our Services'}
		</h1>
		{#if page?.subheadline}
			<p class="text-xl text-text-secondary leading-relaxed">{page.subheadline}</p>
		{/if}
		{#if page?.introBody}
			<p class="mt-4 text-text-muted leading-relaxed">{page.introBody}</p>
		{/if}
	</Container>
</section>

<!-- 2. Services Grid -->
{#if services.length}
	<SectionWrapper id="services-grid" class="bg-surface-raised">
		<Container>
			<ul class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
				{#each services as service (service._id)}
					<li>
						<ServiceCard
							title={service.title}
							shortDescription={service.shortDescription}
							slug={service.slug}
							image={service.heroImage}
						/>
					</li>
				{/each}
			</ul>
		</Container>
	</SectionWrapper>
{:else}
	<SectionWrapper class="bg-surface-raised">
		<Container>
			<p class="text-center text-text-muted">Services coming soon.</p>
		</Container>
	</SectionWrapper>
{/if}

<!-- 3. CTA Band -->
<CtaBand
	headline="Ready to Get Started?"
	primaryCtaLabel={data.siteSettings?.primaryCtaLabel ?? 'Get a Free Quote'}
	primaryCtaHref={data.siteSettings?.primaryCtaHref ?? '/contact'}
/>
