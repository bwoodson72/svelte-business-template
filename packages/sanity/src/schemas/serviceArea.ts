import { defineArrayMember, defineField, defineType } from 'sanity';

export const serviceAreaType = defineType({
	name: 'serviceArea',
	title: 'Service Area',
	type: 'document',
	fields: [
		defineField({ name: 'title', title: 'Area Name', type: 'string', validation: (Rule) => Rule.required() }),
		defineField({
			name: 'slug',
			title: 'Slug',
			type: 'slug',
			options: { source: 'title', maxLength: 96 },
			validation: (Rule) => Rule.required()
		}),
		defineField({ name: 'state', title: 'State / Province', type: 'string' }),
		defineField({
			name: 'localHeadline',
			title: 'Local Headline',
			type: 'string',
			description: 'e.g. "HVAC Services in Fort Worth, TX"'
		}),
		defineField({
			name: 'localIntroBody',
			title: 'Local Intro Body',
			type: 'array',
			of: [defineArrayMember({ type: 'block' })]
		}),
		defineField({
			name: 'relatedServices',
			title: 'Services Available in This Area',
			type: 'array',
			of: [defineArrayMember({ type: 'reference', to: [{ type: 'service' }] })]
		}),
		defineField({
			name: 'localTrustSignals',
			title: 'Local Trust Signals',
			type: 'array',
			description: 'Stats or proof points specific to this area.',
			of: [
				defineArrayMember({
					type: 'object',
					fields: [
						defineField({ name: 'label', title: 'Label', type: 'string' }),
						defineField({ name: 'body', title: 'Body / Stat', type: 'string' })
					],
					preview: { select: { title: 'label', subtitle: 'body' } }
				})
			]
		}),
		defineField({
			name: 'relatedFaqs',
			title: 'Related FAQs',
			type: 'array',
			of: [defineArrayMember({ type: 'reference', to: [{ type: 'faqItem' }] })]
		}),
		defineField({ name: 'ctaHeadline', title: 'CTA Headline', type: 'string' }),
		defineField({ name: 'seo', title: 'SEO', type: 'seoFields' })
	],
	orderings: [
		{ title: 'Name A–Z', name: 'titleAsc', by: [{ field: 'title', direction: 'asc' }] }
	],
	preview: {
		select: { title: 'title', subtitle: 'state' }
	}
});

export default serviceAreaType;
