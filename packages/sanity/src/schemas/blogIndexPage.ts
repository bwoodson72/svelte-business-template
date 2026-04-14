import { defineField, defineType } from 'sanity';

export const blogIndexPageType = defineType({
	name: 'blogIndexPage',
	title: 'Blog Index Page',
	type: 'document',
	fields: [
		defineField({ name: 'headline', title: 'Headline', type: 'string' }),
		defineField({ name: 'subheadline', title: 'Subheadline', type: 'text', rows: 2 }),
		defineField({ name: 'seo', title: 'SEO', type: 'seoFields' })
	],
	preview: {
		prepare: () => ({ title: 'Blog Index Page' })
	}
});

export default blogIndexPageType;
