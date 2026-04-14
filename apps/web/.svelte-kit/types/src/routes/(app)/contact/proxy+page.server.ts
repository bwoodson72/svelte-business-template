// @ts-nocheck
import { fail, redirect } from '@sveltejs/kit';
import type { PageServerLoad, Actions } from './$types';
import { client, isSanityConfigured } from '$lib/sanity/client';
import { getContactPage, getAllServices } from '$lib/sanity/queries';
import type { ContactPage } from '$lib/types';
import type { ContactFormFields, QuoteFormFields } from '$lib/types/forms';
import { validateContactForm, validateQuoteForm } from '$lib/server/validation';
import { verifyTurnstile } from '$lib/server/turnstile';
import { handleContactLead, handleQuoteLead } from '$lib/server/lead-handler';

export const prerender = false;

export const load = async () => {
	if (!isSanityConfigured()) {
		return { contactPage: null as ContactPage | null, services: [] };
	}

	const [contactPage, services] = await Promise.all([
		client.fetch<ContactPage>(getContactPage),
		client.fetch(getAllServices)
	]);

	return { contactPage, services };
};

// ── Shared helpers ────────────────────────────────────────────────────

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
	/**
	 * Default action — contact form submission.
	 */
	default: async ({ request }: import('./$types').RequestEvent) => {
		const data = await request.formData();
		const values = collectValues(data);

		// 1. Validate
		const validation = validateContactForm(data);
		if (!validation.valid) {
			return fail(400, { errors: validation.errors, values });
		}

		// 2. Turnstile verification
		const token = (data.get('cf-turnstile-response') as string) ?? '';
		const turnstileOk = await verifyTurnstile(token);
		if (!turnstileOk) {
			return fail(400, {
				errors: { form: 'Spam check failed. Please try again.' },
				values
			});
		}

		// 3. Compose typed fields
		const fields: ContactFormFields = {
			name: data.get('name') as string,
			email: data.get('email') as string,
			phone: (data.get('phone') as string) || undefined,
			message: data.get('message') as string,
			turnstileToken: token
		};

		// 4. CRM push + emails via lead handler
		await handleContactLead(fields);

		// 5. Redirect to thank-you
		redirect(303, '/thank-you');
	},

	/**
	 * quoteRequest — quote form on the contact page.
	 */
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
;null as any as PageServerLoad;;null as any as Actions;