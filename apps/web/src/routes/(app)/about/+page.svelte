<script lang="ts">
	import type { PageData } from './$types';
	import Hero from '$lib/components/sections/Hero.svelte';
	import PortableText from '$lib/components/sections/PortableText.svelte';
	import TeamMemberCard from '$lib/components/sections/TeamMemberCard.svelte';
	import CtaBand from '$lib/components/sections/CtaBand.svelte';
	import SectionWrapper from '$lib/components/ui/SectionWrapper.svelte';
	import Container from '$lib/components/ui/Container.svelte';

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();

	const page = $derived(data.aboutPage);
	const teamMembers = $derived(data.teamMembers ?? []);
</script>

<svelte:head>
	<title>{page?.seo?.seoTitle ?? 'About Us'}</title>
	{#if page?.seo?.metaDescription}
		<meta name="description" content={page.seo.metaDescription} />
	{/if}
</svelte:head>

<!-- 1. Hero -->
<Hero
	headline={page?.headline ?? 'About Us'}
	subheadline={page?.subheadline}
	image={page?.heroImage}
/>

<!-- 2. Company Story -->
{#if page?.storyBody}
	<SectionWrapper id="story" class="bg-surface-base">
		<Container class="max-w-3xl">
			{#if page.storyHeadline}
				<h2 class="font-display text-3xl font-bold text-text-primary mb-8">
					{page.storyHeadline}
				</h2>
			{/if}
			<PortableText value={page.storyBody} />
		</Container>
	</SectionWrapper>
{/if}

<!-- 3. Team Grid -->
{#if teamMembers.length}
	<SectionWrapper id="team" class="bg-surface-raised">
		<Container>
			<h2 class="font-display text-3xl md:text-4xl font-bold text-text-primary text-center mb-12">
				Meet the Team
			</h2>
			<ul class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
				{#each teamMembers as member (member._id)}
					<li>
						<TeamMemberCard
							name={member.name}
							role={member.role}
							photo={member.photo}
							bio={member.bio}
						/>
					</li>
				{/each}
			</ul>
		</Container>
	</SectionWrapper>
{/if}

<!-- 4. Credentials -->
{#if page?.credentials?.length}
	<SectionWrapper id="credentials" class="bg-surface-base">
		<Container class="max-w-3xl">
			{#if page.credentialsHeadline}
				<h2 class="font-display text-3xl font-bold text-text-primary mb-8">
					{page.credentialsHeadline}
				</h2>
			{/if}
			<ul class="space-y-4" role="list">
				{#each page.credentials as cred (cred._key)}
					<li class="flex gap-3">
						<span class="text-brand-primary font-bold mt-0.5" aria-hidden="true">✓</span>
						<div>
							<p class="font-semibold text-text-primary">{cred.label}</p>
							{#if cred.body}
								<p class="text-text-secondary text-sm mt-1">{cred.body}</p>
							{/if}
						</div>
					</li>
				{/each}
			</ul>
		</Container>
	</SectionWrapper>
{/if}

<!-- 5. Philosophy -->
{#if page?.philosophyBody}
	<SectionWrapper id="philosophy" class="bg-surface-raised">
		<Container class="max-w-3xl">
			{#if page.philosophyHeadline}
				<h2 class="font-display text-3xl font-bold text-text-primary mb-8">
					{page.philosophyHeadline}
				</h2>
			{/if}
			<PortableText value={page.philosophyBody} />
		</Container>
	</SectionWrapper>
{/if}

<!-- 6. CTA Band -->
<CtaBand
	headline={page?.ctaHeadline ?? 'Ready to Work With Us?'}
	primaryCtaLabel={data.siteSettings?.primaryCtaLabel ?? 'Get a Free Quote'}
	primaryCtaHref={data.siteSettings?.primaryCtaHref ?? '/contact'}
/>
