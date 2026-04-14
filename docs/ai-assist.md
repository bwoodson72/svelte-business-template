# Sanity AI Assist

[Sanity AI Assist](https://www.sanity.io/docs/ai-assist) adds one-click AI writing instructions to document fields in the Studio. Editors click the ✨ sparkle icon on a field to see available instructions and trigger them — no copy-pasting into ChatGPT, no leaving the Studio.

## Requirements

- Sanity project on the **Growth plan or higher**
- `@sanity/assist` v3.x installed (already in this template — see `apps/web/package.json`)
- `sanity` v3.26.0 or later

## First-time activation

AI Assist is not active until a Studio admin enables it for the project:

1. Open the Studio at `/studio`
2. Open any document (e.g. a Service)
3. Click the **✨ sparkle icon** that appears next to a field label
4. Click **"Enable Sanity AI Assist"**
5. Sanity automatically creates a project API token with the right scopes

This only needs to be done once per Sanity project. All team members can use AI Assist after that.

## Using instructions in the Studio

Once activated, editors use AI Assist like this:

1. Open a document
2. Hover over a field that has instructions — a **✨** icon appears
3. Click the sparkle icon to open the instruction panel
4. Click an instruction title (e.g. "Write short description from title") to run it
5. Review the generated text — accept, edit, or regenerate

## How starter instructions are wired

This template ships starter instructions via the `__presets` option in the `assist()` plugin call in `apps/web/src/sanity.config.ts`. Presets are built using a small `prompt()` helper that converts `<field:path>` tokens into Portable Text FieldRef marks — this is how AI Assist resolves live field values when an instruction runs.

```ts
// From sanity.config.ts
assist({ __presets: presets } as any)
```

To add or modify instructions, edit the `presets` object in `sanity.config.ts`.

## Fields with starter instructions

### Service documents (`service`)

| Field | Instruction | What it does |
|-------|-------------|--------------|
| `shortDescription` | Write short description from title | 1–2 sentence customer-benefit summary using `title` (≤30 words) |
| `overviewBody` | Write service overview | 2–3 paragraph overview using `title` |
| `seo.seoTitle` | Generate SEO title | Under-60-char title using `title` |
| `seo.metaDescription` | Generate meta description | 140–160 char description using `title` + `shortDescription` |

### Service Area documents (`serviceArea`)

| Field | Instruction | What it does |
|-------|-------------|--------------|
| `localHeadline` | Write local headline | Location-specific headline using `title` (≤12 words) |
| `localIntroBody` | Write local intro | 2-paragraph area intro using `title` |
| `seo.seoTitle` | Generate SEO title | Under-60-char title using `title` |
| `seo.metaDescription` | Generate meta description | 140–160 char description using `title` |

### Blog Post documents (`post`)

| Field | Instruction | What it does |
|-------|-------------|--------------|
| `excerpt` | Write excerpt from title | 1–2 sentence teaser using `title` (≤40 words) |
| `seo.seoTitle` | Generate SEO title | Under-60-char title using `title` |
| `seo.metaDescription` | Generate meta description | 140–160 char description using `title` + `excerpt` |

### Home Page document (`homePage`)

| Field | Instruction | What it does |
|-------|-------------|--------------|
| `hero.subheadline` | Write hero subheadline | Value statement using `hero.headline` (≤20 words) |
| `finalCtaBody` | Write CTA body copy | 1–2 encouraging sentences using `finalCtaHeadline` (≤30 words) |

### FAQ Items (`faqItem`)

| Field | Instruction | What it does |
|-------|-------------|--------------|
| `answer` | Write answer from question | 2–4 sentence plain-language answer using `question` |

## Adding new instructions

Edit the `presets` object in `apps/web/src/sanity.config.ts`. Add a new entry under the schema type name, or add a new `path` + `instructions` pair to an existing type:

```ts
const presets: Record<string, Preset> = {
  // ...existing entries...
  teamMember: {
    fields: [
      {
        path: 'bio',
        instructions: [
          inst(
            'Write bio from name and role',
            'Write a 2–3 sentence professional bio for <field:name>, who works as <field:role>. Use first person ("I") or third person consistently. Keep it under 60 words.'
          )
        ]
      }
    ]
  }
};
```

**`<field:path>` syntax** — references the current document's field value at generation time. Use dot notation for nested fields: `<field:hero.headline>`.

## AI Context document

The **AI Context** document stores reusable brand voice and style guidance. Instructions can reference it automatically for consistent tone across all generated content.

The template seeds one context document: **Brand Voice & Style Guide** (run `pnpm seed` from `packages/sanity`).

To update it:

1. Open the Studio
2. Click **AI Context** in the sidebar (under the bottom divider)
3. Edit the context text — update tone guidelines, audience description, CTA style
4. Publish

## Official docs

- [Sanity AI Assist overview](https://www.sanity.io/docs/ai-assist)
- [AI Context document](https://www.sanity.io/docs/ai-assist#ai-context)
