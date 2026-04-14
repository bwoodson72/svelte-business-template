import { defineArrayMember, defineField, defineType } from 'sanity';

export const serviceType = defineType({
	name: 'service',
	title: 'Service',
	type: 'document',
	fields: [
		defineField({ name: 'title', title: 'Service Title', type: 'string', validation: (Rule) => Rule.required() }),
		defineField({
			name: 'slug',
			title: 'Slug',
			type: 'slug',
			options: { source: 'title', maxLength: 96 },
			validation: (Rule) => Rule.required()
		}),
		defineField({
			name: 'shortDescription',
			title: 'Short Description',
			type: 'text',
			rows: 3,
			description: 'One or two sentences used in service cards and list views.'
		}),
		defineField({
			name: 'heroImage',
			title: 'Hero Image',
			type: 'image',
			options: { hotspot: true },
			fields: [defineField({ name: 'alt', title: 'Alt Text', type: 'string' })]
		}),
		defineField({ name: 'overviewHeadline', title: 'Overview Headline', type: 'string' }),
		defineField({
			name: 'overviewBody',
			title: 'Overview Body',
			type: 'array',
			of: [defineArrayMember({ type: 'block' })]
		}),
		defineField({
			name: 'benefits',
			title: 'Benefits',
			type: 'array',
			of: [
				defineArrayMember({
					type: 'object',
					fields: [
						defineField({ name: 'headline', title: 'Headline', type: 'string' }),
						defineField({ name: 'body', title: 'Body', type: 'text', rows: 3 })
					],
					preview: { select: { title: 'headline' } }
				})
			]
		}),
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
		defineField({
			name: 'relatedFaqs',
			title: 'Related FAQs',
			type: 'array',
			of: [defineArrayMember({ type: 'reference', to: [{ type: 'faqItem' }] })]
		}),
		defineField({
			name: 'relatedTestimonials',
			title: 'Related Testimonials',
			type: 'array',
			of: [defineArrayMember({ type: 'reference', to: [{ type: 'testimonial' }] })]
		}),
		defineField({
			name: 'relatedServices',
			title: 'Related Services',
			type: 'array',
			of: [defineArrayMember({ type: 'reference', to: [{ type: 'service' }] })]
		}),
		defineField({ name: 'seo', title: 'SEO', type: 'seoFields' }),
		defineField({ name: 'publishedAt', title: 'Published At', type: 'datetime' }),
		defineField({ name: 'featured', title: 'Featured', type: 'boolean', initialValue: false }),
		defineField({ name: 'sortOrder', title: 'Sort Order', type: 'number', description: 'Lower numbers appear first.' })
	],
	orderings: [
		{ title: 'Sort Order', name: 'sortOrderAsc', by: [{ field: 'sortOrder', direction: 'asc' }] },
		{ title: 'Title A–Z', name: 'titleAsc', by: [{ field: 'title', direction: 'asc' }] }
	],
	preview: {
		select: { title: 'title', subtitle: 'shortDescription', media: 'heroImage' }
	}
});

export default serviceType;
