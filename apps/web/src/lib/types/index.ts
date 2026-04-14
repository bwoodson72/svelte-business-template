/**
 * Frontend TypeScript interfaces.
 *
 * These types reflect the shapes returned by the GROQ queries in
 * src/lib/sanity/queries.ts — NOT the raw Sanity document format.
 *
 * Convention:
 *   - Optional fields (?) are nullable in Sanity or not always projected.
 *   - Image fields reflect the { alt?, url, hotspot?, crop? } projection.
 *   - Portable Text body fields are typed as unknown[] (render via pt-svelte in Phase 3).
 */

// ── Primitive / Shared ────────────────────────────────────────────────

/** A Sanity image as returned by the standard `img` GROQ projection. */
export interface SanityImage {
	alt?: string;
	url: string;
	hotspot?: {
		x: number;
		y: number;
		width: number;
		height: number;
	};
	crop?: {
		top: number;
		bottom: number;
		left: number;
		right: number;
	};
}

/** Raw Sanity image source object (for use with @sanity/image-url). */
export interface SanityImageSource {
	_type?: 'image';
	asset: {
		_type: 'reference';
		_ref: string;
	};
	hotspot?: { x: number; y: number; width: number; height: number };
	crop?: { top: number; bottom: number; left: number; right: number };
}

/** Portable Text blocks — typed as unknown[] until pt-svelte is wired in Phase 3. */
export type PortableTextBody = unknown[];

export interface SeoMeta {
	seoTitle?: string;
	metaDescription?: string;
	canonicalUrl?: string;
	ogTitle?: string;
	ogDescription?: string;
	ogImage?: string;
	noIndex?: boolean;
}

// ── Site Settings ─────────────────────────────────────────────────────

export interface BusinessAddress {
	street?: string;
	city?: string;
	state?: string;
	zip?: string;
	country?: string;
}

export interface BusinessHour {
	_key: string;
	day: string;
	openTime?: string;
	closeTime?: string;
	closed?: boolean;
}

export interface SocialProfile {
	_key: string;
	platform: string;
	url: string;
	label?: string;
}

export interface SiteSettings {
	businessName: string;
	tagline?: string;
	primaryPhone?: string;
	email?: string;
	address?: BusinessAddress;
	businessHours?: BusinessHour[];
	serviceRadiusSummary?: string;
	logo?: SanityImage;
	faviconUrl?: string;
	defaultOgImageUrl?: string;
	socialProfiles?: SocialProfile[];
	defaultSeoTitle?: string;
	defaultMetaDescription?: string;
	canonicalDomain?: string;
	primaryCtaLabel?: string;
	primaryCtaHref?: string;
	secondaryCtaLabel?: string;
	secondaryCtaHref?: string;
	googleAnalyticsId?: string;
	googleTagManagerId?: string;
	metaPixelId?: string;
	vercelAnalyticsEnabled?: boolean;
}

// ── Navigation ────────────────────────────────────────────────────────

export interface NavItem {
	_key: string;
	label: string;
	href: string;
	children?: NavSubItem[];
}

export interface NavSubItem {
	_key: string;
	label: string;
	href: string;
}

export interface Navigation {
	title?: string;
	items?: NavItem[];
}

// ── Footer Settings ───────────────────────────────────────────────────

export interface FooterLink {
	_key: string;
	label: string;
	href: string;
}

export interface FooterColumn {
	_key: string;
	heading: string;
	links: FooterLink[];
}

export interface FooterSettings {
	columns?: FooterColumn[];
	copyrightText?: string;
	bottomLinks?: FooterLink[];
}

// ── Services ──────────────────────────────────────────────────────────

/** Minimal service card shape (used in reference projections). */
export interface ServiceCard {
	_id: string;
	title: string;
	slug: string;
	shortDescription?: string;
}

export interface ServiceBenefit {
	_key: string;
	headline: string;
	body?: string;
}

export interface ProcessStep {
	_key: string;
	stepNumber?: number;
	headline: string;
	body?: string;
}

export interface Service extends ServiceCard {
	heroImage?: SanityImage;
	overviewHeadline?: string;
	overviewBody?: PortableTextBody;
	benefits?: ServiceBenefit[];
	processHeadline?: string;
	processSteps?: ProcessStep[];
	relatedFaqs?: FaqItem[];
	relatedTestimonials?: Testimonial[];
	relatedServices?: ServiceCard[];
	publishedAt?: string;
	featured?: boolean;
	sortOrder?: number;
	seo?: SeoMeta;
}

