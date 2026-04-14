import { defineArrayMember, defineField, defineType } from 'sanity';

export const faqItemType = defineType({
	name: 'faqItem',
	title: 'FAQ Item',
	type: 'document',
	fields: [
		defineField({ name: 'question', title: 'Question', type: 'string', validation: (Rule) => Rule.required() }),
		defineField({
			name: 'answer',
			title: 'Answer',
			type: 'array',
			of: [defineArrayMember({ type: 'block' })],
			validation: (Rule) => Rule.required()
		}),
		defineField({
			name: 'category',
			title: 'Category',
			type: 'string',
			description: 'Used to group FAQs on the FAQ page.',
			options: {
				list: [
					{ title: 'General', value: 'General' },
					{ title: 'Maintenance', value: 'Maintenance' },
					{ title: 'Pricing', value: 'Pricing' },
					{ title: 'Emergency Service', value: 'Emergency Service' },
					{ title: 'Equipment', value: 'Equipment' }
				]
			}
		}),
		defineField({
			name: 'relatedService',
			title: 'Related Service',
			type: 'reference',
			to: [{ type: 'service' }]
		}),
		defineField({ name: 'sortOrder', title: 'Sort Order', type: 'number' })
	],
	orderings: [
		{ title: 'Sort Order', name: 'sortOrderAsc', by: [{ field: 'sortOrder', direction: 'asc' }] },
		{ title: 'Category', name: 'categoryAsc', by: [{ field: 'category', direction: 'asc' }] }
	],
	preview: {
		select: { title: 'question', subtitle: 'category' }
	}
});

export default faqItemType;
