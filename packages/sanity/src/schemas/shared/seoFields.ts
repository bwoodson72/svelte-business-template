import { defineArrayMember, defineField, defineType } from 'sanity';

/** Reusable SEO object embedded in every page document. */
export const seoFieldsType = defineType({
	name: 'seoFields',
	title: 'SEO & Sharing',
	type: 'object',
	fields: [
		defineField({
			name: 'seoTitle',
			title: 'SEO Title',
			type: 'string',
			description: 'Overrides the page title in search results. Aim for 50–60 characters.',
			validation: (Rule) => Rule.max(60).warning('Keep SEO title under 60 characters')
		}),
		defineField({
			name: 'metaDescription',
			title: 'Meta Description',
			type: 'text',
			rows: 3,
			description: 'Summary shown in search results. Aim for 150–160 characters.',
			validation: (Rule) => Rule.max(160).warning('Keep meta description under 160 characters')
		}),
		defineField({
			name: 'canonicalUrl',
			title: 'Canonical URL',
			type: 'url',
			description: 'Only set if this page should declare a different canonical URL.'
		}),
		defineField({
			name: 'ogTitle',
			title: 'Open Graph Title',
			type: 'string',
			description: 'Title shown when shared on social. Defaults to SEO title.'
		}),
		defineField({
			name: 'ogDescription',
			title: 'Open Graph Description',
			type: 'text',
			rows: 3,
			description: 'Description shown when shared on social. Defaults to meta description.'
		}),
		defineField({
			name: 'ogImage',
			title: 'Open Graph Image',
			type: 'image',
			description: 'Recommended size: 1200 × 630 px. Falls back to site default OG image.',
			options: { hotspot: true }
		}),
		defineField({
			name: 'noIndex',
			title: 'Hide from Search Engines',
			type: 'boolean',
			description: 'Set to true to add noindex meta tag.',
			initialValue: false
		})
	]
});

// Named export for use in schema array
export default seoFieldsType;
