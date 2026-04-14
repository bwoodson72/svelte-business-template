/**
 * Server-side form validation.
 *
 * No external validation library — plain TypeScript only.
 */
import type { FormValidationResult } from '$lib/types/forms';

// ── Helpers ───────────────────────────────────────────────────────────

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Accepts formats like: (555) 123-4567, 555-123-4567, +15551234567, 5551234567
const PHONE_RE = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/;

function str(data: FormData, field: string): string {
	return (data.get(field) as string | null)?.trim() ?? '';
}

// ── Contact Form ──────────────────────────────────────────────────────

export function validateContactForm(data: FormData): FormValidationResult {
	const errors: Record<string, string> = {};

	const name = str(data, 'name');
	const email = str(data, 'email');
	const phone = str(data, 'phone');
	const message = str(data, 'message');
	const turnstileToken = str(data, 'cf-turnstile-response');

	if (!name) {
		errors.name = 'Name is required.';
	} else if (name.length < 2) {
		errors.name = 'Name must be at least 2 characters.';
	}

	if (!email) {
		errors.email = 'Email address is required.';
	} else if (!EMAIL_RE.test(email)) {
		errors.email = 'Please enter a valid email address.';
	}

	if (phone && !PHONE_RE.test(phone)) {
		errors.phone = 'Please enter a valid phone number.';
	}

	if (!message) {
		errors.message = 'Message is required.';
	} else if (message.length < 10) {
		errors.message = 'Message must be at least 10 characters.';
	}

	if (!turnstileToken) {
		errors.turnstileToken = 'Please complete the spam check.';
	}

	return { valid: Object.keys(errors).length === 0, errors };
}

// ── Quote Form ────────────────────────────────────────────────────────

export function validateQuoteForm(data: FormData): FormValidationResult {
	const errors: Record<string, string> = {};

	const name = str(data, 'name');
	const email = str(data, 'email');
	const phone = str(data, 'phone');
	const serviceRequested = str(data, 'serviceRequested');
	const projectDescription = str(data, 'projectDescription');
	const preferredContact = str(data, 'preferredContact');
	const turnstileToken = str(data, 'cf-turnstile-response');

	if (!name) {
		errors.name = 'Name is required.';
	} else if (name.length < 2) {
		errors.name = 'Name must be at least 2 characters.';
	}

	if (!email) {
		errors.email = 'Email address is required.';
	} else if (!EMAIL_RE.test(email)) {
		errors.email = 'Please enter a valid email address.';
	}

	if (!phone) {
		errors.phone = 'Phone number is required.';
	} else if (!PHONE_RE.test(phone)) {
		errors.phone = 'Please enter a valid phone number.';
	}

	if (!serviceRequested) {
		errors.serviceRequested = 'Please select a service.';
	}

	if (!projectDescription) {
		errors.projectDescription = 'Project description is required.';
	} else if (projectDescription.length < 20) {
		errors.projectDescription = 'Please provide at least 20 characters of description.';
	}

	if (!preferredContact) {
		errors.preferredContact = 'Please select a preferred contact method.';
	} else if (preferredContact !== 'email' && preferredContact !== 'phone') {
		errors.preferredContact = 'Invalid contact method.';
	}

	if (!turnstileToken) {
		errors.turnstileToken = 'Please complete the spam check.';
	}

	return { valid: Object.keys(errors).length === 0, errors };
}
