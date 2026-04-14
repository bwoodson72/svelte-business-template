import { defineArrayMember, defineField, defineType } from 'sanity';

export const footerSettingsType = defineType({
	name: 'footerSettings',
	title: 'Footer Settings',
	type: 'document',
	fields: [
		defineField({
			name: 'columns',
			title: 'Link Columns',
			type: 'array',
			description: 'Each column appears as a section in the footer grid.',
			of: [
				defineArrayMember({
					type: 'object',
					name: 'footerColumn',
					fields: [
						defineField({ name: 'heading', title: 'Column Heading', type: 'string', validation: (Rule) => Rule.required() }),
						defineField({
							name: 'links',
							title: 'Links',
							type: 'array',
							of: [
								defineArrayMember({
									type: 'object',
									fields: [
										defineField({ name: 'label', title: 'Label', type: 'string', validation: (Rule) => Rule.required() }),
										defineField({ name: 'href', title: 'URL', type: 'string', validation: (Rule) => Rule.required() })
									],
									preview: { select: { title: 'label', subtitle: 'href' } }
								})
							]
						})
					],
					preview: { select: { title: 'heading' } }
				})
			]
		}),
		defineField({
			name: 'copyrightText',
			title: 'Copyright Text',
			type: 'string',
			description: 'e.g. "Peak Comfort HVAC". The year is added automatically.'
		}),
		defineField({
			name: 'bottomLinks',
			title: 'Bottom Bar Links',
			type: 'array',
			description: 'Links rendered in the footer bottom bar (Privacy Policy, Terms, etc.)',
			of: [
				defineArrayMember({
					type: 'object',
					fields: [
						defineField({ name: 'label', title: 'Label', type: 'string' }),
						defineField({ name: 'href', title: 'URL', type: 'string' })
					],
					preview: { select: { title: 'label', subtitle: 'href' } }
				})
			]
		})
	],
	preview: {
		select: { title: 'copyrightText' },
		prepare: ({ title }: { title?: string }) => ({ title: title ?? 'Footer Settings' })
	}
});

export default footerSettingsType;
