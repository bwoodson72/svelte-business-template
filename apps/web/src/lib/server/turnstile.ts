/**
 * Cloudflare Turnstile server-side verification.
 *
 * Docs: https://developers.cloudflare.com/turnstile/get-started/server-side-validation/
 */
import { env } from '$env/dynamic/private';

interface TurnstileVerifyResponse {
	success: boolean;
	'error-codes'?: string[];
}

/**
 * Verifies a Turnstile challenge token with Cloudflare's siteverify endpoint.
 *
 * @param token - The cf-turnstile-response value from the submitted form.
 * @returns true if the token is valid, false otherwise.
 */
export async function verifyTurnstile(token: string): Promise<boolean> {
	const secret = env.TURNSTILE_SECRET_KEY;

	if (!secret) {
		console.warn('[turnstile] TURNSTILE_SECRET_KEY is not set — skipping verification');
		return true; // Fail open in dev when key is missing
	}

	try {
		const body = new URLSearchParams({ secret, response: token });
		const res = await fetch(
			'https://challenges.cloudflare.com/turnstile/v0/siteverify',
			{ method: 'POST', body }
		);

		if (!res.ok) {
			console.error('[turnstile] siteverify HTTP error:', res.status);
			return false;
		}

		const data: TurnstileVerifyResponse = await res.json();

		if (!data.success) {
			console.warn('[turnstile] verification failed:', data['error-codes']);
		}

		return data.success;
	} catch (err) {
		console.error('[turnstile] fetch error:', err);
		return false;
	}
}
