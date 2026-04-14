import { defineArrayMember, defineField, defineType } from 'sanity';

export const teamMemberType = defineType({
	name: 'teamMember',
	title: 'Team Member',
	type: 'document',
	fields: [
		defineField({ name: 'name', title: 'Full Name', type: 'string', validation: (Rule) => Rule.required() }),
		defineField({ name: 'role', title: 'Role / Title', type: 'string' }),
		defineField({
			name: 'photo',
			title: 'Photo',
			type: 'image',
			options: { hotspot: true },
			fields: [defineField({ name: 'alt', title: 'Alt Text', type: 'string' })]
		}),
		defineField({
			name: 'bio',
			title: 'Bio',
			type: 'array',
			of: [defineArrayMember({ type: 'block' })]
		}),
		defineField({ name: 'sortOrder', title: 'Sort Order', type: 'number' })
	],
	orderings: [
		{ title: 'Sort Order', name: 'sortOrderAsc', by: [{ field: 'sortOrder', direction: 'asc' }] }
	],
	preview: {
		select: { title: 'name', subtitle: 'role', media: 'photo' }
	}
});

export default teamMemberType;
