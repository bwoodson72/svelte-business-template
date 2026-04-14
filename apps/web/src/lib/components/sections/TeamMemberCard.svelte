<script lang="ts">
	/**
	 * TeamMemberCard — displays a team member photo, name, role, and bio.
	 */
	import type { SanityImage } from '$lib/types';

	interface Props {
		name: string;
		role?: string;
		photo?: SanityImage | null;
		bio?: unknown[];
	}

	let { name, role, photo, bio }: Props = $props();

	// Render bio as plain text for the card (full bio on detail pages)
	const bioText = $derived(
		Array.isArray(bio)
			? (bio as Array<{ children?: Array<{ text?: string }> }>)
					.flatMap((block) => block.children ?? [])
					.map((span) => span.text ?? '')
					.join(' ')
					.slice(0, 200)
			: ''
	);
</script>

<article class="flex flex-col items-center text-center bg-surface-raised border border-border-default rounded-lg p-6 shadow-sm">
	{#if photo?.url}
		<img
			src={photo.url}
			alt={photo.alt ?? name}
			class="w-24 h-24 rounded-full object-cover mb-4 ring-2 ring-border-default"
			loading="lazy"
		/>
	{:else}
		<div
			class="w-24 h-24 rounded-full bg-surface-overlay flex items-center justify-center mb-4 text-2xl font-bold text-text-muted"
			aria-hidden="true"
		>
			{name.charAt(0)}
		</div>
	{/if}

	<h3 class="font-display text-lg font-semibold text-text-primary">{name}</h3>
	{#if role}
		<p class="text-sm text-brand-primary font-medium mt-1">{role}</p>
	{/if}
	{#if bioText}
		<p class="text-sm text-text-secondary leading-relaxed mt-3">
			{bioText}{bioText.length >= 200 ? '…' : ''}
		</p>
	{/if}
</article>
