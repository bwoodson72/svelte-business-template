# Extensions

This template ships optional integrations that are **off by default**. Each extension is isolated behind a feature flag and uses dynamic imports, so disabled extensions add zero runtime overhead.

## Enabling an extension

1. Open `apps/web/src/lib/config/features.ts` and set the flag to `true`.
2. Add the required environment variables to `apps/web/.env` (see the extension's doc below).
3. Install any additional packages the extension requires (listed in each doc).

## Available extensions

| Extension | Flag | Purpose | Doc |
|-----------|------|---------|-----|
| HubSpot | `crm.hubspot` | Push contacts + notes to HubSpot CRM | [HUBSPOT.md](./HUBSPOT.md) |
| Pipedrive | `crm.pipedrive` | Create Persons + Leads in Pipedrive | [PIPEDRIVE.md](./PIPEDRIVE.md) |
| Calendly | `booking.calendly` | Inline Calendly scheduling widget | [CALENDLY.md](./CALENDLY.md) |
| Square Appointments | `booking.square` | Square Appointments booking iframe | [SQUARE_BOOKING.md](./SQUARE_BOOKING.md) |
| Stripe | `payments.stripe` | Deposit payments via Stripe Checkout | [STRIPE.md](./STRIPE.md) |
| Better Auth | `auth.betterAuth` | Session auth for gated content | [BETTER_AUTH.md](./BETTER_AUTH.md) |

## Extension architecture

```
apps/web/src/lib/
├── config/
│   └── features.ts              ← All feature flags live here
├── extensions/
│   ├── crm/
│   │   ├── hubspot.ts
│   │   └── pipedrive.ts
│   ├── payments/
│   │   └── stripe.ts
│   └── auth/
│       └── better-auth.ts
├── components/extensions/
│   ├── CalendlyEmbed.svelte
│   └── SquareBookingEmbed.svelte
└── server/
    └── lead-handler.ts          ← Orchestrates CRM + email on form submission
```

### Rule: never import extension modules at the top level

CRM and payment modules are imported **inside** feature flag guards using dynamic `import()`. This ensures tree-shaking works correctly and unused extensions never appear in the production bundle.

```ts
// ✅ Correct — dynamic import inside flag guard
if (isEnabled('crm.hubspot')) {
  const { pushContactToHubspot } = await import('$lib/extensions/crm/hubspot');
  await pushContactToHubspot(fields);
}

// ❌ Wrong — static import at the top of the file
import { pushContactToHubspot } from '$lib/extensions/crm/hubspot';
```

### Adding a new extension

1. Create the module in `apps/web/src/lib/extensions/<category>/<name>.ts`.
2. Add a flag to `features.ts`.
3. Guard the call site with `isEnabled(...)` + dynamic import.
4. Add the env vars to `apps/web/.env.example`.
5. Write a doc in `docs/extensions/`.
6. Add a row to the table above.
