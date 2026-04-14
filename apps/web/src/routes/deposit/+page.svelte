<script lang="ts">
	import type { PageData, ActionData } from './$types';
	import { enhance } from '$app/forms';

	interface Props {
		data: PageData;
		form: ActionData;
	}

	let { data, form }: Props = $props();
</script>

<svelte:head>
	<title>Pay Deposit</title>
</svelte:head>

<main class="mx-auto max-w-lg px-4 py-16">
	<h1 class="font-display text-3xl font-bold text-content-heading mb-2">Pay Your Deposit</h1>
	<p class="text-content-body mb-8">
		Secure your appointment by submitting your deposit below. You'll be redirected to our
		secure payment page.
	</p>

	{#if !data.stripeEnabled}
		<div class="rounded-lg border border-yellow-300 bg-yellow-50 p-4 text-sm text-yellow-800">
			Online payments are not currently available. Please call us to arrange payment.
		</div>
	{:else}
		{#if form?.error}
			<div class="rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-700 mb-6">
				{form.error}
			</div>
		{/if}

		<form method="POST" use:enhance class="space-y-6">
			<div>
				<label for="email" class="block text-sm font-medium text-content-body mb-1">
					Your email address
				</label>
				<input
					id="email"
					name="email"
					type="email"
					autocomplete="email"
					required
					class="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary"
				/>
			</div>

			<input type="hidden" name="amount" value={data.amount || 10000} />
			<input type="hidden" name="description" value={data.description} />

			<div class="rounded-lg bg-surface-raised p-4 text-sm text-content-body">
				<div class="flex justify-between">
					<span>Deposit amount</span>
					<span class="font-semibold">${((data.amount || 10000) / 100).toFixed(2)}</span>
				</div>
				<div class="flex justify-between mt-1 text-content-muted">
					<span>Description</span>
					<span>{data.description}</span>
				</div>
			</div>

			<button
				type="submit"
				class="w-full rounded-lg bg-brand-primary px-6 py-3 text-sm font-semibold text-white hover:bg-brand-primary/90 transition-colors"
			>
				Proceed to Payment &rarr;
			</button>
		</form>
	{/if}
</main>
