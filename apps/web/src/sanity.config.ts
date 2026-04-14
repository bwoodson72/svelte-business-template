/**
 * Sanity Studio configuration for apps/web.
 *
 * Consumed by the /studio route (routes/studio/+page.svelte).
 * Schemas are imported from the @template/sanity workspace package.
 */
import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { assist, contextDocumentTypeName } from '@sanity/assist';
import { schemaTypes } from '@template/sanity';

// ── AI Assist preset helpers ───────────────────────────────────────────────
// Builds the Portable Text block format used by @sanity/assist's __presets API.
// Segments of the form <field:path> become FieldRef mark annotations so the Studio
// can render them as live field references when an instruction runs.

let _k = 0;
const k = () => `aip${++_k}`;

type Span = { _type: 'span'; _key: string; marks: string[]; text: string };
type MarkDef = { _type: 'sanity.assist.instruction.fieldRef'; _key: string; path: string };
type PromptBlock = { _type: 'block'; _key: string; style: 'normal'; markDefs: MarkDef[]; children: Span[] };

/** Convert a template string with `<field:path>` tokens into a PromptBlock[]. */
function prompt(template: string): PromptBlock[] {
	const parts = template.split(/(<field:[^>]+>)/g);
	const markDefs: MarkDef[] = [];
	const children: Span[] = [];

	for (const part of parts) {
		const m = part.match(/^<field:(.+)>$/);
		if (m) {
			const refKey = k();
			markDefs.push({ _type: 'sanity.assist.instruction.fieldRef', _key: refKey, path: m[1] });
			children.push({ _type: 'span', _key: k(), marks: [refKey], text: m[1] });
		} else if (part) {
			children.push({ _type: 'span', _key: k(), marks: [], text: part });
		}
	}

	return [{ _type: 'block', _key: k(), style: 'normal', markDefs, children }];
}

/** One preset instruction entry. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Instruction = { _key: string; title: string; prompt: any[] };
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Preset = { fields: { path: string; instructions: Instruction[] }[] };

function inst(title: string, template: string): Instruction {
	return { _key: k(), title, prompt: prompt(template) };
}

// Starter preset instructions, keyed by schema type name.
// These appear in the ✨ sparkle menu for each field once AI Assist is activated.
const presets: Record<string, Preset> = {
	service: {
		fields: [
			{
				path: 'shortDescription',
				instructions: [
					inst(
						'Write short description from title',
						'Write a 1–2 sentence description of the <field:title> service. Focus on the customer benefit. Keep it under 30 words. Plain text, no markdown.'
					)
				]
			},
			{
				path: 'overviewBody',
				instructions: [
					inst(
						'Write service overview',
						'Write a 2–3 paragraph overview of the <field:title> service for a local service business website. Address what the service is, who it is for, and why it matters. Use a friendly, professional tone. No markdown formatting — use plain paragraphs.'
					)
				]
			},
			{
				path: 'seo.seoTitle',
				instructions: [
					inst(
						'Generate SEO title',
						'Write an SEO title for a service page about <field:title>. Include the service name and imply local service. Keep it under 60 characters. No quotes.'
					)
				]
			},
			{
				path: 'seo.metaDescription',
				instructions: [
					inst(
						'Generate meta description',
						'Write a meta description for a service page about <field:title>. Use the short description as context: <field:shortDescription>. Keep it between 140–160 characters. Include a soft call to action. No quotes.'
					)
				]
			}
		]
	},
	serviceArea: {
		fields: [
			{
				path: 'localHeadline',
				instructions: [
					inst(
						'Write local headline',
						'Write a headline for a service area page targeting <field:title>. The headline should feel locally relevant and reference the city or area by name. Keep it under 12 words.'
					)
				]
			},
			{
				path: 'localIntroBody',
				instructions: [
					inst(
						'Write local intro',
						'Write a 2-paragraph intro for a service area page targeting <field:title>. Mention the area by name naturally. Describe how the business serves this area and what makes it a good fit for local customers. Do not use generic filler phrases like "look no further."'
					)
				]
			},
			{
				path: 'seo.seoTitle',
				instructions: [
					inst(
						'Generate SEO title',
						'Write an SEO title for a service area page targeting <field:title>. Include the city name and reference home services or contracting. Keep it under 60 characters.'
					)
				]
			},
			{
				path: 'seo.metaDescription',
				instructions: [
					inst(
						'Generate meta description',
						'Write a meta description for a service area page about <field:title>. Keep it between 140–160 characters. Mention the area by name and include a soft call to action.'
					)
				]
			}
		]
	},
	post: {
		fields: [
			{
				path: 'excerpt',
				instructions: [
					inst(
						'Write excerpt from title',
						'Write a 1–2 sentence blog post excerpt based on the title: <field:title>. It should tease the content and encourage a click. Keep it under 40 words.'
					)
				]
			},
			{
				path: 'seo.seoTitle',
				instructions: [
					inst(
						'Generate SEO title',
						'Write an SEO title for a blog post titled <field:title>. Keep it under 60 characters. Make it clear and click-worthy without being clickbait.'
					)
				]
			},
			{
				path: 'seo.metaDescription',
				instructions: [
					inst(
						'Generate meta description',
						'Write a meta description for a blog post titled <field:title>. Use the excerpt as context: <field:excerpt>. Keep it between 140–160 characters.'
					)
				]
			}
		]
	},
	homePage: {
		fields: [
			{
				path: 'hero.subheadline',
				instructions: [
					inst(
						'Write hero subheadline',
						'Write a subheadline for a local service business homepage hero. The headline is: <field:hero.headline>. The subheadline should support the headline with a clear value statement. Keep it under 20 words. No markdown.'
					)
				]
			},
			{
				path: 'finalCtaBody',
				instructions: [
					inst(
						'Write CTA body copy',
						'Write 1–2 sentences of supporting copy for a final CTA section on a local service business website. The CTA headline is: <field:finalCtaHeadline>. Keep it encouraging and action-oriented. Under 30 words.'
					)
				]
			}
		]
	},
	faqItem: {
		fields: [
			{
				path: 'answer',
				instructions: [
					inst(
						'Write answer from question',
						'Write a clear, helpful answer to the following FAQ question for a local service business: <field:question>. Keep it between 2–4 sentences. Use plain, conversational language. No markdown formatting.'
					)
				]
			}
		]
	}
};

// Singleton document types — only one instance of each should exist
const singletonTypes = new Set([
	'siteSettings',
	'navigation',
	'footerSettings',
	'homePage',
	'aboutPage',
	'servicesIndexPage',
	'contactPage',
	'faqPage',
	'blogIndexPage'
]);

const singletonActions = new Set(['publish', 'discardChanges', 'restore']);

/**
 * Factory — called from the Studio layout with env vars injected by the
 * Svelte component (where $env/static/public is always resolved correctly).
 */
