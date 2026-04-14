import { defineField, defineType } from 'sanity';

export const contactPageType = defineType({
	name: 'contactPage',
	title: 'Contact Page',
	type: 'document',
	fields: [
		defineField({ name: 'headline', title: 'Headline', type: 'string' }),
		defineField({ name: 'subheadline', title: 'Subheadline', type: 'text', rows: 2 }),
		defineField({ name: 'formHeadline', title: 'Form Section Headline', type: 'string' }),
		defineField({
			name: 'availabilityNote',
			title: 'Availability Note',
			type: 'string',
			description: 'e.g. "We respond within 1 business hour"'
		}),
		defineField({ name: 'showMap', title: 'Show Map Embed', type: 'boolean', initialValue: false }),
		defineField({
			name: 'mapEmbedUrl',
			title: 'Map Embed URL',
			type: 'url',
			description: 'Google Maps embed URL (visible only when Show Map is enabled).',
			hidden: ({ document }) => !document?.showMap
		}),
		defineField({ name: 'seo', title: 'SEO', type: 'seoFields' })
	],
	preview: {
		prepare: () => ({ title: 'Contact Page' })
	}
});

export default contactPageType;
