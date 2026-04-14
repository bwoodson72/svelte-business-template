/**
 * Service detail — universal load options.
 *
 * prerender is intentionally omitted: form actions (quoteRequest in
 * +page.server.ts) require server runtime and prevent prerendering.
 * SvelteKit enforces this automatically.
 */
export const ssr = true;
