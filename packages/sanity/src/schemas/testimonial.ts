import { defineField, defineType } from 'sanity';

export const testimonialType = defineType({
	name: 'testimonial',
	title: 'Testimonial',
	type: 'document',
	fields: [
		defineField({ name: 'authorName', title: 'Author Name', type: 'string', validation: (Rule) => Rule.required() }),
		defineField({ name: 'authorTitle', title: 'Author Title / Role', type: 'string', description: 'e.g. "Homeowner in Fort Worth"' }),
		defineField({
			name: 'authorPhoto',
			title: 'Author Photo',
			type: 'image',
			options: { hotspot: true },
			fields: [defineField({ name: 'alt', title: 'Alt Text', type: 'string' })]
		}),
		defineField({
			name: 'body',
			title: 'Testimonial Text',
			type: 'text',
			rows: 5,
			validation: (Rule) => Rule.required()
		}),
		defineField({
			name: 'rating',
			title: 'Rating',
			type: 'number',
			options: {
				list: [
					{ title: '⭐', value: 1 },
					{ title: '⭐⭐', value: 2 },
					{ title: '⭐⭐⭐', value: 3 },
					{ title: '⭐⭐⭐⭐', value: 4 },
					{ title: '⭐⭐⭐⭐⭐', value: 5 }
				]
			},
			initialValue: 5
		}),
		defineField({
			name: 'source',
			title: 'Review Source',
			type: 'string',
			options: {
				list: [
					{ title: 'Google', value: 'Google' },
					{ title: 'Yelp', value: 'Yelp' },
					{ title: 'Facebook', value: 'Facebook' },
					{ title: 'HomeAdvisor', value: 'HomeAdvisor' },
					{ title: 'Angi', value: 'Angi' },
					{ title: 'Direct / Website', value: 'Direct' }
				]
			}
		}),
		defineField({
			name: 'relatedService',
			title: 'Related Service',
			type: 'reference',
			to: [{ type: 'service' }]
		}),
		defineField({ name: 'featured', title: 'Featured', type: 'boolean', initialValue: false })
	],
	orderings: [
		{ title: 'Rating High–Low', name: 'ratingDesc', by: [{ field: 'rating', direction: 'desc' }] }
	],
	preview: {
		select: { title: 'authorName', subtitle: 'source', media: 'authorPhoto' }
	}
});

export default testimonialType;
