<script lang="ts">
	import { page } from '$app/stores';
</script>

<svelte:head>
	<title>{$page.status} — {$page.error?.message ?? 'Error'}</title>
</svelte:head>

<div class="min-h-[60vh] flex items-center justify-center bg-surface-base px-4 py-20">
	<div class="text-center max-w-md">
		<!-- Status code -->
		<p class="font-display text-8xl font-bold text-brand-primary mb-4" aria-hidden="true">
			{$page.status}
		</p>

		<h1 class="font-display text-2xl md:text-3xl font-bold text-text-primary mb-4">
			{#if $page.status === 404}
				Page Not Found
			{:else if $page.status === 403}
				Access Denied
			{:else if $page.status >= 500}
				Server Error
			{:else}
				Something Went Wrong
			{/if}
		</h1>

		<p class="text-text-secondary mb-8 leading-relaxed">
			{#if $page.status === 404}
				The page you're looking for doesn't exist or may have been moved.
			{:else}
				{$page.error?.message ?? 'An unexpected error occurred. Please try again.'}
			{/if}
		</p>

		<div class="flex flex-wrap items-center justify-center gap-4">
			<a
				href="/"
				class="inline-flex items-center px-6 py-3 bg-brand-primary text-text-on-brand rounded-md font-semibold hover:bg-brand-primary-hover transition-colors"
			>
				← Back to Home
			</a>
			<a
				href="/contact"
				class="inline-flex items-center px-6 py-3 border-2 border-border-default text-text-secondary rounded-md font-semibold hover:border-brand-primary hover:text-brand-primary transition-colors"
			>
				Contact Us
			</a>
		</div>
	</div>
</div>
