/**
 * Resend email delivery.
 *
 * SERVER-ONLY — imports $env/dynamic/private.
 */
import { Resend } from 'resend';
import { env } from '$env/dynamic/private';
import type { ContactFormFields, QuoteFormFields } from '$lib/types/forms';
import {
	contactOwnerTemplate,
	contactCustomerTemplate,
	quoteOwnerTemplate,
	quoteCustomerTemplate
} from './email-templates';
import { siteConfig } from './site-config';

// Lazy-initialized so missing key doesn't crash at module load time
function getResend(): Resend {
	const key = env.RESEND_API_KEY;
	if (!key) {
		throw new Error('[email] RESEND_API_KEY is not configured');
	}
	return new Resend(key);
}

function getFrom(): string {
	return env.RESEND_FROM_EMAIL ?? `noreply@${siteConfig.email.split('@')[1] ?? 'example.com'}`;
}

function getOwnerEmail(): string {
	return env.RESEND_OWNER_EMAIL ?? siteConfig.email;
}

// ── Contact form emails ───────────────────────────────────────────────

export async function sendOwnerNotification(fields: ContactFormFields): Promise<void> {
	const resend = getResend();
	await resend.emails.send({
		from: getFrom(),
		to: getOwnerEmail(),
		replyTo: fields.email,
		subject: `New Contact Form Submission — ${fields.name}`,
		html: contactOwnerTemplate(fields)
	});
}

export async function sendCustomerConfirmation(fields: ContactFormFields): Promise<void> {
	const resend = getResend();
	await resend.emails.send({
		from: getFrom(),
		to: fields.email,
		subject: `We received your message — ${siteConfig.businessName}`,
		html: contactCustomerTemplate(fields)
	});
}

// ── Quote form emails ─────────────────────────────────────────────────

export async function sendQuoteOwnerNotification(fields: QuoteFormFields): Promise<void> {
	const resend = getResend();
	await resend.emails.send({
		from: getFrom(),
		to: getOwnerEmail(),
		replyTo: fields.email,
		subject: `New Quote Request — ${fields.name} — ${fields.serviceRequested}`,
		html: quoteOwnerTemplate(fields)
	});
}

export async function sendQuoteCustomerConfirmation(fields: QuoteFormFields): Promise<void> {
	const resend = getResend();
	await resend.emails.send({
		from: getFrom(),
		to: fields.email,
		subject: `Your quote request has been received — ${siteConfig.businessName}`,
		html: quoteCustomerTemplate(fields)
	});
}
