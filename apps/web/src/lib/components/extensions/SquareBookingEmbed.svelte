<script lang="ts">
	/**
	 * Square Appointments booking embed.
	 *
	 * Only renders when features.booking.square is true.
	 * Set the `src` prop to the client's Square Appointments embed URL.
	 * Enable in src/lib/config/features.ts.
	 *
	 * Usage:
	 *   import SquareBookingEmbed from '$lib/components/extensions/SquareBookingEmbed.svelte';
	 *   <SquareBookingEmbed src="https://square.site/appointments/buyer/widget/..." />
	 *
	 * See docs/extensions/SQUARE_BOOKING.md for setup guide.
	 */
	import { isEnabled } from '$lib/config/features';

	interface Props {
		/** The Square Appointments widget embed URL */
		src: string;
	}

	let { src }: Props = $props();

	const enabled = isEnabled('booking.square');
</script>

{#if enabled}
	<iframe
		{src}
		title="Online Booking"
		width="100%"
		height="800"
		frameborder="0"
		style="border:none;"
		allowfullscreen
	></iframe>
{/if}
