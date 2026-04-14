# Better Auth Extension

Adds session-based authentication using [Better Auth](https://www.better-auth.com/). Use this when a project requires gated content, a customer portal, or account-based workflows.

The base template ships a stub (`getSession()` → always returns `null`) so pages that reference auth work without any configuration. Enable this extension when a specific project requires real auth.

## Setup

### 1. Install Better Auth

```bash
pnpm --filter web add better-auth
```

### 2. Set environment variables

```bash
# apps/web/.env
BETTER_AUTH_SECRET=your-random-secret-at-least-32-chars
BETTER_AUTH_URL=https://yourdomain.com   # or http://localhost:5173 in dev
```

For social providers, add their credentials too (e.g. `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`).

### 3. Enable the feature flag

```ts
// apps/web/src/lib/config/features.ts
export const features = {
  // ...
  auth: {
    betterAuth: true,   // ← change to true
  },
};
```

### 4. Initialize Better Auth

Replace the stub in `apps/web/src/lib/extensions/auth/better-auth.ts`:

```ts
import { betterAuth } from 'better-auth';
import { env } from '$env/dynamic/private';

export const auth = betterAuth({
  secret: env.BETTER_AUTH_SECRET,
  baseURL: env.BETTER_AUTH_URL,
  // Add your database adapter here:
  // database: { ...libsqlAdapter(env.DATABASE_URL) }
  // Add social providers:
  // socialProviders: { google: { clientId: env.GOOGLE_CLIENT_ID, clientSecret: env.GOOGLE_CLIENT_SECRET } }
});

export async function getSession(request: Request) {
  return auth.api.getSession({ headers: request.headers });
}
```

### 5. Wire up SvelteKit hooks

Create or update `apps/web/src/hooks.server.ts`:

```ts
import { auth } from '$lib/extensions/auth/better-auth';
import { svelteKitHandler } from 'better-auth/svelte-kit';

export async function handle({ event, resolve }) {
  return svelteKitHandler({ event, resolve, auth });
}
```

### 6. Add the API route

Create `apps/web/src/routes/api/auth/[...all]/+server.ts`:

```ts
import { auth } from '$lib/extensions/auth/better-auth';

export const { GET, POST } = auth.handler;
```

## Protecting routes

In a `+page.server.ts` load function:

```ts
import { redirect } from '@sveltejs/kit';
import { getSession } from '$lib/extensions/auth/better-auth';

export const load = async ({ request }) => {
  const session = await getSession(request);
  if (!session) redirect(302, '/login');
  return { user: session.user };
};
```

## Disabling

Set `auth.betterAuth = false`. The stub `getSession()` returns `null`. Any route that calls `getSession()` will treat all visitors as unauthenticated.
