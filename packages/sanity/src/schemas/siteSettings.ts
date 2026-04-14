import { defineArrayMember, defineField, defineType } from 'sanity';

export const siteSettingsType = defineType({
	name: 'siteSettings',
	title: 'Site Settings',
	type: 'document',
	fields: [
		// ── Business Identity ─────────────────────────────────────────
		defineField({
			name: 'businessName',
			title: 'Business Name',
			type: 'string',
			validation: (Rule) => Rule.required()
		}),
		defineField({ name: 'tagline', title: 'Tagline', type: 'string' }),
		defineField({ name: 'primaryPhone', title: 'Primary Phone', type: 'string' }),
		defineField({ name: 'email', title: 'Email Address', type: 'string' }),

		// ── Address ───────────────────────────────────────────────────
		defineField({
			name: 'address',
			title: 'Business Address',
			type: 'object',
			fields: [
				defineField({ name: 'street', title: 'Street', type: 'string' }),
				defineField({ name: 'city', title: 'City', type: 'string' }),
				defineField({ name: 'state', title: 'State / Province', type: 'string' }),
				defineField({ name: 'zip', title: 'ZIP / Postal Code', type: 'string' }),
				defineField({ name: 'country', title: 'Country', type: 'string', initialValue: 'US' })
			]
		}),

		// ── Business Hours ────────────────────────────────────────────
		defineField({
			name: 'businessHours',
			title: 'Business Hours',
			type: 'array',
			of: [
				defineArrayMember({
					type: 'object',
					fields: [
						defineField({ name: 'day', title: 'Day', type: 'string' }),
						defineField({ name: 'openTime', title: 'Opens', type: 'string', description: 'e.g. 8:00 AM' }),
						defineField({ name: 'closeTime', title: 'Closes', type: 'string', description: 'e.g. 6:00 PM' }),
						defineField({ name: 'closed', title: 'Closed All Day', type: 'boolean', initialValue: false })
					],
					preview: { select: { title: 'day', subtitle: 'openTime' } }
				})
			]
		}),
		defineField({
			name: 'serviceRadiusSummary',
			title: 'Service Radius Summary',
			type: 'string',
			description: 'e.g. "Serving the entire DFW Metroplex within 50 miles of Fort Worth"'
		}),

		// ── Brand Assets ──────────────────────────────────────────────
		defineField({
			name: 'logo',
			title: 'Logo',
			type: 'image',
			options: { hotspot: true },
			fields: [defineField({ name: 'alt', title: 'Alt Text', type: 'string' })]
		}),
		defineField({
			name: 'favicon',
			title: 'Favicon',
			type: 'image',
			description: 'ICO or PNG, 32×32 px minimum'
		}),
		defineField({
			name: 'defaultOgImage',
			title: 'Default OG Image',
			type: 'image',
			options: { hotspot: true },
			description: 'Fallback Open Graph image, 1200×630 px',
			fields: [defineField({ name: 'alt', title: 'Alt Text', type: 'string' })]
		}),

		// ── Social Profiles ───────────────────────────────────────────
		defineField({
			name: 'socialProfiles',
			title: 'Social Profiles',
			type: 'array',
			of: [
				defineArrayMember({
					type: 'object',
					fields: [
						defineField({
							name: 'platform',
							title: 'Platform',
							type: 'string',
							options: {
								list: [
									{ title: 'Facebook', value: 'facebook' },
									{ title: 'Instagram', value: 'instagram' },
									{ title: 'Twitter / X', value: 'twitter' },
									{ title: 'LinkedIn', value: 'linkedin' },
									{ title: 'YouTube', value: 'youtube' },
									{ title: 'Google Business', value: 'google' },
									{ title: 'Yelp', value: 'yelp' },
									{ title: 'TikTok', value: 'tiktok' }
								]
							}
						}),
						defineField({ name: 'url', title: 'Profile URL', type: 'url' }),
						defineField({ name: 'label', title: 'Link Label', type: 'string', description: 'Accessible label, e.g. "Follow us on Facebook"' })
					],
					preview: { select: { title: 'platform', subtitle: 'url' } }
				})
			]
		}),

		// ── Default SEO ───────────────────────────────────────────────
		defineField({ name: 'defaultSeoTitle', title: 'Default SEO Title', type: 'string' }),
		defineField({ name: 'defaultMetaDescription', title: 'Default Meta Description', type: 'text', rows: 3 }),
		defineField({ name: 'canonicalDomain', title: 'Canonical Domain', type: 'url', description: 'e.g. https://yourbusiness.com (no trailing slash)' }),

		// ── Global CTAs ───────────────────────────────────────────────
		defineField({ name: 'primaryCtaLabel', title: 'Primary CTA Label', type: 'string', initialValue: 'Get a Free Quote' }),
		defineField({ name: 'primaryCtaHref', title: 'Primary CTA URL', type: 'string', initialValue: '/contact' }),
		defineField({ name: 'secondaryCtaLabel', title: 'Secondary CTA Label', type: 'string' }),
		defineField({ name: 'secondaryCtaHref', title: 'Secondary CTA URL', type: 'string' }),

		// ── Analytics & Tracking ──────────────────────────────────────
		defineField({ name: 'googleAnalyticsId', title: 'Google Analytics ID', type: 'string', description: 'e.g. G-XXXXXXXXXX' }),
		defineField({ name: 'googleTagManagerId', title: 'Google Tag Manager ID', type: 'string', description: 'e.g. GTM-XXXXXXX' }),
		defineField({ name: 'metaPixelId', title: 'Meta Pixel ID', type: 'string' }),
		defineField({ name: 'vercelAnalyticsEnabled', title: 'Enable Vercel Analytics', type: 'boolean', initialValue: false })
	],
	preview: {
		select: { title: 'businessName', subtitle: 'tagline' }
	}
});

export default siteSettingsType;
