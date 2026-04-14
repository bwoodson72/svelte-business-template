import { defineField, defineType } from 'sanity';

export const servicesIndexPageType = defineType({
	name: 'servicesIndexPage',
	title: 'Services Index Page',
	type: 'document',
	fields: [
		defineField({ name: 'headline', title: 'Headline', type: 'string' }),
		defineField({ name: 'subheadline', title: 'Subheadline', type: 'text', rows: 2 }),
		defineField({
			name: 'introBody',
			title: 'Intro Body',
			type: 'text',
			rows: 4,
			description: 'Optional introductory copy shown before the services grid.'
		}),
		defineField({ name: 'seo', title: 'SEO', type: 'seoFields' })
	],
	preview: {
		prepare: () => ({ title: 'Services Index Page' })
	}
});

export default servicesIndexPageType;
