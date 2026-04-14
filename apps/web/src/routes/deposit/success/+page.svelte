<svelte:head>
	<title>Payment Successful</title>
</svelte:head>

<main class="mx-auto max-w-lg px-4 py-24 text-center">
	<!-- Checkmark icon -->
	<div class="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
		<svg
			class="h-8 w-8 text-green-600"
			fill="none"
			stroke="currentColor"
			viewBox="0 0 24 24"
			aria-hidden="true"
		>
			<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
		</svg>
	</div>

	<h1 class="font-display text-3xl font-bold text-content-heading mb-3">
		Payment Received!
	</h1>
	<p class="text-content-body mb-8">
		Thank you — your deposit has been processed successfully. You'll receive a confirmation email
		shortly. We look forward to working with you.
	</p>

	<a
		href="/"
		class="inline-block rounded-lg bg-brand-primary px-6 py-3 text-sm font-semibold text-white hover:bg-brand-primary/90 transition-colors"
	>
		Back to Home
	</a>
</main>
