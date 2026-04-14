# Calendly Booking Extension

Embeds a Calendly inline scheduling widget anywhere on the site. The widget only renders when the feature flag is enabled, adding zero overhead when unused.

## Setup

### 1. Get your Calendly scheduling link

1. Log in to Calendly.
2. Navigate to **Event Types** and open (or create) the event type you want to embed.
3. Click **Share** → **Add to website** → copy the **Inline embed URL** (looks like `https://calendly.com/your-username/30min`).

### 2. Enable the feature flag

```ts
// apps/web/src/lib/config/features.ts
export const features = {
  // ...
  booking: {
    calendly: true,   // ← change to true
    square: false,
  },
  // ...
};
```

### 3. Add the component to a page

```svelte
<script>
  import CalendlyEmbed from '$lib/components/extensions/CalendlyEmbed.svelte';
</script>

<CalendlyEmbed url="https://calendly.com/your-username/30min" />
```

Optional: override the widget height (default 700px):

```svelte
<CalendlyEmbed url="https://calendly.com/your-username/30min" height={900} />
```

## Behavior

- The Calendly CSS and JS assets are loaded via `<svelte:head>` only when `booking.calendly` is `true`.
- The widget renders as an inline `div` with the `calendly-inline-widget` class.
- No backend integration is required — all booking logic is handled by Calendly.

## Customization

Pass query parameters to the Calendly URL to pre-fill information:

```
https://calendly.com/your-username/30min?name=John&email=john@example.com&a1=Plumbing+Repair
```

| Parameter | Description |
|-----------|-------------|
| `name`    | Pre-fill customer name |
| `email`   | Pre-fill customer email |
| `a1`–`a10` | Custom questions (must match order in Calendly event settings) |
| `hide_gdpr_banner=1` | Hides the GDPR banner |

## Disabling

Set `booking.calendly = false`. The script tags and widget div are never rendered.
