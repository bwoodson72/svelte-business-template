# Pipedrive CRM Extension

Automatically creates a Person and a Lead in Pipedrive whenever a contact or quote form is submitted. If a Person with the submitted email already exists, it is reused.

## Setup

### 1. Get your Pipedrive API token

1. In Pipedrive, go to **Settings → Personal Preferences → API**.
2. Copy your **Personal API Token** (or create a dedicated Service Account for production).

### 2. Set the environment variable

```bash
# apps/web/.env
PIPEDRIVE_API_TOKEN=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

### 3. Enable the feature flag

```ts
// apps/web/src/lib/config/features.ts
export const features = {
  crm: {
    hubspot: false,
    pipedrive: true,   // ← change to true
  },
  // ...
};
```

## Behavior

- **Person lookup**: Searches Pipedrive for an existing person by email address. Creates one if not found.
- **Lead creation**: Always creates a new Lead linked to the Person. The lead title is `"{name} — {serviceRequested or 'Contact'}"`.
- **Never throws**: Errors are logged and swallowed; a Pipedrive outage will never lose a submission.

## Customization

The extension is in `apps/web/src/lib/extensions/crm/pipedrive.ts`.

- **Custom fields**: Add `custom_fields` to the person or lead payload with your Pipedrive field keys.
- **Pipeline/stage**: Pass `pipeline_id` and `stage_id` when creating the Lead to place it in a specific pipeline.
- **Deal instead of Lead**: Call `POST /deals` instead of `POST /leads` if your team works in the Deals view.
- **Note**: Add a second request to `POST /notes` with `lead_id` set to the created lead's `id` to attach the message as a note.

## Disabling

Set `crm.pipedrive = false` in `features.ts`. The module is never imported when disabled.
