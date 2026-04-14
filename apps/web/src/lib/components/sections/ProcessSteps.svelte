<script lang="ts">
	/**
	 * ProcessSteps — numbered process/how-it-works section.
	 */
	import type { ProcessStep } from '$lib/types';

	interface Props {
		headline?: string;
		steps: ProcessStep[];
	}

	let { headline = 'How It Works', steps }: Props = $props();
</script>

{#if steps?.length}
	<section class="py-16 md:py-24 bg-surface-raised">
		<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
			{#if headline}
				<h2
					class="font-display text-3xl md:text-4xl font-bold text-text-primary text-center mb-12"
				>
					{headline}
				</h2>
			{/if}
			<ol class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" role="list">
				{#each steps as step, i (step._key)}
					<li class="relative flex flex-col">
						<!-- Step number -->
						<div
							class="w-12 h-12 rounded-full bg-brand-primary text-text-on-brand flex items-center justify-center font-bold text-lg mb-4 shrink-0"
							aria-hidden="true"
						>
							{step.stepNumber ?? i + 1}
						</div>
						<h3 class="font-display text-xl font-semibold text-text-primary mb-2">
							{step.headline}
						</h3>
						{#if step.body}
							<p class="text-text-secondary leading-relaxed">{step.body}</p>
						{/if}
					</li>
				{/each}
			</ol>
		</div>
	</section>
{/if}
