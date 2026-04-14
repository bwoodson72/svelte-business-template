import { defineArrayMember, defineField, defineType } from 'sanity';

export const navigationType = defineType({
	name: 'navigation',
	title: 'Navigation',
	type: 'document',
	fields: [
		defineField({
			name: 'title',
			title: 'Internal Title',
			type: 'string',
			description: 'e.g. "Main Navigation" — for Studio reference only',
			validation: (Rule) => Rule.required()
		}),
		defineField({
			name: 'items',
			title: 'Navigation Items',
			type: 'array',
			of: [
				defineArrayMember({
					type: 'object',
					name: 'navItem',
					title: 'Nav Item',
					fields: [
						defineField({ name: 'label', title: 'Label', type: 'string', validation: (Rule) => Rule.required() }),
						defineField({ name: 'href', title: 'URL', type: 'string', validation: (Rule) => Rule.required() }),
						// One level of sub-items (max depth = 1 per brief)
						defineField({
							name: 'children',
							title: 'Sub-items',
							type: 'array',
							of: [
								defineArrayMember({
									type: 'object',
									name: 'navSubItem',
									fields: [
										defineField({ name: 'label', title: 'Label', type: 'string', validation: (Rule) => Rule.required() }),
										defineField({ name: 'href', title: 'URL', type: 'string', validation: (Rule) => Rule.required() })
									],
									preview: { select: { title: 'label', subtitle: 'href' } }
								})
							]
						})
					],
					preview: {
						select: { title: 'label', subtitle: 'href' }
					}
				})
			]
		})
	],
	preview: {
		select: { title: 'title' }
	}
});

export default navigationType;
