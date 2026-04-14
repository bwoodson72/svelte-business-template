// @ts-nocheck
import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { isEnabled } from '$lib/config/features';

export const prerender = false;

export const load = async ({ url }: Parameters<PageServerLoad>[0]) => {
	return {
		stripeEnabled: isEnabled('payments.stripe'),
		// Pre-fill amount/description from query params when navigated to from a
		// service page: /deposit?amount=10000&description=Plumbing+Deposit
		amount: Number(url.searchParams.get('amount') ?? 0) || 0,
		description: url.searchParams.get('description') ?? 'Service Deposit'
	};
};

export const actions = {
	default: async ({ request, url }: import('./$types').RequestEvent) => {
		if (!isEnabled('payments.stripe')) {
			return fail(503, { error: 'Online payments are not enabled.' });
		}

		const data = await request.formData();
		const amount = Number(data.get('amount'));
		const description = (data.get('description') as string) || 'Service Deposit';
		const customerEmail = (data.get('email') as string) || '';

		if (!amount || amount < 100) {
			return fail(400, { error: 'Invalid deposit amount.' });
		}

		const { createDepositCheckoutSession } = await import(
			'$lib/extensions/payments/stripe'
		);

		const origin = url.origin;
		const { url: checkoutUrl } = await createDepositCheckoutSession({
			amount,
			description,
			customerEmail,
			successUrl: `${origin}/deposit/success`,
			cancelUrl: `${origin}/deposit`
		});

		redirect(303, checkoutUrl);
	}
};
;null as any as Actions;