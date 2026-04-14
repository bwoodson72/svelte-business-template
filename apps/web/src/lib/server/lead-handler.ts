/**
 * Lead handler — orchestrates CRM push + email send for form submissions.
 *
 * This is the single place where extension calls are guarded by feature flags.
 * Form actions call handleContactLead / handleQuoteLead instead of calling
 * email functions and CRM functions individually.
 *
 * Extension rule: CRM modules are only imported inside the flag-guarded
 * blocks below, never at the module level. This ensures unused extensions
 * add zero overhead.
 */
import { isEnabled } from '$lib/config/features';
import type { ContactFormFields, QuoteFormFields } from '$lib/types/forms';
import {
	sendOwnerNotification,
	sendCustomerConfirmation,
	sendQuoteOwnerNotification,
	sendQuoteCustomerConfirmation
} from './email';

// ── Contact lead ──────────────────────────────────────────────────────

/**
 * Processes a contact form lead:
 *  1. Push to enabled CRM integrations
 *  2. Send owner notification email
 *  3. Send customer confirmation email
 *
 * Email failures are logged and swallowed — the lead must never be lost.
 */
export async function handleContactLead(fields: ContactFormFields): Promise<void> {
	// ── CRM extensions ─────────────────────────────────────────────
	if (isEnabled('crm.hubspot')) {
		const { pushContactToHubspot } = await import('$lib/extensions/crm/hubspot');
		await pushContactToHubspot(fields);
	}

	if (isEnabled('crm.pipedrive')) {
		const { pushLeadToPipedrive } = await import('$lib/extensions/crm/pipedrive');
		await pushLeadToPipedrive(fields);
	}

	// ── Emails ─────────────────────────────────────────────────────
	try {
		await sendOwnerNotification(fields);
	} catch (err) {
		console.error('[lead-handler] owner notification failed:', err);
	}
	try {
		await sendCustomerConfirmation(fields);
	} catch (err) {
		console.error('[lead-handler] customer confirmation failed:', err);
	}
}

// ── Quote lead ────────────────────────────────────────────────────────

/**
 * Processes a quote form lead:
 *  1. Push to enabled CRM integrations
 *  2. Send owner notification email
 *  3. Send customer confirmation email
 */
export async function handleQuoteLead(fields: QuoteFormFields): Promise<void> {
	// ── CRM extensions ─────────────────────────────────────────────
	if (isEnabled('crm.hubspot')) {
		const { pushContactToHubspot } = await import('$lib/extensions/crm/hubspot');
		await pushContactToHubspot(fields);
	}

	if (isEnabled('crm.pipedrive')) {
		const { pushLeadToPipedrive } = await import('$lib/extensions/crm/pipedrive');
		await pushLeadToPipedrive(fields);
	}

	// ── Emails ─────────────────────────────────────────────────────
	try {
		await sendQuoteOwnerNotification(fields);
	} catch (err) {
		console.error('[lead-handler] quote owner notification failed:', err);
	}
	try {
		await sendQuoteCustomerConfirmation(fields);
	} catch (err) {
		console.error('[lead-handler] quote customer confirmation failed:', err);
	}
}