// ── Service Areas ─────────────────────────────────────────────────────

export interface LocalTrustSignal {
	_key: string;
	label: string;
	body?: string;
}

export interface ServiceArea {
	_id: string;
	title: string;
	slug: string;
	state?: string;
	localHeadline?: string;
	localIntroBody?: PortableTextBody;
	relatedServices?: ServiceCard[];
	localTrustSignals?: LocalTrustSignal[];
	relatedFaqs?: FaqItem[];
	ctaHeadline?: string;
	seo?: SeoMeta;
}

// ── Blog ──────────────────────────────────────────────────────────────

export interface PostCategory {
	_id: string;
	title: string;
	slug: string;
	description?: string;
}

export interface Post {
	_id: string;
	title: string;
	slug: string;
	excerpt?: string;
	featuredImage?: SanityImage;
	body?: PortableTextBody;
	publishedAt: string;
	featured?: boolean;
	categories?: PostCategory[];
	author?: TeamMemberCard;
	seo?: SeoMeta;
}

// ── FAQ ───────────────────────────────────────────────────────────────

export interface FaqItem {
	_id: string;
	question: string;
	answer: PortableTextBody;
	category?: string;
	sortOrder?: number;
}

// ── Testimonials ──────────────────────────────────────────────────────

export interface Testimonial {
	_id: string;
	authorName: string;
	authorTitle?: string;
	authorPhoto?: SanityImage;
	body: string;
	rating?: number;
	source?: string;
	relatedService?: ServiceCard;
	featured?: boolean;
}

// ── Team ──────────────────────────────────────────────────────────────

/** Minimal team member card (used in reference projections). */
export interface TeamMemberCard {
	_id: string;
	name: string;
	role?: string;
	photo?: SanityImage;
}

export interface TeamMember extends TeamMemberCard {
	bio?: PortableTextBody;
	sortOrder?: number;
}

// ── Page Documents ────────────────────────────────────────────────────

export interface HeroSection {
	headline?: string;
	subheadline?: string;
	image?: SanityImage;
	primaryCtaLabel?: string;
	primaryCtaHref?: string;
	secondaryCtaLabel?: string;
	secondaryCtaHref?: string;
}

export interface TrustSignal {
	_key: string;
	icon?: string;
	label: string;
	value?: string;
}

export interface ValueProp {
	_key: string;
	icon?: string;
	headline: string;
	body?: string;
}

export interface HomePage {
	hero?: HeroSection;
	trustSignals?: TrustSignal[];
	featuredServices?: ServiceCard[];
	valuePropHeadline?: string;
	valueProps?: ValueProp[];
	processHeadline?: string;
	processSteps?: ProcessStep[];
	testimonialsHeadline?: string;
	featuredTestimonials?: Testimonial[];
	serviceAreaPreviewHeadline?: string;
	faqPreviewHeadline?: string;
	faqPreviewItems?: FaqItem[];
	finalCtaHeadline?: string;
	finalCtaBody?: string;
	seo?: SeoMeta;
}

export interface AboutPage {
	headline?: string;
	subheadline?: string;
	heroImage?: SanityImage;
	storyHeadline?: string;
	storyBody?: PortableTextBody;
	team?: TeamMember[];
	credentialsHeadline?: string;
	credentials?: Array<{ _key: string; label: string; body?: string }>;
	philosophyHeadline?: string;
	philosophyBody?: PortableTextBody;
	ctaHeadline?: string;
	seo?: SeoMeta;
}

export interface ServicesIndexPage {
	headline?: string;
	subheadline?: string;
	introBody?: string;
	seo?: SeoMeta;
}

export interface ContactPage {
	headline?: string;
	subheadline?: string;
	formHeadline?: string;
	availabilityNote?: string;
	showMap?: boolean;
	mapEmbedUrl?: string;
	seo?: SeoMeta;
}

export interface FaqPage {
	headline?: string;
	subheadline?: string;
	ctaHeadline?: string;
	seo?: SeoMeta;
}

export interface BlogIndexPage {
	headline?: string;
	subheadline?: string;
	seo?: SeoMeta;
}
