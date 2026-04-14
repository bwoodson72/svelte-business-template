<script lang="ts">
	/**
	 * PortableText — renders Sanity Portable Text blocks.
	 *
	 * Wraps @portabletext/svelte with site-appropriate prose styling.
	 * Handles: normal, h2, h3, h4, blockquote blocks; strong, em, link marks;
	 * bullet and number list types.
	 */
	import { PortableText as PTRenderer } from '@portabletext/svelte';
	import type { InputValue } from '@portabletext/svelte';

	interface Props {
		value: unknown[];
		/** Additional class names on the prose wrapper */
		class?: string;
	}

	let { value, class: className = '' }: Props = $props();
</script>

<div
	class="prose prose-slate max-w-none
		[&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-text-primary [&_h2]:mt-8 [&_h2]:mb-4
		[&_h3]:font-display [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-text-primary [&_h3]:mt-6 [&_h3]:mb-3
		[&_h4]:font-semibold [&_h4]:text-text-primary [&_h4]:mt-4 [&_h4]:mb-2
		[&_p]:text-text-secondary [&_p]:leading-relaxed [&_p]:mb-4
		[&_blockquote]:border-l-4 [&_blockquote]:border-brand-primary [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-text-muted [&_blockquote]:my-6
		[&_strong]:font-semibold [&_strong]:text-text-primary
		[&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4 [&_ul>li]:text-text-secondary [&_ul>li]:mb-1
		[&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-4 [&_ol>li]:text-text-secondary [&_ol>li]:mb-1
		[&_a]:text-brand-primary [&_a]:underline [&_a:hover]:text-brand-primary-hover
		{className}"
>
	<PTRenderer value={value as InputValue} />
</div>
