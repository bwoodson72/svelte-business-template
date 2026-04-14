/**
 * Form type definitions for Phase 4 lead-handling forms.
 */

export interface ContactFormFields {
	name: string;
	email: string;
	phone?: string;
	message: string;
	turnstileToken: string;
}

export interface QuoteFormFields {
	name: string;
	email: string;
	phone: string;
	serviceRequested: string;
	projectDescription: string;
	preferredContact: 'email' | 'phone';
	turnstileToken: string;
}

export interface FormValidationResult {
	valid: boolean;
	errors: Record<string, string>;
}
