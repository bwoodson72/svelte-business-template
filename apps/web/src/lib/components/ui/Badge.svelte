<script lang="ts">
	interface Props {
		label: string;
		variant?: 'default' | 'accent';
	}

	let { label, variant = 'default' }: Props = $props();

	const variants: Record<string, string> = {
		default: 'bg-surface-overlay text-text-secondary border border-border-default',
		accent: 'bg-brand-accent text-text-primary border border-brand-accent-hover'
	};
</script>

<!--
	Badge renders a small pill label.
	Use for category tags, status indicators, service type labels, etc.

	Usage:
	  <Badge label="Residential" />
	  <Badge label="Featured" variant="accent" />
-->
<span
	class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium whitespace-nowrap {variants[variant]}"
>
	{label}
</span>
