<script lang="ts">
	import type { PageData } from './$types';
	import Container from '$lib/components/ui/Container.svelte';
	import SectionWrapper from '$lib/components/ui/SectionWrapper.svelte';

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();
</script>

<svelte:head>
	<title>Privacy Policy — {data.siteSettings?.businessName ?? 'Our Company'}</title>
</svelte:head>

<section class="bg-surface-base py-16 md:py-20 border-b border-border-default">
	<Container class="max-w-3xl">
		<h1 class="font-display text-4xl font-bold text-text-primary mb-2">Privacy Policy</h1>
		<p class="text-text-muted text-sm">Last updated: {new Date().getFullYear()}</p>
	</Container>
</section>

<SectionWrapper class="bg-surface-base">
	<Container class="max-w-3xl">
		<div class="space-y-8 text-text-secondary leading-relaxed">
			<p>
				This Privacy Policy describes how {data.siteSettings?.businessName ?? 'we'} collects, uses,
				and shares information about you when you visit our website or use our services.
			</p>

			<section>
				<h2 class="font-display text-2xl font-bold text-text-primary mb-3">
					Information We Collect
				</h2>
				<p>
					We may collect information you provide directly to us, such as your name, email address,
					phone number, and details about your service request when you fill out a contact form.
				</p>
			</section>

			<section>
				<h2 class="font-display text-2xl font-bold text-text-primary mb-3">
					How We Use Your Information
				</h2>
				<p>
					We use the information we collect to respond to your inquiries, provide the services you
					request, and communicate with you about appointments and service updates.
				</p>
			</section>

			<section>
				<h2 class="font-display text-2xl font-bold text-text-primary mb-3">Contact Us</h2>
				<p>
					If you have questions about this Privacy Policy, please contact us at
					{#if data.siteSettings?.email}
						<a href="mailto:{data.siteSettings.email}" class="text-brand-primary hover:underline"
							>{data.siteSettings.email}</a
						>.
					{:else}
						the contact information on our Contact page.
					{/if}
				</p>
				<p class="mt-3 text-text-muted italic text-sm">
					Note: Full privacy policy content is populated per-client during project setup.
				</p>
			</section>
		</div>
	</Container>
</SectionWrapper>