export default function createSanityConfig(projectId: string, dataset: string) {
return defineConfig({
	name: 'default',
	title: 'Service Business — Content Studio',
	basePath: '/studio',

	projectId: projectId || '',
	dataset: dataset || 'production',

	plugins: [
		structureTool({
			structure: (S) =>
				S.list()
					.title('Content')
					.items([
						// ── Site Configuration ─────────────────────────────
						S.listItem()
							.title('Site Settings')
							.id('siteSettings')
							.child(S.document().schemaType('siteSettings').documentId('siteSettings')),
						S.listItem()
							.title('Navigation')
							.id('mainNavigation')
							.child(S.document().schemaType('navigation').documentId('mainNavigation')),
						S.listItem()
							.title('Footer Settings')
							.id('footerSettings')
							.child(S.document().schemaType('footerSettings').documentId('footerSettings')),

						S.divider(),

						// ── Pages ──────────────────────────────────────────
						S.listItem()
							.title('Home Page')
							.id('homePage')
							.child(S.document().schemaType('homePage').documentId('homePage')),
						S.listItem()
							.title('About Page')
							.id('aboutPage')
							.child(S.document().schemaType('aboutPage').documentId('aboutPage')),
						S.listItem()
							.title('Services Index Page')
							.id('servicesIndexPage')
							.child(S.document().schemaType('servicesIndexPage').documentId('servicesIndexPage')),
						S.listItem()
							.title('Contact Page')
							.id('contactPage')
							.child(S.document().schemaType('contactPage').documentId('contactPage')),
						S.listItem()
							.title('FAQ Page')
							.id('faqPage')
							.child(S.document().schemaType('faqPage').documentId('faqPage')),
						S.listItem()
							.title('Blog Index Page')
							.id('blogIndexPage')
							.child(S.document().schemaType('blogIndexPage').documentId('blogIndexPage')),

						S.divider(),

						// ── Repeatable Content ─────────────────────────────
						S.documentTypeListItem('service').title('Services'),
						S.documentTypeListItem('serviceArea').title('Service Areas'),
						S.documentTypeListItem('post').title('Blog Posts'),
						S.documentTypeListItem('postCategory').title('Post Categories'),
						S.documentTypeListItem('testimonial').title('Testimonials'),
						S.documentTypeListItem('faqItem').title('FAQ Items'),
						S.documentTypeListItem('teamMember').title('Team Members'),

						S.divider(),

						// ── AI ─────────────────────────────────────────────
						S.listItem()
							.title('AI Context')
							.id(contextDocumentTypeName)
							.child(
								S.document()
									.schemaType(contextDocumentTypeName)
									.documentId('aiContext.brandVoice')
							)
					])
		}),
		// Vision: GROQ query playground — useful for debugging
		visionTool(),
		// AI Assist: first-time activation requires a Studio admin to open any document,
		// click the ✨ sparkle icon, and click "Enable Sanity AI Assist."
		// This creates a Sanity AI token automatically. Requires Growth plan or higher.
		//
		// __presets is an internal API that ships starter instructions with the Studio.
		// Instructions appear in the ✨ sparkle menu for each configured field.
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		assist({ __presets: presets } as any)
	],

	schema: {
		types: schemaTypes,
		// Prevent creating new singleton documents (they should only be edited, not created)
		templates: (templates) =>
			templates.filter(({ schemaType }) => !singletonTypes.has(schemaType))
	},

	document: {
		// Disable "new document" and "delete" actions for singletons
		actions: (input, context) =>
			singletonTypes.has(context.schemaType)
				? input.filter(({ action }) => action && singletonActions.has(action))
				: input
	}
});
}
