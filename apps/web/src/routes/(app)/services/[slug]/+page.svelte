<script lang="ts">
	import type { PageData, ActionData } from './$types';
	import Hero from '$lib/components/sections/Hero.svelte';
	import PortableText from '$lib/components/sections/PortableText.svelte';
	import ProcessSteps from '$lib/components/sections/ProcessSteps.svelte';
	import FaqAccordion from '$lib/components/sections/FaqAccordion.svelte';
	import ReviewGrid from '$lib/components/sections/ReviewGrid.svelte';
	import ServiceCard from '$lib/components/sections/ServiceCard.svelte';
	import CtaBand from '$lib/components/sections/CtaBand.svelte';
	import QuoteForm from '$lib/components/forms/QuoteForm.svelte';
	import SectionWrapper from '$lib/components/ui/SectionWrapper.svelte';
	import Container from '$lib/components/ui/Container.svelte';
	import type { ServiceCard as ServiceCardType } from '$lib/types';

	interface Props {
		data: PageData;
		form: ActionData;
	}

	let { data, form }: Props = $props();

	const service = $derived(data.service);
	const services = $derived((data.services ?? []) as ServiceCardType[]);
</script>

<svelte:head>
	<title>{service?.seo?.seoTitle ?? service?.title ?? 'Service'}</title>
	{#if service?.seo?.metaDescription}
		<meta name="description" content={service.seo.metaDescription} />
	{/if}
</svelte:head>

{#if service}
	<!-- 1. Hero -->
	<Hero
		headline={service.title}
		subheadline={service.shortDescription}
		image={service.heroImage}
		primaryCtaLabel="Request a Quote"
		primaryCtaHref="#get-a-quote"
	/>

	<!-- 2. Overview -->
	{#if service.overviewBody}
		<SectionWrapper id="overview" class="bg-surface-base">
			<Container class="max-w-3xl">
				{#if service.overviewHeadline}
					<h2 class="font-display text-3xl font-bold text-text-primary mb-8">
						{service.overviewHeadline}
					</h2>
				{/if}
				<PortableText value={service.overviewBody} />
			</Container>
		</SectionWrapper>
	{/if}

	<!-- 3. Quote form — below overview, above benefits -->
	<SectionWrapper id="get-a-quote" class="bg-surface-raised">
		<Container class="max-w-xl">
			<h2 class="font-display text-3xl font-bold text-text-primary mb-2">
				Request a Free Quote
			</h2>
			<p class="text-text-secondary mb-8">
				Tell us about your {service.title.toLowerCase()} project and we'll provide a free estimate.
			</p>
			<QuoteForm
				{form}
				{services}
				preselectedService={service.title}
			/>
		</Container>
	</SectionWrapper>

	<!-- 4. Benefits -->
	{#if service.benefits?.length}
		<SectionWrapper id="benefits" class="bg-surface-base">
			<Container class="max-w-3xl">
				<h2 class="font-display text-3xl font-bold text-text-primary mb-8">What's Included</h2>
				<ul class="space-y-5" role="list">
					{#each service.benefits as benefit (benefit._key)}
						<li class="flex gap-4">
							<span
								class="w-8 h-8 rounded-full bg-brand-primary text-text-on-brand flex items-center justify-center shrink-0 font-bold text-sm"
								aria-hidden="true"
							>
								✓
							</span>
							<div>
								<p class="font-semibold text-text-primary">{benefit.headline}</p>
								{#if benefit.body}
									<p class="text-text-secondary text-sm mt-1 leading-relaxed">{benefit.body}</p>
								{/if}
							</div>
						</li>
					{/each}
				</ul>
			</Container>
		</SectionWrapper>
	{/if}

	<!-- 5. Process Steps -->
	{#if service.processSteps?.length}
		<ProcessSteps headline={service.processHeadline} steps={service.processSteps} />
	{/if}

	<!-- 6. Related FAQs -->
	{#if service.relatedFaqs?.length}
		<SectionWrapper id="faqs" class="bg-surface-base">
			<Container class="max-w-3xl">
				<FaqAccordion items={service.relatedFaqs} headline="Frequently Asked Questions" />
			</Container>
		</SectionWrapper>
	{/if}

	<!-- 7. Testimonials -->
	{#if service.relatedTestimonials?.length}
		<ReviewGrid testimonials={service.relatedTestimonials} />
	{/if}

	<!-- 8. Related Services -->
	{#if service.relatedServices?.length}
		<SectionWrapper id="related" class="bg-surface-raised">
			<Container>
				<h2 class="font-display text-2xl font-bold text-text-primary mb-8">Related Services</h2>
				<ul class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
					{#each service.relatedServices as related (related._id)}
						<li>
							<ServiceCard
								title={related.title}
								shortDescription={related.shortDescription}
								slug={related.slug}
							/>
						</li>
					{/each}
				</ul>
			</Container>
		</SectionWrapper>
	{/if}

	<!-- 9. CTA Band -->
	<CtaBand
		headline="Ready to Schedule Service?"
		primaryCtaLabel={data.siteSettings?.primaryCtaLabel ?? 'Get a Free Quote'}
		primaryCtaHref={data.siteSettings?.primaryCtaHref ?? '/contact'}
	/>
{:else}
	<section class="py-24 text-center">
		<Container>
			<p class="text-text-muted">Service not found.</p>
			<a href="/services" class="mt-4 inline-block text-brand-primary hover:underline">
				← All Services
			</a>
		</Container>
	</section>
{/if}
