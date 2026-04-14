<script lang="ts">
	import type { PageData } from './$types';
	import Hero from '$lib/components/sections/Hero.svelte';
	import PortableText from '$lib/components/sections/PortableText.svelte';
	import ServiceCard from '$lib/components/sections/ServiceCard.svelte';
	import FaqAccordion from '$lib/components/sections/FaqAccordion.svelte';
	import CtaBand from '$lib/components/sections/CtaBand.svelte';
	import SectionWrapper from '$lib/components/ui/SectionWrapper.svelte';
	import Container from '$lib/components/ui/Container.svelte';

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();

	const area = $derived(data.serviceArea);
</script>

<svelte:head>
	<title>{area?.seo?.seoTitle ?? area?.title ?? 'Service Area'}</title>
	{#if area?.seo?.metaDescription}
		<meta name="description" content={area.seo.metaDescription} />
	{/if}
</svelte:head>

{#if area}
	<!-- 1. Hero -->
	<Hero
		headline={area.localHeadline ?? area.title}
		primaryCtaLabel={data.siteSettings?.primaryCtaLabel ?? 'Get a Free Quote'}
		primaryCtaHref={data.siteSettings?.primaryCtaHref ?? '/contact'}
	/>

	<!-- 2. Local Intro -->
	{#if area.localIntroBody}
		<SectionWrapper id="intro" class="bg-surface-base">
			<Container class="max-w-3xl">
				<PortableText value={area.localIntroBody} />
			</Container>
		</SectionWrapper>
	{/if}

	<!-- 3. Related Services -->
	{#if area.relatedServices?.length}
		<SectionWrapper id="services" class="bg-surface-raised">
			<Container>
				<h2 class="font-display text-3xl font-bold text-text-primary mb-8">
					Services Available in {area.title}
				</h2>
				<ul class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
					{#each area.relatedServices as service (service._id)}
						<li>
							<ServiceCard
								title={service.title}
								shortDescription={service.shortDescription}
								slug={service.slug}
							/>
						</li>
					{/each}
				</ul>
			</Container>
		</SectionWrapper>
	{/if}

	<!-- 4. Local Trust Signals -->
	{#if area.localTrustSignals?.length}
		<SectionWrapper id="trust" class="bg-surface-base">
			<Container class="max-w-3xl">
				<h2 class="font-display text-2xl font-bold text-text-primary mb-6">
					Why {area.title} Residents Trust Us
				</h2>
				<ul class="space-y-4" role="list">
					{#each area.localTrustSignals as signal (signal._key)}
						<li class="flex gap-3">
							<span class="text-brand-primary font-bold mt-0.5" aria-hidden="true">★</span>
							<div>
								<p class="font-semibold text-text-primary">{signal.label}</p>
								{#if signal.body}
									<p class="text-text-secondary text-sm mt-1">{signal.body}</p>
								{/if}
							</div>
						</li>
					{/each}
				</ul>
			</Container>
		</SectionWrapper>
	{/if}

	<!-- 5. FAQs -->
	{#if area.relatedFaqs?.length}
		<SectionWrapper id="faqs" class="bg-surface-raised">
			<Container class="max-w-3xl">
				<FaqAccordion items={area.relatedFaqs} headline="Questions About {area.title}" />
			</Container>
		</SectionWrapper>
	{/if}

	<!-- 6. CTA Band -->
	<CtaBand
		headline={area.ctaHeadline ?? `Serving ${area.title} and Surrounding Areas`}
		primaryCtaLabel={data.siteSettings?.primaryCtaLabel ?? 'Get a Free Quote'}
		primaryCtaHref={data.siteSettings?.primaryCtaHref ?? '/contact'}
	/>
{:else}
	<section class="py-24 text-center">
		<Container>
			<p class="text-text-muted">Service area not found.</p>
			<a href="/service-areas" class="mt-4 inline-block text-brand-primary hover:underline"
				>← All Service Areas</a
			>
		</Container>
	</section>
{/if}
