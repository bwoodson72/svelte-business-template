<script lang="ts">
	/**
	 * TrustBar — horizontal row of trust signal items (icon, value, label).
	 */
	import type { TrustSignal } from '$lib/types';

	interface Props {
		items: TrustSignal[];
	}

	let { items }: Props = $props();
</script>

{#if items?.length}
	<div class="bg-brand-primary">
		<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
			<ul class="flex flex-wrap justify-center lg:justify-between gap-x-8 gap-y-3">
				{#each items as item (item._key)}
					<li class="flex items-center gap-2 text-text-on-brand">
						{#if item.icon}
							<span class="text-xl" aria-hidden="true">{item.icon}</span>
						{/if}
						{#if item.value}
							<span class="font-bold text-lg leading-none">{item.value}</span>
						{/if}
						<span class="text-sm opacity-90">{item.label}</span>
					</li>
				{/each}
			</ul>
		</div>
	</div>
{/if}
