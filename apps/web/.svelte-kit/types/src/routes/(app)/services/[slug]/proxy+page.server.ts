// @ts-nocheck
import { fail, redirect, error } from '@sveltejs/kit';
import type { PageServerLoad, Actions } from './$types';
import { client, isSanityConfigured } from '$lib/sanity/client';
import { getServiceBySlug, getAllServices } from '$lib/sanity/queries';
import type { Service } from '$lib/types';
import type { QuoteFormFields } from '$lib/types/forms';
import { validateQuoteForm } from '$lib/server/validation';
import { verifyTurnstile } from '$lib/server/turnstile';
import { handleQuoteLead } from '$lib/server/lead-handler';

export const load = async ({ params }: Parameters<PageServerLoad>[0]) => {
	if (!isSanityConfigured()) {
		return {
			service: null as Service | null,
			services: []
		};
	}

	const [service, services] = await Promise.all([
		client.fetch<Service | null>(getServiceBySlug, { slug: params.slug }),
		client.fetch(getAllServices)
	]);

	if (!service) {
		error(404, `Service '${params.slug}' not found`);
	}

	return { service, services };
};

// ── Helpers ───────────────────────────────────────────────────────────

function collectValues(data: FormData): Record<string, string> {
	const values: Record<string, string> = {};
	for (const [key, value] of data.entries()) {
		if (typeof value === 'string' && key !== 'cf-turnstile-response') {
			values[key] = value;
		}
	}
	return values;
}

// ── Actions ───────────────────────────────────────────────────────────

export const actions = {
	quoteRequest: async ({ request }: import('./$types').RequestEvent) => {
		const data = await request.formData();
		const values = collectValues(data);

		// 1. Validate
		const validation = validateQuoteForm(data);
		if (!validation.valid) {
			return fail(400, { errors: validation.errors, values });
		}

		// 2. Turnstile
		const token = (data.get('cf-turnstile-response') as string) ?? '';
		const turnstileOk = await verifyTurnstile(token);
		if (!turnstileOk) {
			return fail(400, {
				errors: { form: 'Spam check failed. Please try again.' },
				values
			});
		}

		// 3. Compose fields
		const fields: QuoteFormFields = {
			name: data.get('name') as string,
			email: data.get('email') as string,
			phone: data.get('phone') as string,
			serviceRequested: data.get('serviceRequested') as string,
			projectDescription: data.get('projectDescription') as string,
			preferredContact: (data.get('preferredContact') as 'email' | 'phone') ?? 'email',
			turnstileToken: token
		};

		// 4. CRM push + emails via lead handler
		await handleQuoteLead(fields);

		redirect(303, '/thank-you');
	}
};
;null as any as Actions;