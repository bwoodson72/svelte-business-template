/**
 * HubSpot CRM extension.
 *
 * Pushes contact/quote form leads to HubSpot via the Contacts API v3.
 *
 * Enable: set features.crm.hubspot = true in src/lib/config/features.ts
 * Requires: HUBSPOT_API_KEY env var
 *
 * See docs/extensions/HUBSPOT.md for full setup guide.
 */
import { env } from '$env/dynamic/private';
import type { ContactFormFields, QuoteFormFields } from '$lib/types/forms';

type LeadFields = ContactFormFields | QuoteFormFields;

function parseName(fullName: string): { firstname: string; lastname: string } {
	const parts = fullName.trim().split(/\s+/);
	const firstname = parts[0] ?? fullName;
	const lastname = parts.length > 1 ? parts.slice(1).join(' ') : '';
	return { firstname, lastname };
}

function getNoteBody(fields: LeadFields): string {
	if ('projectDescription' in fields) {
		return [
			`Service requested: ${fields.serviceRequested}`,
			`Preferred contact: ${fields.preferredContact}`,
			`Description: ${fields.projectDescription}`
		].join('\n');
	}
	return fields.message;
}

/**
 * Creates or updates a HubSpot contact from a form submission.
 * Failures are logged but never thrown — the form flow must never break.
 */
export async function pushContactToHubspot(fields: LeadFields): Promise<void> {
	const apiKey = env.HUBSPOT_API_KEY;
	if (!apiKey) {
		console.warn('[hubspot] HUBSPOT_API_KEY is not set — skipping CRM push');
		return;
	}

	try {
		const { firstname, lastname } = parseName(fields.name);

		// Upsert contact by email (idProperty=email prevents duplicate creation)
		const contactRes = await fetch(
			'https://api.hubapi.com/crm/v3/objects/contacts',
			{
				method: 'POST',
				headers: {
					Authorization: `Bearer ${apiKey}`,
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({
					properties: {
						email: fields.email,
						firstname,
						lastname,
						phone: 'phone' in fields ? fields.phone : undefined
					}
				})
			}
		);

		// 409 Conflict = contact already exists — that's fine
		if (!contactRes.ok && contactRes.status !== 409) {
			const body = await contactRes.text();
			console.error('[hubspot] create contact failed:', contactRes.status, body);
			return;
		}

		let contactId: string | undefined;

		if (contactRes.ok) {
			const contactData = await contactRes.json();
			contactId = contactData.id;
		} else {
			// Contact already exists — fetch by email to get the ID
			const searchRes = await fetch(
				`https://api.hubapi.com/crm/v3/objects/contacts/${encodeURIComponent(fields.email)}?idProperty=email`,
				{
					headers: { Authorization: `Bearer ${apiKey}` }
				}
			);
			if (searchRes.ok) {
				const searchData = await searchRes.json();
				contactId = searchData.id;
			}
		}

		// Add a note on the contact if we have an ID
		if (contactId) {
			const noteBody = getNoteBody(fields);
			await fetch('https://api.hubapi.com/crm/v3/objects/notes', {
				method: 'POST',
				headers: {
					Authorization: `Bearer ${apiKey}`,
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({
					properties: {
						hs_note_body: noteBody,
						hs_timestamp: new Date().toISOString()
					},
					associations: [
						{
							to: { id: contactId },
							types: [
								{ associationCategory: 'HUBSPOT_DEFINED', associationTypeId: 202 }
							]
						}
					]
				})
			});
		}

		console.log('[hubspot] contact pushed:', fields.email);
	} catch (err) {
		console.error('[hubspot] unexpected error:', err);
	}
}
