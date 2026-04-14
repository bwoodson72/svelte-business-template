<script lang="ts">
	/**
	 * FaqAccordion — accessible accordion for FAQ items.
	 *
	 * Each item independently tracks open/closed state with $state.
	 * Answer body is rendered via the PortableText component.
	 */
	import PortableText from './PortableText.svelte';
	import type { FaqItem } from '$lib/types';

	interface Props {
		items: FaqItem[];
		headline?: string;
	}

	let { items, headline }: Props = $props();

	// Track open state per item (keyed by _id)
	let openItems = $state<Record<string, boolean>>({});

	function toggle(id: string) {
		openItems[id] = !openItems[id];
	}
</script>

{#if items?.length}
	<div>
		{#if headline}
			<h2 class="font-display text-3xl md:text-4xl font-bold text-text-primary text-center mb-10">
				{headline}
			</h2>
		{/if}

		<dl class="divide-y divide-border-default border-t border-b border-border-default">
			{#each items as item (item._id)}
				{@const isOpen = openItems[item._id] ?? false}
				{@const panelId = `faq-panel-${item._id}`}
				{@const triggerId = `faq-trigger-${item._id}`}

				<div>
					<dt>
						<button
							id={triggerId}
							type="button"
							class="flex w-full items-center justify-between gap-4 py-5 text-left font-semibold text-text-primary hover:text-brand-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-1"
							aria-expanded={isOpen}
							aria-controls={panelId}
							onclick={() => toggle(item._id)}
						>
							<span>{item.question}</span>
							<svg
								width="20"
								height="20"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
								stroke-linecap="round"
								stroke-linejoin="round"
								class="shrink-0 transition-transform duration-200 {isOpen ? 'rotate-180' : ''}"
								aria-hidden="true"
							>
								<polyline points="6 9 12 15 18 9" />
							</svg>
						</button>
					</dt>

					{#if isOpen}
						<dd id={panelId} role="region" aria-labelledby={triggerId} class="pb-5">
							{#if Array.isArray(item.answer) && item.answer.length}
								<PortableText value={item.answer} />
							{:else if typeof item.answer === 'string'}
								<p class="text-text-secondary leading-relaxed">{item.answer}</p>
							{/if}
						</dd>
					{/if}
				</div>
			{/each}
		</dl>
	</div>
{/if}
