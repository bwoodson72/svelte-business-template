<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		/** Renders as <a> when provided, <button> otherwise */
		href?: string;
		variant?: 'primary' | 'secondary' | 'ghost';
		size?: 'sm' | 'md' | 'lg';
		/** Only applies when rendered as <button> */
		type?: 'button' | 'submit' | 'reset';
		disabled?: boolean;
		/** Additional classes to merge onto the element */
		class?: string;
		children: Snippet;
	}

	let {
		href,
		variant = 'primary',
		size = 'md',
		type = 'button',
		disabled = false,
		class: className = '',
		children
	}: Props = $props();

	const base =
		'inline-flex items-center justify-center gap-2 font-semibold leading-none transition-all duration-200 ' +
		'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ' +
		'disabled:opacity-50 disabled:pointer-events-none select-none';

	const variants: Record<string, string> = {
		primary:
			'bg-brand-primary text-text-on-brand hover:bg-brand-primary-hover ' +
			'focus-visible:ring-brand-primary shadow-sm',
		secondary:
			'bg-surface-raised text-text-primary border border-border-default ' +
			'hover:bg-surface-overlay focus-visible:ring-brand-primary shadow-sm',
		ghost:
			'text-text-primary hover:bg-surface-overlay focus-visible:ring-brand-primary'
	};

	const sizes: Record<string, string> = {
		sm: 'px-3.5 py-2 text-sm rounded-sm',
		md: 'px-5 py-2.5 text-base rounded-md',
		lg: 'px-7 py-3.5 text-lg rounded-lg'
	};

	// $derived ensures classes recompute when any prop changes
	const classes = $derived(
		[base, variants[variant], sizes[size], className].filter(Boolean).join(' ')
	);
</script>

{#if href}
	<a {href} class={classes} aria-disabled={disabled || undefined}>
		{@render children()}
	</a>
{:else}
	<button {type} class={classes} {disabled}>
		{@render children()}
	</button>
{/if}
