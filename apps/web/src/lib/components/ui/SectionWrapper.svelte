<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		/** HTML id attribute — used for in-page anchor links */
		id?: string;
		/** Additional classes to merge onto the <section> */
		class?: string;
		children: Snippet;
	}

	let { id, class: className = '', children }: Props = $props();
</script>

<!--
	SectionWrapper provides consistent vertical rhythm across all page sections.
	Wrap each discrete page section in this component.

	Usage:
	  <SectionWrapper id="services" class="bg-surface-raised">
	    <Container>...</Container>
	  </SectionWrapper>
-->
<section {id} class="py-16 md:py-24 {className}">
	{@render children()}
</section>
