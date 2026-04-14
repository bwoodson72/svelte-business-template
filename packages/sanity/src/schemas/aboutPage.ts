import { defineArrayMember, defineField, defineType } from 'sanity';

export const aboutPageType = defineType({
	name: 'aboutPage',
	title: 'About Page',
	type: 'document',
	fields: [
		defineField({ name: 'headline', title: 'Headline', type: 'string' }),
		defineField({ name: 'subheadline', title: 'Subheadline', type: 'text', rows: 2 }),
		defineField({
			name: 'heroImage',
			title: 'Hero Image',
			type: 'image',
			options: { hotspot: true },
			fields: [defineField({ name: 'alt', title: 'Alt Text', type: 'string' })]
		}),
		defineField({ name: 'storyHeadline', title: 'Our Story Headline', type: 'string' }),
		defineField({
			name: 'storyBody',
			title: 'Our Story Body',
			type: 'array',
			of: [defineArrayMember({ type: 'block' })]
		}),
		defineField({
			name: 'team',
			title: 'Team Members',
			type: 'array',
			of: [defineArrayMember({ type: 'reference', to: [{ type: 'teamMember' }] })]
		}),
		defineField({ name: 'credentialsHeadline', title: 'Credentials / Certifications Headline', type: 'string' }),
		defineField({
			name: 'credentials',
			title: 'Credentials',
			type: 'array',
			of: [
				defineArrayMember({
					type: 'object',
					fields: [
						defineField({ name: 'label', title: 'Label', type: 'string' }),
						defineField({ name: 'body', title: 'Body', type: 'text', rows: 2 })
					],
					preview: { select: { title: 'label' } }
				})
			]
		}),
		defineField({ name: 'philosophyHeadline', title: 'Philosophy / Values Headline', type: 'string' }),
		defineField({
			name: 'philosophyBody',
			title: 'Philosophy Body',
			type: 'array',
			of: [defineArrayMember({ type: 'block' })]
		}),
		defineField({ name: 'ctaHeadline', title: 'CTA Headline', type: 'string' }),
		defineField({ name: 'seo', title: 'SEO', type: 'seoFields' })
	],
	preview: {
		prepare: () => ({ title: 'About Page' })
	}
});

export default aboutPageType;
