import { defineField, defineType } from 'sanity';

export const postCategoryType = defineType({
	name: 'postCategory',
	title: 'Post Category',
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
		defineField({ name: 'description', title: 'Description', type: 'text', rows: 2 })
	],
	preview: {
		select: { title: 'title', subtitle: 'description' }
	}
});

export default postCategoryType;
