<script lang="ts">
	import type { PageData } from './$types';
	import Container from '$lib/components/ui/Container.svelte';

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();
</script>

<svelte:head>
	<title>Thank You — {data.siteSettings?.businessName ?? 'Confirmation'}</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<section class="bg-surface-base py-24 md:py-32">
	<Container class="max-w-2xl text-center">
		<!-- Checkmark icon -->
		<div
			class="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-8"
			aria-hidden="true"
		>
			<svg
				width="40"
				height="40"
				viewBox="0 0 24 24"
				fill="none"
				stroke="#16a34a"
				stroke-width="2.5"
				stroke-linecap="round"
				stroke-linejoin="round"
			>
				<polyline points="20 6 9 17 4 12" />
			</svg>
		</div>

		<h1 class="font-display text-4xl md:text-5xl font-bold text-text-primary mb-4">
			Thank You!
		</h1>
		<p class="text-xl text-text-secondary leading-relaxed mb-8">
			We've received your message and will be in touch with you shortly.
		</p>
		{#if data.siteSettings?.primaryPhone}
			<p class="text-text-muted mb-10">
				Need immediate assistance? Call us at
				<a
					href="tel:{data.siteSettings.primaryPhone.replace(/\D/g, '')}"
					class="text-brand-primary font-semibold hover:underline"
				>
					{data.siteSettings.primaryPhone}
				</a>
			</p>
		{/if}

		<div class="flex flex-wrap items-center justify-center gap-4">
			<a
				href="/"
				class="inline-flex items-center px-6 py-3 bg-brand-primary text-text-on-brand rounded-md font-semibold hover:bg-brand-primary-hover transition-colors"
			>
				← Back to Home
			</a>
			<a
				href="/services"
				class="inline-flex items-center px-6 py-3 border-2 border-brand-primary text-brand-primary rounded-md font-semibold hover:bg-surface-overlay transition-colors"
			>
				View Our Services
			</a>
		</div>
	</Container>
</section>
