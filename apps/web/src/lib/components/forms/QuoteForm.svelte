<script lang="ts">
	/**
	 * QuoteForm — request a service quote.
	 *
	 * Posted to ?/quoteRequest on whatever page it's placed on.
	 * Same progressive-enhancement and error-handling contract as ContactForm.
	 */
	import { enhance } from '$app/forms';
	import Turnstile from '$lib/components/ui/Turnstile.svelte';
	import { env } from '$env/dynamic/public';
	import type { ServiceCard } from '$lib/types';

	interface FormResult {
		errors?: Record<string, string>;
		values?: Record<string, string>;
	}

	interface Props {
		/** Action result from the page `form` prop */
		form?: FormResult | null;
		/** List of services to populate the service select */
		services?: ServiceCard[];
		/** Pre-select a specific service (e.g. on service detail pages) */
		preselectedService?: string;
	}

	let { form, services = [], preselectedService }: Props = $props();

	let submitting = $state(false);

	const siteKey = env.PUBLIC_TURNSTILE_SITE_KEY ?? '';

	function val(field: string): string {
		return form?.values?.[field] ?? (field === 'serviceRequested' ? (preselectedService ?? '') : '');
	}

	function err(field: string): string | undefined {
		return form?.errors?.[field];
	}
</script>

<form
	method="POST"
	action="?/quoteRequest"
	novalidate
	use:enhance={() => {
		submitting = true;
		return async ({ update }) => {
			submitting = false;
			await update();
		};
	}}
