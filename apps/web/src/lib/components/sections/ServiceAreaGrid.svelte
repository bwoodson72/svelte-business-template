<script lang="ts">
	/**
	 * ServiceAreaGrid — grid of service area links.
	 */

	interface AreaItem {
		_id: string;
		title: string;
		slug: string;
		state?: string;
	}

	interface Props {
		areas: AreaItem[];
		headline?: string;
	}

	let { areas, headline }: Props = $props();
</script>

{#if areas?.length}
	<div>
		{#if headline}
			<h2 class="font-display text-3xl md:text-4xl font-bold text-text-primary text-center mb-10">
				{headline}
			</h2>
		{/if}
		<ul class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3" role="list">
			{#each areas as area (area._id)}
				<li>
					<a
						href="/service-areas/{area.slug}"
						class="flex items-center justify-between gap-2 px-4 py-3 bg-surface-raised border border-border-default rounded-lg text-text-secondary hover:text-brand-primary hover:border-brand-primary transition-colors text-sm font-medium"
					>
						<span>{area.title}</span>
						<span aria-hidden="true" class="text-text-muted">→</span>
					</a>
				</li>
			{/each}
		</ul>
	</div>
{/if}
