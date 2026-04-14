<script lang="ts">
	import type { PageData } from './$types';
	import ServiceAreaGrid from '$lib/components/sections/ServiceAreaGrid.svelte';
	import CtaBand from '$lib/components/sections/CtaBand.svelte';
	import SectionWrapper from '$lib/components/ui/SectionWrapper.svelte';
	import Container from '$lib/components/ui/Container.svelte';

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();

	const serviceAreas = $derived(data.serviceAreas ?? []);
</script>

<svelte:head>
	<title>Service Areas — {data.siteSettings?.businessName ?? 'Our Coverage'}</title>
	{#if data.siteSettings?.serviceRadiusSummary}
		<meta name="description" content={data.siteSettings.serviceRadiusSummary} />
	{/if}
</svelte:head>

<!-- 1. Page Hero -->
<section class="bg-surface-base py-16 md:py-24">
	<Container class="max-w-3xl text-center">
		<h1 class="font-display text-4xl md:text-5xl font-bold text-text-primary mb-4">
			Our Service Areas
		</h1>
		{#if data.siteSettings?.serviceRadiusSummary}
			<p class="text-xl text-text-secondary leading-relaxed">
				{data.siteSettings.serviceRadiusSummary}
			</p>
		{/if}
	</Container>
</section>

<!-- 2. Service Area Grid -->
<SectionWrapper id="areas-grid" class="bg-surface-raised">
	<Container>
		<ServiceAreaGrid areas={serviceAreas} />
		{#if !serviceAreas.length}
			<p class="text-center text-text-muted">Service areas coming soon.</p>
		{/if}
	</Container>
</SectionWrapper>

<!-- 3. CTA Band -->
<CtaBand
	headline="Don't See Your Area? Contact Us."
	body="We may still be able to serve you. Reach out to ask about coverage in your location."
	primaryCtaLabel={data.siteSettings?.primaryCtaLabel ?? 'Contact Us'}
	primaryCtaHref={data.siteSettings?.primaryCtaHref ?? '/contact'}
/>
