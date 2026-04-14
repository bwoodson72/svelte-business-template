<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		/** Additional classes to merge onto the wrapper div */
		class?: string;
		children: Snippet;
	}

	let { class: className = '', children }: Props = $props();
</script>

<!--
	Container provides the standard centered max-width wrapper.
	Use inside SectionWrapper to constrain and horizontally pad content.

	Usage:
	  <Container>
	    <h2>Section Title</h2>
	  </Container>
-->
<div class="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 {className}">
	{@render children()}
</div>
