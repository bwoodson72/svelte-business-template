/**
 * Pipedrive CRM extension.
 *
 * Pushes contact/quote form leads to Pipedrive via the Leads API.
 * Creates a Person first (or finds existing by email), then creates a Lead.
 *
 * Enable: set features.crm.pipedrive = true in src/lib/config/features.ts
 * Requires: PIPEDRIVE_API_TOKEN env var
 *
 * See docs/extensions/PIPEDRIVE.md for full setup guide.
 */
import { env } from '$env/dynamic/private';
import type { ContactFormFields, QuoteFormFields } from '$lib/types/forms';

type LeadFields = ContactFormFields | QuoteFormFields;

function getLeadTitle(fields: LeadFields): string {
	if ('serviceRequested' in fields) {
		return `Quote: ${fields.serviceRequested} — ${fields.name}`;
	}
	return `Contact Form Lead — ${fields.name}`;
}

function getNoteBody(fields: LeadFields): string {
	if ('projectDescription' in fields) {
		return [
			`Service: ${fields.serviceRequested}`,
			`Preferred contact: ${fields.preferredContact}`,
			`\n${fields.projectDescription}`
		].join('\n');
	}
	return fields.message;
}

async function pipedriveRequest<T>(
	token: string,
	path: string,
	options: RequestInit = {}
): Promise<{ success: boolean; data: T } | null> {
	const base = 'https://api.pipedrive.com/v1';
	const sep = path.includes('?') ? '&' : '?';
	try {
		const res = await fetch(`${base}${path}${sep}api_token=${token}`, {
			headers: { 'Content-Type': 'application/json' },
			...options
		});
		if (!res.ok) {
			console.error('[pipedrive] HTTP error:', res.status, path);
			return null;
		}
		return res.json();
	} catch (err) {
		console.error('[pipedrive] fetch error:', err);
		return null;
	}
}

/**
 * Creates a Pipedrive Person + Lead from a form submission.
 * Failures are logged but never thrown.
 */
export async function pushLeadToPipedrive(fields: LeadFields): Promise<void> {
	const token = env.PIPEDRIVE_API_TOKEN;
	if (!token) {
		console.warn('[pipedrive] PIPEDRIVE_API_TOKEN is not set — skipping CRM push');
		return;
	}

	try {
		// 1. Search for existing person by email
		const search = await pipedriveRequest<{ items: Array<{ item: { id: number } }> }>(
			token,
			`/persons/search?term=${encodeURIComponent(fields.email)}&fields=email&exact_match=true`
		);

		let personId: number | undefined = search?.data?.items?.[0]?.item?.id;

		// 2. Create person if not found
		if (!personId) {
			const nameParts = fields.name.trim().split(/\s+/);
			const created = await pipedriveRequest<{ id: number }>(token, '/persons', {
				method: 'POST',
				body: JSON.stringify({
					name: fields.name,
					email: [{ value: fields.email, primary: true }],
					phone:
						'phone' in fields && fields.phone
							? [{ value: fields.phone, primary: true }]
							: undefined
				})
			});
			personId = created?.data?.id;
		}

		if (!personId) {
			console.error('[pipedrive] could not find or create person for:', fields.email);
			return;
		}

		// 3. Create lead linked to person
		const leadResult = await pipedriveRequest<{ id: string }>(token, '/leads', {
			method: 'POST',
			body: JSON.stringify({
				title: getLeadTitle(fields),
				person_id: personId,
				note: getNoteBody(fields)
			})
		});

		if (leadResult?.success) {
			console.log('[pipedrive] lead created:', leadResult.data.id);
		} else {
			console.error('[pipedrive] lead creation failed');
		}
	} catch (err) {
		console.error('[pipedrive] unexpected error:', err);
	}
}