>
	<!-- Form-level error -->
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
			<label for="qf-name" class="block text-sm font-semibold text-text-primary mb-1.5">
				Name <span class="text-red-500" aria-hidden="true">*</span>
			</label>
			<input
				id="qf-name"
				name="name"
				type="text"
				autocomplete="name"
				required
				value={val('name')}
				aria-describedby={err('name') ? 'qf-name-error' : undefined}
				aria-invalid={err('name') ? 'true' : undefined}
				class="w-full rounded-md border px-3.5 py-2.5 text-sm text-text-primary
					bg-surface-base shadow-sm transition-colors
					focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-1
					{err('name')
					? 'border-red-400 focus:ring-red-400'
					: 'border-border-default hover:border-border-strong'}"
			/>
			{#if err('name')}
				<p id="qf-name-error" class="mt-1.5 text-xs text-red-600" role="alert">{err('name')}</p>
			{/if}
		</div>

		<!-- Email -->
		<div>
			<label for="qf-email" class="block text-sm font-semibold text-text-primary mb-1.5">
				Email <span class="text-red-500" aria-hidden="true">*</span>
			</label>
			<input
				id="qf-email"
				name="email"
				type="email"
				autocomplete="email"
				required
				value={val('email')}
				aria-describedby={err('email') ? 'qf-email-error' : undefined}
				aria-invalid={err('email') ? 'true' : undefined}
				class="w-full rounded-md border px-3.5 py-2.5 text-sm text-text-primary
					bg-surface-base shadow-sm transition-colors
					focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-1
					{err('email')
					? 'border-red-400 focus:ring-red-400'
					: 'border-border-default hover:border-border-strong'}"
			/>
			{#if err('email')}
				<p id="qf-email-error" class="mt-1.5 text-xs text-red-600" role="alert">{err('email')}</p>
			{/if}
		</div>

		<!-- Phone (required for quote) -->
		<div>
			<label for="qf-phone" class="block text-sm font-semibold text-text-primary mb-1.5">
				Phone <span class="text-red-500" aria-hidden="true">*</span>
			</label>
			<input
				id="qf-phone"
				name="phone"
				type="tel"
				autocomplete="tel"
				required
				value={val('phone')}
				aria-describedby={err('phone') ? 'qf-phone-error' : undefined}
				aria-invalid={err('phone') ? 'true' : undefined}
				class="w-full rounded-md border px-3.5 py-2.5 text-sm text-text-primary
					bg-surface-base shadow-sm transition-colors
					focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-1
					{err('phone')
					? 'border-red-400 focus:ring-red-400'
					: 'border-border-default hover:border-border-strong'}"
			/>
			{#if err('phone')}
				<p id="qf-phone-error" class="mt-1.5 text-xs text-red-600" role="alert">{err('phone')}</p>
			{/if}
		</div>

		<!-- Service Requested -->
		<div>
			<label for="qf-service" class="block text-sm font-semibold text-text-primary mb-1.5">
				Service Requested <span class="text-red-500" aria-hidden="true">*</span>
			</label>
			<select
				id="qf-service"
				name="serviceRequested"
				required
				aria-describedby={err('serviceRequested') ? 'qf-service-error' : undefined}
				aria-invalid={err('serviceRequested') ? 'true' : undefined}
				class="w-full rounded-md border px-3.5 py-2.5 text-sm text-text-primary
					bg-surface-base shadow-sm transition-colors
					focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-1
					{err('serviceRequested')
					? 'border-red-400 focus:ring-red-400'
					: 'border-border-default hover:border-border-strong'}"
			>
				<option value="" disabled selected={!val('serviceRequested')}>Select a service…</option>
				{#each services as service (service._id)}
					<option value={service.title} selected={val('serviceRequested') === service.title}>
						{service.title}
					</option>
				{/each}
				<option value="Other" selected={val('serviceRequested') === 'Other'}>Other</option>
			</select>
			{#if err('serviceRequested')}
				<p id="qf-service-error" class="mt-1.5 text-xs text-red-600" role="alert">
					{err('serviceRequested')}
				</p>
			{/if}
		</div>

		<!-- Project Description -->
		<div>
			<label for="qf-description" class="block text-sm font-semibold text-text-primary mb-1.5">
				Project Description <span class="text-red-500" aria-hidden="true">*</span>
			</label>
			<textarea
				id="qf-description"
				name="projectDescription"
				rows="5"
				required
				placeholder="Describe your project, timeline, and any relevant details…"
				aria-describedby={err('projectDescription') ? 'qf-description-error' : undefined}
				aria-invalid={err('projectDescription') ? 'true' : undefined}
				class="w-full rounded-md border px-3.5 py-2.5 text-sm text-text-primary
					bg-surface-base shadow-sm transition-colors resize-y
					placeholder:text-text-muted
					focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-1
					{err('projectDescription')
					? 'border-red-400 focus:ring-red-400'
					: 'border-border-default hover:border-border-strong'}"
			>{val('projectDescription')}</textarea>
			{#if err('projectDescription')}
				<p id="qf-description-error" class="mt-1.5 text-xs text-red-600" role="alert">
					{err('projectDescription')}
				</p>
			{/if}
		</div>

		<!-- Preferred Contact Method -->
		<fieldset>
			<legend class="block text-sm font-semibold text-text-primary mb-2">
				Preferred Contact Method <span class="text-red-500" aria-hidden="true">*</span>
			</legend>
			<div class="flex gap-6">
				{#each [{ value: 'email', label: 'Email' }, { value: 'phone', label: 'Phone' }] as option}
					<label class="flex items-center gap-2 cursor-pointer">
						<input
							type="radio"
							name="preferredContact"
							value={option.value}
							checked={val('preferredContact') === option.value ||
								(!val('preferredContact') && option.value === 'email')}
							class="w-4 h-4 text-brand-primary border-border-default
								focus:ring-brand-primary focus:ring-offset-1"
						/>
						<span class="text-sm text-text-secondary">{option.label}</span>
					</label>
				{/each}
			</div>
			{#if err('preferredContact')}
				<p class="mt-1.5 text-xs text-red-600" role="alert">{err('preferredContact')}</p>
			{/if}
		</fieldset>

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
				Request a Quote
			{/if}
		</button>
	</div>
</form>
