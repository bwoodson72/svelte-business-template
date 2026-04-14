import { defineField, defineType } from 'sanity';

export const faqPageType = defineType({
	name: 'faqPage',
	title: 'FAQ Page',
	type: 'document',
	fields: [
		defineField({ name: 'headline', title: 'Headline', type: 'string' }),
		defineField({ name: 'subheadline', title: 'Subheadline', type: 'text', rows: 2 }),
		defineField({ name: 'ctaHeadline', title: 'Bottom CTA Headline', type: 'string' }),
		defineField({ name: 'seo', title: 'SEO', type: 'seoFields' })
	],
	preview: {
		prepare: () => ({ title: 'FAQ Page' })
	}
});

export default faqPageType;
