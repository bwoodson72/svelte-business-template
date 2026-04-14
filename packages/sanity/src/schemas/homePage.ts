import { defineArrayMember, defineField, defineType } from 'sanity';

export const homePageType = defineType({
	name: 'homePage',
	title: 'Home Page',
	type: 'document',
	fields: [
		// ── Hero ──────────────────────────────────────────────────────
		defineField({
			name: 'hero',
			title: 'Hero Section',
			type: 'object',
			fields: [
				defineField({ name: 'headline', title: 'Headline', type: 'string' }),
				defineField({ name: 'subheadline', title: 'Subheadline', type: 'text', rows: 2 }),
				defineField({
					name: 'image',
					title: 'Hero Image',
					type: 'image',
					options: { hotspot: true },
					fields: [defineField({ name: 'alt', title: 'Alt Text', type: 'string' })]
				}),
				defineField({ name: 'primaryCtaLabel', title: 'Primary CTA Label', type: 'string' }),
				defineField({ name: 'primaryCtaHref', title: 'Primary CTA URL', type: 'string' }),
				defineField({ name: 'secondaryCtaLabel', title: 'Secondary CTA Label', type: 'string' }),
				defineField({ name: 'secondaryCtaHref', title: 'Secondary CTA URL', type: 'string' })
			]
		}),

		// ── Trust Signals ─────────────────────────────────────────────
		defineField({
			name: 'trustSignals',
			title: 'Trust Signals',
			type: 'array',
			description: 'Stats or proof points shown below the hero, e.g. "10+ Years in Business".',
			of: [
				defineArrayMember({
					type: 'object',
					fields: [
						defineField({ name: 'icon', title: 'Icon Key', type: 'string', description: 'e.g. "star", "check", "clock"' }),
						defineField({ name: 'label', title: 'Label', type: 'string' }),
						defineField({ name: 'value', title: 'Value', type: 'string' })
					],
					preview: { select: { title: 'label', subtitle: 'value' } }
				})
			]
		}),

		// ── Featured Services ─────────────────────────────────────────
		defineField({
			name: 'featuredServices',
			title: 'Featured Services',
			type: 'array',
			of: [defineArrayMember({ type: 'reference', to: [{ type: 'service' }] })]
		}),

		// ── Value Props ───────────────────────────────────────────────
		defineField({ name: 'valuePropHeadline', title: 'Value Props Headline', type: 'string' }),
		defineField({
			name: 'valueProps',
			title: 'Value Props',
			type: 'array',
			of: [
				defineArrayMember({
					type: 'object',
					fields: [
						defineField({ name: 'icon', title: 'Icon Key', type: 'string' }),
						defineField({ name: 'headline', title: 'Headline', type: 'string' }),
						defineField({ name: 'body', title: 'Body', type: 'text', rows: 3 })
					],
					preview: { select: { title: 'headline' } }
				})
			]
		}),

		// ── Process ───────────────────────────────────────────────────
		defineField({ name: 'processHeadline', title: 'Process Section Headline', type: 'string' }),
		defineField({
			name: 'processSteps',
			title: 'Process Steps',
			type: 'array',
			of: [
				defineArrayMember({
					type: 'object',
					fields: [
						defineField({ name: 'stepNumber', title: 'Step Number', type: 'number' }),
						defineField({ name: 'headline', title: 'Step Headline', type: 'string' }),
						defineField({ name: 'body', title: 'Step Body', type: 'text', rows: 3 })
					],
					preview: { select: { title: 'headline', subtitle: 'stepNumber' } }
				})
			]
		}),

		// ── Testimonials ──────────────────────────────────────────────
		defineField({ name: 'testimonialsHeadline', title: 'Testimonials Headline', type: 'string' }),
		defineField({
			name: 'featuredTestimonials',
			title: 'Featured Testimonials',
			type: 'array',
			of: [defineArrayMember({ type: 'reference', to: [{ type: 'testimonial' }] })]
		}),

		// ── Service Area Preview ──────────────────────────────────────
		defineField({ name: 'serviceAreaPreviewHeadline', title: 'Service Area Section Headline', type: 'string' }),

		// ── FAQ Preview ───────────────────────────────────────────────
		defineField({ name: 'faqPreviewHeadline', title: 'FAQ Section Headline', type: 'string' }),
		defineField({
			name: 'faqPreviewItems',
			title: 'FAQ Preview Items',
			type: 'array',
			of: [defineArrayMember({ type: 'reference', to: [{ type: 'faqItem' }] })]
		}),

		// ── Final CTA ─────────────────────────────────────────────────
		defineField({ name: 'finalCtaHeadline', title: 'Final CTA Headline', type: 'string' }),
		defineField({ name: 'finalCtaBody', title: 'Final CTA Body', type: 'text', rows: 3 }),

		defineField({ name: 'seo', title: 'SEO', type: 'seoFields' })
	],
	preview: {
		prepare: () => ({ title: 'Home Page' })
	}
});

export default homePageType;
