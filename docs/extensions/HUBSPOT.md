# HubSpot CRM Extension

Automatically creates or updates a HubSpot contact whenever a contact or quote form is submitted. A note is attached to any newly created contact with the original message.

## Setup

### 1. Create a HubSpot Private App

1. In HubSpot, go to **Settings → Integrations → Private Apps**.
2. Click **Create a private app**.
3. Name it (e.g. "Website Lead Capture").
4. Under **Scopes**, enable:
   - `crm.objects.contacts.write`
   - `crm.objects.contacts.read`
   - `crm.objects.notes.write` (for the message note)
5. Click **Create app** and copy the **Access Token**.

### 2. Set the environment variable

```bash
# apps/web/.env
HUBSPOT_API_KEY=pat-na1-xxxxxxxxxxxx
```

### 3. Enable the feature flag

```ts
// apps/web/src/lib/config/features.ts
export const features = {
  crm: {
    hubspot: true,   // ← change to true
    pipedrive: false,
  },
  // ...
};
```

That's it. The next form submission will push to HubSpot.

## Behavior

- **Upsert**: If a contact with the same email already exists (409 conflict), the extension fetches the existing contact ID instead of failing.
- **Note**: A CRM note is created and associated with the contact, containing the form message or project description.
- **Never throws**: All errors are logged to `console.error` and swallowed so a HubSpot outage never loses a lead.

## Customization

The extension lives in `apps/web/src/lib/extensions/crm/hubspot.ts`. Common customizations:

- **Map extra fields**: Add `hs_lead_status`, `lifecyclestage`, or custom properties to the `properties` object in `pushContactToHubspot`.
- **Assign to an owner**: Add `"hubspot_owner_id": "12345"` to the contact properties.
- **Pipeline stage**: Create a Deal instead of (or in addition to) a Contact by calling the Deals API.

## Disabling

Set `crm.hubspot = false` in `features.ts`. The module is dynamically imported only when enabled, so there is no performance cost when disabled.
