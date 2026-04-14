/**
 * Stripe deposit flow extension.
 *
 * Creates a Stripe Checkout Session for a deposit payment.
 *
 * Enable: set features.payments.stripe = true in src/lib/config/features.ts
 * Requires: STRIPE_SECRET_KEY env var
 *
 * See docs/extensions/STRIPE.md for full setup guide.
 */
import Stripe from 'stripe';
import { env } from '$env/dynamic/private';

export interface StripeDepositOptions {
	/** Amount in cents (e.g. 10000 = $100.00) */
	amount: number;
	/** Line item description shown to the customer */
	description: string;
	/** Pre-fills the customer email on the Stripe Checkout form */
	customerEmail: string;
	/** Absolute URL to redirect to on successful payment */
	successUrl: string;
	/** Absolute URL to redirect to if the customer cancels */
	cancelUrl: string;
}

function getStripe(): Stripe {
	const key = env.STRIPE_SECRET_KEY;
	if (!key) {
		throw new Error('[stripe] STRIPE_SECRET_KEY is not configured');
	}
	return new Stripe(key, { apiVersion: '2026-03-25.dahlia' });
}

/**
 * Creates a Stripe Checkout Session in payment mode.
 * Returns the hosted Checkout URL to redirect the customer to.
 */
export async function createDepositCheckoutSession(
	options: StripeDepositOptions
): Promise<{ url: string }> {
	const stripe = getStripe();

	const session = await stripe.checkout.sessions.create({
		mode: 'payment',
		customer_email: options.customerEmail,
		line_items: [
			{
				quantity: 1,
				price_data: {
					currency: 'usd',
					unit_amount: options.amount,
					product_data: { name: options.description }
				}
			}
		],
		success_url: options.successUrl,
		cancel_url: options.cancelUrl
	});

	if (!session.url) {
		throw new Error('[stripe] Checkout Session did not return a URL');
	}

	return { url: session.url };
}
