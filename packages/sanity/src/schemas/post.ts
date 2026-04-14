import { defineArrayMember, defineField, defineType } from 'sanity';

export const postType = defineType({
	name: 'post',
	title: 'Blog Post',
	type: 'document',
	fields: [
		defineField({ name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required() }),
		defineField({
			name: 'slug',
			title: 'Slug',
			type: 'slug',
			options: { source: 'title', maxLength: 96 },
			validation: (Rule) => Rule.required()
		}),
		defineField({ name: 'excerpt', title: 'Excerpt', type: 'text', rows: 3 }),
		defineField({
			name: 'featuredImage',
			title: 'Featured Image',
			type: 'image',
			options: { hotspot: true },
			fields: [defineField({ name: 'alt', title: 'Alt Text', type: 'string' })]
		}),
		defineField({
			name: 'body',
			title: 'Body',
			type: 'array',
			of: [
				defineArrayMember({ type: 'block' }),
				defineArrayMember({
					type: 'image',
					options: { hotspot: true },
					fields: [defineField({ name: 'alt', title: 'Alt Text', type: 'string' })]
				})
			]
		}),
		defineField({
			name: 'categories',
			title: 'Categories',
			type: 'array',
			of: [defineArrayMember({ type: 'reference', to: [{ type: 'postCategory' }] })]
		}),
		defineField({
			name: 'author',
			title: 'Author',
			type: 'reference',
			to: [{ type: 'teamMember' }]
		}),
		defineField({ name: 'publishedAt', title: 'Published At', type: 'datetime', validation: (Rule) => Rule.required() }),
		defineField({ name: 'featured', title: 'Featured Post', type: 'boolean', initialValue: false }),
		defineField({ name: 'seo', title: 'SEO', type: 'seoFields' })
	],
	orderings: [
		{ title: 'Newest First', name: 'publishedAtDesc', by: [{ field: 'publishedAt', direction: 'desc' }] }
	],
	preview: {
		select: { title: 'title', subtitle: 'publishedAt', media: 'featuredImage' }
	}
});

export default postType;
