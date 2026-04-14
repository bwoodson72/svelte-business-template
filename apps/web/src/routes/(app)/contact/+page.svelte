<script lang="ts">
	import type { PageData, ActionData } from './$types';
	import ContactForm from '$lib/components/forms/ContactForm.svelte';
	import QuoteForm from '$lib/components/forms/QuoteForm.svelte';
	import SectionWrapper from '$lib/components/ui/SectionWrapper.svelte';
	import Container from '$lib/components/ui/Container.svelte';
	import type { ServiceCard } from '$lib/types';

	interface Props {
		data: PageData;
		form: ActionData;
	}

	let { data, form }: Props = $props();

	const page = $derived(data.contactPage);
	const settings = $derived(data.siteSettings);
	const services = $derived((data.services ?? []) as ServiceCard[]);

	const formattedHours = $derived(settings?.businessHours?.filter((h) => !h.closed) ?? []);

	// Determine which action triggered the error so errors go to the right form
	const contactFormResult = $derived(
		form && !form?.values?.serviceRequested ? form : null
	);
	const quoteFormResult = $derived(
		form && form?.values?.serviceRequested ? form : null
	);
</script>

<svelte:head>
	<title>{page?.seo?.seoTitle ?? 'Contact Us'}</title>
	{#if page?.seo?.metaDescription}
		<meta name="description" content={page.seo.metaDescription} />
	{/if}
</svelte:head>

<!-- 1. Page Hero -->
<section class="bg-surface-base py-16 md:py-24">
	<Container class="max-w-3xl text-center">
		<h1 class="font-display text-4xl md:text-5xl font-bold text-text-primary mb-4">
			{page?.headline ?? 'Contact Us'}
		</h1>
		{#if page?.subheadline}
			<p class="text-xl text-text-secondary leading-relaxed">{page.subheadline}</p>
		{/if}
	</Container>
</section>

<!-- 2 & 3. Contact form + info two-column layout -->
<SectionWrapper id="contact-body" class="bg-surface-raised">
	<Container>
		<div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
			<!-- Form column — contact form -->
			<div>
				{#if page?.formHeadline}
					<h2 class="font-display text-2xl font-bold text-text-primary mb-6">
						{page.formHeadline}
					</h2>
				{:else}
					<h2 class="font-display text-2xl font-bold text-text-primary mb-6">
						Send Us a Message
					</h2>
				{/if}
				<ContactForm form={contactFormResult} />
			</div>

			<!-- Contact info column -->
			<div class="space-y-8">
				<div>
					<h2 class="font-display text-xl font-bold text-text-primary mb-4">Get in Touch</h2>
					<address class="not-italic space-y-3 text-text-secondary">
						{#if settings?.primaryPhone}
							<p>
								<span class="font-semibold text-text-primary">Phone: </span>
								<a
									href="tel:{settings.primaryPhone.replace(/\D/g, '')}"
									class="hover:text-brand-primary transition-colors"
								>
									{settings.primaryPhone}
								</a>
							</p>
						{/if}
						{#if settings?.email}
							<p>
								<span class="font-semibold text-text-primary">Email: </span>
								<a
									href="mailto:{settings.email}"
									class="hover:text-brand-primary transition-colors"
								>
									{settings.email}
								</a>
							</p>
						{/if}
						{#if settings?.address}
							<p>
								<span class="font-semibold text-text-primary">Address: </span>
								{[
									settings.address.street,
									settings.address.city,
									settings.address.state,
									settings.address.zip
								]
									.filter(Boolean)
									.join(', ')}
							</p>
						{/if}
					</address>
				</div>

				<!-- Business hours -->
				{#if formattedHours.length}
					<div>
						<h3 class="font-semibold text-text-primary mb-3">Hours</h3>
						<ul class="space-y-1.5 text-sm text-text-secondary" role="list">
							{#each formattedHours as hour (hour._key)}
								<li class="flex justify-between gap-4">
									<span>{hour.day}</span>
									<span>
										{hour.openTime ?? ''}{hour.openTime && hour.closeTime
											? ' – '
											: ''}{hour.closeTime ?? ''}
									</span>
								</li>
							{/each}
						</ul>
					</div>
				{/if}

				{#if page?.availabilityNote}
					<p class="text-sm text-text-muted italic">{page.availabilityNote}</p>
				{/if}
			</div>
		</div>
	</Container>
</SectionWrapper>

<!-- 4. Map embed -->
{#if page?.showMap && page.mapEmbedUrl}
	<div class="w-full h-80 bg-surface-overlay">
		<iframe
			src={page.mapEmbedUrl}
			width="100%"
			height="100%"
			style="border:0;"
			allowfullscreen
			loading="lazy"
			referrerpolicy="no-referrer-when-downgrade"
			title="Business location map"
		></iframe>
	</div>
{/if}

<!-- 5. Quote form section -->
<SectionWrapper id="get-a-quote" class="bg-surface-base">
	<Container class="max-w-xl">
		<h2 class="font-display text-3xl font-bold text-text-primary mb-2">Request a Quote</h2>
		<p class="text-text-secondary mb-8">
			Tell us about your project and we'll get back to you with a free estimate.
		</p>
		<QuoteForm form={quoteFormResult} {services} />
	</Container>
</SectionWrapper>
