<script lang="ts">
	import type { PageData } from './$types';
	import Hero from '$lib/components/sections/Hero.svelte';
	import TrustBar from '$lib/components/sections/TrustBar.svelte';
	import ServiceCard from '$lib/components/sections/ServiceCard.svelte';
	import ProcessSteps from '$lib/components/sections/ProcessSteps.svelte';
	import ReviewGrid from '$lib/components/sections/ReviewGrid.svelte';
	import ServiceAreaGrid from '$lib/components/sections/ServiceAreaGrid.svelte';
	import FaqAccordion from '$lib/components/sections/FaqAccordion.svelte';
	import CtaBand from '$lib/components/sections/CtaBand.svelte';
	import SectionWrapper from '$lib/components/ui/SectionWrapper.svelte';
	import Container from '$lib/components/ui/Container.svelte';

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();

	const page = $derived(data.homePage);
	const serviceAreas = $derived(data.serviceAreas ?? []);
	const previewAreas = $derived(serviceAreas.slice(0, 8));
</script>

<svelte:head>
	<title>{page?.seo?.seoTitle ?? data.siteSettings?.businessName ?? 'Home'}</title>
	{#if page?.seo?.metaDescription}
		<meta name="description" content={page.seo.metaDescription} />
	{/if}
</svelte:head>

<!-- 1. Hero -->
{#if page?.hero}
	<Hero
		headline={page.hero.headline ?? data.siteSettings?.businessName ?? 'Professional Service You Can Trust'}
		subheadline={page.hero.subheadline}
		image={page.hero.image}
		primaryCtaLabel={page.hero.primaryCtaLabel ?? data.siteSettings?.primaryCtaLabel}
		primaryCtaHref={page.hero.primaryCtaHref ?? data.siteSettings?.primaryCtaHref}
		secondaryCtaLabel={page.hero.secondaryCtaLabel ?? data.siteSettings?.secondaryCtaLabel}
		secondaryCtaHref={page.hero.secondaryCtaHref ?? data.siteSettings?.secondaryCtaHref}
	/>
{:else}
	<Hero
		headline={data.siteSettings?.businessName ?? 'Professional Service You Can Trust'}
		subheadline={data.siteSettings?.tagline}
		primaryCtaLabel={data.siteSettings?.primaryCtaLabel}
		primaryCtaHref={data.siteSettings?.primaryCtaHref}
	/>
{/if}

<!-- 2. Trust Bar -->
{#if page?.trustSignals?.length}
	<TrustBar items={page.trustSignals} />
{/if}

<!-- 3. Featured Services -->
{#if page?.featuredServices?.length}
	<SectionWrapper id="services" class="bg-surface-base">
		<Container>
			<h2 class="font-display text-3xl md:text-4xl font-bold text-text-primary text-center mb-12">
				Our Services
			</h2>
			<ul class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
				{#each page.featuredServices as service (service._id)}
					<li>
						<ServiceCard
							title={service.title}
							shortDescription={service.shortDescription}
							slug={service.slug}
						/>
					</li>
				{/each}
			</ul>
			<div class="mt-10 text-center">
				<a
					href="/services"
					class="inline-flex items-center px-6 py-3 border-2 border-brand-primary text-brand-primary rounded-md font-semibold hover:bg-surface-overlay transition-colors"
				>
					View All Services
				</a>
			</div>
		</Container>
	</SectionWrapper>
{/if}

<!-- 4. Value Props -->
{#if page?.valueProps?.length}
	<SectionWrapper id="why-us" class="bg-surface-raised">
		<Container>
			{#if page.valuePropHeadline}
				<h2
					class="font-display text-3xl md:text-4xl font-bold text-text-primary text-center mb-12"
				>
					{page.valuePropHeadline}
				</h2>
			{/if}
			<ul class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8" role="list">
				{#each page.valueProps as vp (vp._key)}
					<li class="flex flex-col items-center text-center gap-3 p-4">
						{#if vp.icon}
							<span class="text-4xl" aria-hidden="true">{vp.icon}</span>
						{/if}
						<h3 class="font-display text-lg font-semibold text-text-primary">{vp.headline}</h3>
						{#if vp.body}
							<p class="text-text-secondary text-sm leading-relaxed">{vp.body}</p>
						{/if}
					</li>
				{/each}
			</ul>
		</Container>
	</SectionWrapper>
{/if}

<!-- 5. Process Steps -->
{#if page?.processSteps?.length}
	<ProcessSteps headline={page.processHeadline} steps={page.processSteps} />
{/if}

<!-- 6. Testimonials -->
{#if page?.featuredTestimonials?.length}
	<ReviewGrid
		testimonials={page.featuredTestimonials}
		headline={page.testimonialsHeadline}
	/>
{/if}

<!-- 7. Service Area Preview -->
{#if previewAreas.length}
	<SectionWrapper id="service-areas" class="bg-surface-raised">
		<Container>
			<ServiceAreaGrid
				areas={previewAreas}
				headline={page?.serviceAreaPreviewHeadline ?? 'Areas We Serve'}
			/>
			{#if serviceAreas.length > 8}
				<div class="mt-8 text-center">
					<a
						href="/service-areas"
						class="text-sm font-semibold text-brand-primary hover:underline"
					>
						View all service areas →
					</a>
				</div>
			{/if}
		</Container>
	</SectionWrapper>
{/if}

<!-- 8. FAQ Preview -->
{#if page?.faqPreviewItems?.length}
	<SectionWrapper id="faq" class="bg-surface-base">
		<Container class="max-w-3xl">
			<FaqAccordion
				items={page.faqPreviewItems}
				headline={page.faqPreviewHeadline ?? 'Common Questions'}
			/>
			<div class="mt-8 text-center">
				<a href="/faq" class="text-sm font-semibold text-brand-primary hover:underline">
					View all FAQs →
				</a>
			</div>
		</Container>
	</SectionWrapper>
{/if}

<!-- 9. CTA Band -->
<CtaBand
	headline={page?.finalCtaHeadline ?? 'Ready to Get Started?'}
	body={page?.finalCtaBody}
	primaryCtaLabel={data.siteSettings?.primaryCtaLabel ?? 'Get a Free Quote'}
	primaryCtaHref={data.siteSettings?.primaryCtaHref ?? '/contact'}
	secondaryCtaLabel={data.siteSettings?.secondaryCtaLabel}
	secondaryCtaHref={data.siteSettings?.secondaryCtaHref}
/>
