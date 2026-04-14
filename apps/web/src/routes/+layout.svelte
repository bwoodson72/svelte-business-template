<script lang="ts">
	/**
	 * Root layout — imports global CSS, passes through to child layouts.
	 *
	 * Architecture note:
	 * - This root layout handles app-level setup (CSS import, future global providers).
	 * - The main site shell (Header + Footer) lives in (app)/+layout.svelte.
	 * - /studio is a direct child of this root layout so it renders standalone
	 *   (no Header/Footer), ready for the Sanity Studio embed in Phase 2.
	 */
	import '../app.css';
	import type { Snippet } from 'svelte';

	interface Props {
		children: Snippet;
	}

	let { children }: Props = $props();
</script>

<a href="#main-content" class="skip-link">Skip to main content</a>

{@render children()}
