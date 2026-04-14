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
	<title>Terms of Service — {data.siteSettings?.businessName ?? 'Our Company'}</title>
</svelte:head>

<section class="bg-surface-base py-16 md:py-20 border-b border-border-default">
	<Container class="max-w-3xl">
		<h1 class="font-display text-4xl font-bold text-text-primary mb-2">Terms of Service</h1>
		<p class="text-text-muted text-sm">Last updated: {new Date().getFullYear()}</p>
	</Container>
</section>

<SectionWrapper class="bg-surface-base">
	<Container class="max-w-3xl">
		<div class="space-y-8 text-text-secondary leading-relaxed">
			<p>
				By using the website and services of {data.siteSettings?.businessName ?? 'our company'},
				you agree to the following terms and conditions.
			</p>

			<section>
				<h2 class="font-display text-2xl font-bold text-text-primary mb-3">Use of Services</h2>
				<p>
					Our services are provided for personal and residential use. You agree to use our website
					only for lawful purposes and in a manner consistent with all applicable regulations.
				</p>
			</section>

			<section>
				<h2 class="font-display text-2xl font-bold text-text-primary mb-3">Limitation of Liability</h2>
				<p>
					To the fullest extent permitted by law, {data.siteSettings?.businessName ?? 'we'} shall
					not be liable for any indirect, incidental, or consequential damages arising from your use
					of our services or website.
				</p>
			</section>

			<section>
				<h2 class="font-display text-2xl font-bold text-text-primary mb-3">Contact</h2>
				<p>
					Questions about these terms can be directed to
					{#if data.siteSettings?.email}
						<a href="mailto:{data.siteSettings.email}" class="text-brand-primary hover:underline"
							>{data.siteSettings.email}</a
						>.
					{:else}
						our team via the Contact page.
					{/if}
				</p>
				<p class="mt-3 text-text-muted italic text-sm">
					Note: Full terms of service content is populated per-client during project setup.
				</p>
			</section>
		</div>
	</Container>
</SectionWrapper>
