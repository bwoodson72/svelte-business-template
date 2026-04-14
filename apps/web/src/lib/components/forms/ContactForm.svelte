<script lang="ts">
	/**
	 * ContactForm — send a message via the default form action on /contact.
	 *
	 * - Works without JavaScript (plain HTML form, method="POST")
	 * - Progressively enhanced with use:enhance for client-side UX
	 * - Displays field-level errors from the action's fail() response
	 * - Repopulates values on error so the user never loses their input
	 * - Turnstile spam protection via Turnstile.svelte
	 */
	import { enhance } from '$app/forms';
	import Turnstile from '$lib/components/ui/Turnstile.svelte';
	import { env } from '$env/dynamic/public';

	interface FormResult {
		errors?: Record<string, string>;
		values?: Record<string, string>;
	}

	interface Props {
		/** The action result passed down from the page's `form` prop */
		form?: FormResult | null;
	}

	let { form }: Props = $props();

	let submitting = $state(false);

	const siteKey = env.PUBLIC_TURNSTILE_SITE_KEY ?? '';

	// Helpers to keep template clean
	function val(field: string): string {
		return form?.values?.[field] ?? '';
	}

	function err(field: string): string | undefined {
		return form?.errors?.[field];
	}
</script>

<form
	method="POST"
	novalidate
	use:enhance={() => {
		submitting = true;
		return async ({ update }) => {
			submitting = false;
			await update();
		};
	}}
>
	<!-- Form-level error (e.g. Turnstile failure) -->
	{#if form?.errors?.form}
		<div
			role="alert"
			class="mb-6 rounded-md bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700"
		>
			{form.errors.form}
		</div>
	{/if}

	<div class="space-y-5">
		<!-- Name -->
		<div>
			<label for="cf-name" class="block text-sm font-semibold text-text-primary mb-1.5">
				Name <span class="text-red-500" aria-hidden="true">*</span>
			</label>
			<input
				id="cf-name"
				name="name"
				type="text"
				autocomplete="name"
				required
				value={val('name')}
				aria-describedby={err('name') ? 'cf-name-error' : undefined}
				aria-invalid={err('name') ? 'true' : undefined}
				class="w-full rounded-md border px-3.5 py-2.5 text-sm text-text-primary
					bg-surface-base shadow-sm transition-colors
					focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-1
					{err('name')
					? 'border-red-400 focus:ring-red-400'
					: 'border-border-default hover:border-border-strong'}"
			/>
			{#if err('name')}
				<p id="cf-name-error" class="mt-1.5 text-xs text-red-600" role="alert">
					{err('name')}
				</p>
			{/if}
		</div>

		<!-- Email -->
		<div>
			<label for="cf-email" class="block text-sm font-semibold text-text-primary mb-1.5">
				Email <span class="text-red-500" aria-hidden="true">*</span>
			</label>
			<input
				id="cf-email"
				name="email"
				type="email"
				autocomplete="email"
				required
				value={val('email')}
				aria-describedby={err('email') ? 'cf-email-error' : undefined}
				aria-invalid={err('email') ? 'true' : undefined}
				class="w-full rounded-md border px-3.5 py-2.5 text-sm text-text-primary
					bg-surface-base shadow-sm transition-colors
					focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-1
					{err('email')
					? 'border-red-400 focus:ring-red-400'
					: 'border-border-default hover:border-border-strong'}"
			/>
			{#if err('email')}
				<p id="cf-email-error" class="mt-1.5 text-xs text-red-600" role="alert">
					{err('email')}
				</p>
			{/if}
		</div>

		<!-- Phone (optional) -->
		<div>
			<label for="cf-phone" class="block text-sm font-semibold text-text-primary mb-1.5">
				Phone <span class="text-text-muted font-normal">(optional)</span>
			</label>
			<input
				id="cf-phone"
				name="phone"
				type="tel"
				autocomplete="tel"
				value={val('phone')}
				aria-describedby={err('phone') ? 'cf-phone-error' : undefined}
				aria-invalid={err('phone') ? 'true' : undefined}
				class="w-full rounded-md border px-3.5 py-2.5 text-sm text-text-primary
					bg-surface-base shadow-sm transition-colors
					focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-1
					{err('phone')
					? 'border-red-400 focus:ring-red-400'
					: 'border-border-default hover:border-border-strong'}"
			/>
			{#if err('phone')}
				<p id="cf-phone-error" class="mt-1.5 text-xs text-red-600" role="alert">
					{err('phone')}
				</p>
			{/if}
		</div>

		<!-- Message -->
		<div>
			<label for="cf-message" class="block text-sm font-semibold text-text-primary mb-1.5">
				Message <span class="text-red-500" aria-hidden="true">*</span>
			</label>
			<textarea
				id="cf-message"
				name="message"
				rows="5"
				required
				aria-describedby={err('message') ? 'cf-message-error' : undefined}
				aria-invalid={err('message') ? 'true' : undefined}
				class="w-full rounded-md border px-3.5 py-2.5 text-sm text-text-primary
					bg-surface-base shadow-sm transition-colors resize-y
					focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-1
					{err('message')
					? 'border-red-400 focus:ring-red-400'
					: 'border-border-default hover:border-border-strong'}"
			>{val('message')}</textarea>
			{#if err('message')}
				<p id="cf-message-error" class="mt-1.5 text-xs text-red-600" role="alert">
					{err('message')}
				</p>
			{/if}
		</div>

		<!-- Turnstile -->
		{#if siteKey}
			<div>
				<Turnstile {siteKey} />
				{#if err('turnstileToken')}
					<p class="mt-1.5 text-xs text-red-600" role="alert">{err('turnstileToken')}</p>
				{/if}
			</div>
		{/if}

		<!-- Submit -->
		<button
			type="submit"
			disabled={submitting}
			class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3
				bg-brand-primary text-text-on-brand rounded-md font-semibold text-sm
				hover:bg-brand-primary-hover transition-colors shadow-sm
				disabled:opacity-60 disabled:cursor-not-allowed"
		>
			{#if submitting}
				<svg
					class="animate-spin w-4 h-4"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					aria-hidden="true"
				>
					<path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
				</svg>
				Sending…
			{:else}
				Send Message
			{/if}
		</button>
	</div>
</form>
