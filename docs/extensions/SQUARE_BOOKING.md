# Square Appointments Booking Extension

Embeds a Square Appointments booking widget via `<iframe>`. Only renders when the feature flag is enabled.

## Setup

### 1. Get your Square Appointments embed URL

1. Log in to **Square Dashboard** → **Appointments**.
2. Go to **Online Booking** → **Booking Website**.
3. Click **Embed** or **Share** and copy the widget URL (format: `https://square.site/appointments/buyer/widget/...`).

### 2. Enable the feature flag

```ts
// apps/web/src/lib/config/features.ts
export const features = {
  // ...
  booking: {
    calendly: false,
    square: true,   // ← change to true
  },
  // ...
};
```

### 3. Add the component to a page

```svelte
<script>
  import SquareBookingEmbed from '$lib/components/extensions/SquareBookingEmbed.svelte';
</script>

<SquareBookingEmbed src="https://square.site/appointments/buyer/widget/YOUR_WIDGET_ID/services" />
```

## Behavior

- Renders an `<iframe>` pointing at the Square Appointments widget URL.
- Width is 100% of the parent container; height defaults to 800px.
- When `booking.square` is `false`, nothing is rendered — no network requests, no DOM nodes.

## Customization

The `SquareBookingEmbed` component accepts a single `src` prop. To change the height, edit the component directly at `apps/web/src/lib/components/extensions/SquareBookingEmbed.svelte`:

```svelte
<iframe {src} title="Online Booking" width="100%" height="1000" ... />
```

## Notes

- You can use Square and Calendly simultaneously if needed — both flags can be `true`. You would include each component separately on the page.
- Square's iframe does not support pre-filling customer information the way Calendly query params do. Customers fill in their details directly in the Square widget.

## Disabling

Set `booking.square = false`. The iframe is never rendered.
