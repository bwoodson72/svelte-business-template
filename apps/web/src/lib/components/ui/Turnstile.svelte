<script lang="ts">
	/**
	 * Cloudflare Turnstile widget.
	 *
	 * Renders the challenge widget and loads the Turnstile script.
	 * The widget posts its token in a hidden field named "cf-turnstile-response"
	 * which is read server-side by verifyTurnstile().
	 *
	 * Use test keys during development:
	 *   Site key:   1x00000000000000000000AA (always passes)
	 *   Secret key: 1x0000000000000000000000000000000AA
	 * https://developers.cloudflare.com/turnstile/reference/testing/
	 */

	interface Props {
		/** PUBLIC_TURNSTILE_SITE_KEY from env */
		siteKey: string;
		/** Additional class on the wrapper div */
		class?: string;
	}

	let { siteKey, class: className = '' }: Props = $props();
</script>

<svelte:head>
	<!-- Turnstile challenge script — loaded once per page -->
	<script
		src="https://challenges.cloudflare.com/turnstile/v0/api.js"
		async
		defer
	></script>
</svelte:head>

<div class={className}>
	<div class="cf-turnstile" data-sitekey={siteKey}></div>
</div>
