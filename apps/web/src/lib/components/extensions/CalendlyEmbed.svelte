<script lang="ts">
	/**
	 * Calendly inline embed.
	 *
	 * Only renders when features.booking.calendly is true.
	 * Set the `url` prop to the client's Calendly scheduling link.
	 * Enable in src/lib/config/features.ts.
	 *
	 * Usage:
	 *   import CalendlyEmbed from '$lib/components/extensions/CalendlyEmbed.svelte';
	 *   <CalendlyEmbed url="https://calendly.com/your-username/30min" />
	 *
	 * See docs/extensions/CALENDLY.md for setup guide.
	 */
	import { isEnabled } from '$lib/config/features';
	import { onMount } from 'svelte';

	interface Props {
		/** The Calendly scheduling URL for this client's account */
		url: string;
		/** Embed widget height in pixels (default 700) */
		height?: number;
	}

	let { url, height = 700 }: Props = $props();

	const enabled = isEnabled('booking.calendly');

	onMount(() => {
		if (!enabled) return;

		// Load Calendly CSS
		const link = document.createElement('link');
		link.rel = 'stylesheet';
		link.href = 'https://assets.calendly.com/assets/external/widget.css';
		document.head.appendChild(link);

		// Load Calendly JS
		const script = document.createElement('script');
		script.src = 'https://assets.calendly.com/assets/external/widget.js';
		script.async = true;
		document.head.appendChild(script);

		return () => {
			document.head.removeChild(link);
			document.head.removeChild(script);
		};
	});
</script>

{#if enabled}
	<div
		class="calendly-inline-widget w-full"
		data-url={url}
		style="min-width:320px;height:{height}px;"
	></div>
{/if}
