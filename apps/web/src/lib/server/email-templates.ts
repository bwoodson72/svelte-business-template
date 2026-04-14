/**
 * HTML email templates — inline CSS only (email clients strip external styles).
 *
 * Table-based layout for maximum compatibility with Gmail, Apple Mail, Outlook.
 * Field values are substituted via template literals.
 */
import type { ContactFormFields, QuoteFormFields } from '$lib/types/forms';
import { siteConfig } from './site-config';

// ── Shared layout helpers ─────────────────────────────────────────────

function esc(value: string | undefined): string {
	return (value ?? '')
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;');
}

function timestamp(): string {
	return new Date().toLocaleString('en-US', {
		weekday: 'short',
		year: 'numeric',
		month: 'short',
		day: 'numeric',
		hour: '2-digit',
		minute: '2-digit',
		timeZoneName: 'short'
	});
}

function emailShell(title: string, bodyContent: string): string {
	return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(title)}</title>
</head>
<body style="margin:0;padding:0;background-color:#f1f5f9;font-family:'Helvetica Neue',Arial,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f1f5f9;">
    <tr>
      <td align="center" style="padding:32px 16px;">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0"
               style="max-width:600px;width:100%;background-color:#ffffff;border-radius:8px;
                      box-shadow:0 1px 3px rgba(0,0,0,0.1);overflow:hidden;">
          <!-- Header -->
          <tr>
            <td style="background-color:#1d4ed8;padding:24px 32px;">
              <p style="margin:0;font-size:20px;font-weight:700;color:#ffffff;">${esc(siteConfig.businessName)}</p>
            </td>
          </tr>
          <!-- Body -->
          <tr>
            <td style="padding:32px;">
              ${bodyContent}
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td style="background-color:#f8fafc;border-top:1px solid #e2e8f0;padding:20px 32px;">
              <p style="margin:0;font-size:12px;color:#64748b;line-height:1.6;">
                ${esc(siteConfig.businessName)}<br>
                ${esc(siteConfig.address)}<br>
                ${esc(siteConfig.primaryPhone)} &bull; ${esc(siteConfig.email)}
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function field(label: string, value: string | undefined): string {
	if (!value) return '';
	return `
  <tr>
    <td style="padding:6px 0;vertical-align:top;">
      <span style="font-size:12px;font-weight:600;color:#64748b;text-transform:uppercase;
                   letter-spacing:0.05em;">${esc(label)}</span>
    </td>
  </tr>
  <tr>
    <td style="padding:4px 0 16px;font-size:15px;color:#0f172a;line-height:1.5;
               white-space:pre-wrap;">${esc(value)}</td>
  </tr>`;
}

function divider(): string {
	return `<tr><td style="height:1px;background-color:#e2e8f0;margin:16px 0;"></td></tr>`;
}

// ── Contact Form Templates ────────────────────────────────────────────

export function contactOwnerTemplate(fields: ContactFormFields): string {
	const body = `
    <h1 style="margin:0 0 8px;font-size:22px;font-weight:700;color:#0f172a;">
      New Contact Form Submission
    </h1>
    <p style="margin:0 0 24px;font-size:14px;color:#64748b;">Received ${timestamp()}</p>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
      ${field('Name', fields.name)}
      ${field('Email', fields.email)}
      ${fields.phone ? field('Phone', fields.phone) : ''}
      ${divider()}
      ${field('Message', fields.message)}
    </table>
    <p style="margin:24px 0 0;font-size:13px;color:#94a3b8;">
      Reply directly to this email to respond to ${esc(fields.name)}.
    </p>`;
	return emailShell(`New Contact Form Submission — ${fields.name}`, body);
}

