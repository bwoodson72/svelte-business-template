# Stripe Deposit Extension

Adds a `/deposit` route that lets customers pay a deposit via Stripe Checkout. After a successful payment, customers are redirected to `/deposit/success`.

## Setup

### 1. Install the Stripe SDK

```bash
pnpm --filter web add stripe
```

### 2. Get your Stripe API keys

1. Log in to the [Stripe Dashboard](https://dashboard.stripe.com/apikeys).
2. Copy your **Secret key** (`sk_live_...` for production, `sk_test_...` for testing).
3. Copy your **Publishable key** (`pk_live_...` / `pk_test_...`).

### 3. Set environment variables

```bash
# apps/web/.env
STRIPE_SECRET_KEY=sk_test_xxxxxxxxxxxxxxxxxxxx
PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxxxxxxxxxxxxxxxxx
```

### 4. Enable the feature flag

```ts
// apps/web/src/lib/config/features.ts
export const features = {
  // ...
  payments: {
    stripe: true,   // ← change to true
  },
  // ...
};
```

## Usage

### Direct link

Navigate customers to `/deposit` directly. They can enter their email and are charged the default deposit amount (currently `$100.00` = `10000` cents).

### Pre-filled from a service page

Link to `/deposit` with query parameters to pre-fill the amount and description:

```html
<a href="/deposit?amount=15000&description=HVAC+Tune-Up+Deposit">Pay $150 Deposit</a>
```

| Parameter     | Description                            | Example         |
|---------------|----------------------------------------|-----------------|
| `amount`      | Amount in cents                        | `10000` ($100)  |
| `description` | Line item label in Stripe Checkout     | `Plumbing Deposit` |

### Programmatic redirect

After a quote form submission, you can redirect to the deposit page:

```ts
redirect(303, `/deposit?amount=10000&description=Service+Deposit`);
```

## Webhook (optional)

For production, set up a Stripe webhook to confirm payment server-side:

1. In the Stripe Dashboard go to **Developers → Webhooks → Add endpoint**.
2. Point it at `https://yourdomain.com/api/stripe/webhook`.
3. Listen for the `checkout.session.completed` event.
4. Create `apps/web/src/routes/api/stripe/webhook/+server.ts` to handle it.

The template does not include a webhook handler — the `/deposit/success` redirect is sufficient for most service businesses.

## Customization

- **Deposit amount**: Set `amount` in cents. Update the hidden form field in `+page.svelte` or pass via URL params.
- **Currency**: Change `currency: 'usd'` to any [Stripe-supported currency](https://stripe.com/docs/currencies) in `stripe.ts`.
- **Collect phone**: Add `phone_number_collection: { enabled: true }` to the session options.
- **Metadata**: Pass `metadata: { serviceType: '...' }` to the session for searchability in the dashboard.

## Disabling

Set `payments.stripe = false`. The `/deposit` page shows a "not available" message and the Stripe module is never imported.
