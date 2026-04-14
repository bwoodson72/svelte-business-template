<script lang="ts">
	/**
	 * Studio layout — mounts the Sanity Studio React app.
	 *
	 * Lives in the layout (not a page) so that all /studio/* sub-routes
	 * served by Sanity's internal router keep the Studio mounted.
	 *
	 * ssr = false and prerender = false are set in +layout.ts.
	 */
	import { onMount } from 'svelte';
	import { PUBLIC_SANITY_PROJECT_ID, PUBLIC_SANITY_DATASET } from '$env/static/public';

	let container: HTMLDivElement | undefined = $state();
	let error: string | undefined = $state();

	onMount(() => {
		if (!container) return;

		let unmount: (() => void) | undefined;

		(async () => {
			try {
				const [{ createElement }, { createRoot }, { Studio }, { default: createConfig }] =
					await Promise.all([
						import('react'),
						import('react-dom/client'),
						import('sanity'),
						import('../../sanity.config.js')
					]);

				// Inject env vars here — $env/static/public is reliably resolved
				// in Svelte components but not in plain .ts files that are dynamically imported.
				const config = createConfig(PUBLIC_SANITY_PROJECT_ID, PUBLIC_SANITY_DATASET);

				const root = createRoot(container!);
				root.render(createElement(Studio, { config }));
				unmount = () => root.unmount();
			} catch (err) {
				console.error('[Studio] Failed to mount Sanity Studio:', err);
				error = err instanceof Error ? err.message : 'Unknown error loading Studio.';
			}
		})();

		return () => unmount?.();
	});
</script>

<svelte:head>
	<title>Sanity Studio</title>
</svelte:head>

<div style="position: fixed; inset: 0; overflow: hidden;">
	{#if error}
		<div
			style="padding: 2rem; font-family: system-ui; color: #b91c1c; background: #fef2f2; border: 1px solid #fecaca; border-radius: 0.5rem; margin: 2rem;"
		>
			<h2 style="margin: 0 0 0.5rem;">Studio failed to load</h2>
			<p style="margin: 0; font-size: 0.875rem;">{error}</p>
			<p style="margin: 0.5rem 0 0; font-size: 0.75rem; color: #6b7280;">
				Ensure <code>PUBLIC_SANITY_PROJECT_ID</code> and <code>PUBLIC_SANITY_DATASET</code> are set
				in <code>.env</code>.
			</p>
		</div>
	{:else}
		<!-- Sanity Studio mounts here; {children} is intentionally not rendered -->
		<div bind:this={container} style="width: 100%; height: 100%;"></div>
	{/if}
</div>