export function contactCustomerTemplate(fields: ContactFormFields): string {
	const body = `
    <h1 style="margin:0 0 16px;font-size:22px;font-weight:700;color:#0f172a;">
      Thanks for reaching out, ${esc(fields.name)}!
    </h1>
    <p style="margin:0 0 16px;font-size:15px;color:#334155;line-height:1.6;">
      We've received your message and a member of our team will get back to you
      within <strong>${siteConfig.replyWithinHours} hours</strong>.
    </p>
    <p style="margin:0 0 24px;font-size:15px;color:#334155;line-height:1.6;">
      For urgent needs, please call us directly at
      <a href="tel:${esc(siteConfig.primaryPhone.replace(/\D/g, ''))}"
         style="color:#1d4ed8;font-weight:600;">${esc(siteConfig.primaryPhone)}</a>.
    </p>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0"
           style="background-color:#f8fafc;border-radius:6px;padding:16px;">
      <tr>
        <td style="padding:0 16px 0 0;font-size:13px;color:#64748b;font-style:italic;line-height:1.6;">
          Here's a copy of your message:
        </td>
      </tr>
      <tr>
        <td style="padding:8px 0 0;font-size:14px;color:#334155;line-height:1.6;
                   white-space:pre-wrap;">${esc(fields.message)}</td>
      </tr>
    </table>`;
	return emailShell(`We received your message — ${siteConfig.businessName}`, body);
}

// ── Quote Form Templates ──────────────────────────────────────────────

export function quoteOwnerTemplate(fields: QuoteFormFields): string {
	const body = `
    <h1 style="margin:0 0 8px;font-size:22px;font-weight:700;color:#0f172a;">
      New Quote Request
    </h1>
    <p style="margin:0 0 24px;font-size:14px;color:#64748b;">Received ${timestamp()}</p>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
      ${field('Name', fields.name)}
      ${field('Email', fields.email)}
      ${field('Phone', fields.phone)}
      ${field('Preferred Contact', fields.preferredContact === 'phone' ? 'Phone' : 'Email')}
      ${divider()}
      ${field('Service Requested', fields.serviceRequested)}
      ${field('Project Description', fields.projectDescription)}
    </table>
    <p style="margin:24px 0 0;font-size:13px;color:#94a3b8;">
      Preferred contact: ${esc(fields.preferredContact)}. Reply to this email or call ${esc(fields.phone)} to follow up.
    </p>`;
	return emailShell(
		`New Quote Request — ${fields.name} — ${fields.serviceRequested}`,
		body
	);
}

export function quoteCustomerTemplate(fields: QuoteFormFields): string {
	const body = `
    <h1 style="margin:0 0 16px;font-size:22px;font-weight:700;color:#0f172a;">
      Your quote request has been received, ${esc(fields.name)}!
    </h1>
    <p style="margin:0 0 16px;font-size:15px;color:#334155;line-height:1.6;">
      Thank you for requesting a quote for <strong>${esc(fields.serviceRequested)}</strong>.
      We'll review your request and get back to you within
      <strong>${siteConfig.replyWithinHours} hours</strong>.
    </p>
    <p style="margin:0 0 24px;font-size:15px;color:#334155;line-height:1.6;">
      For urgent inquiries, reach us at
      <a href="tel:${esc(siteConfig.primaryPhone.replace(/\D/g, ''))}"
         style="color:#1d4ed8;font-weight:600;">${esc(siteConfig.primaryPhone)}</a>.
    </p>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0"
           style="background-color:#f8fafc;border-radius:6px;padding:16px;">
      <tr>
        <td style="padding:0;font-size:13px;color:#64748b;font-style:italic;">Your request summary:</td>
      </tr>
      <tr>
        <td style="padding:8px 0 0;font-size:14px;color:#334155;line-height:1.6;">
          <strong>Service:</strong> ${esc(fields.serviceRequested)}<br>
          <strong>Description:</strong> ${esc(fields.projectDescription)}
        </td>
      </tr>
    </table>`;
	return emailShell(
		`Your quote request has been received — ${siteConfig.businessName}`,
		body
	);
}
