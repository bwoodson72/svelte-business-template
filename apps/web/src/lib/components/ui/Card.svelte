<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		/** Additional classes to merge onto the card (e.g. hover effects, custom padding) */
		class?: string;
		children: Snippet;
	}

	let { class: className = '', children }: Props = $props();
</script>

<!--
	Card renders a surface-raised panel with border, radius, and shadow tokens applied.
	Compose with CardHeader / CardBody patterns in Phase 3 as needed.

	Usage:
	  <Card class="hover:shadow-md transition-shadow">
	    <h3>Service Title</h3>
	    <p>Description...</p>
	  </Card>
-->
<div
	class="bg-surface-raised border border-border-default rounded-lg shadow-sm p-6 {className}"
>
	{@render children()}
</div>
