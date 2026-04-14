/**
 * $lib barrel export
 *
 * Re-exports all public components and types from src/lib.
 * Import from '$lib' in any route or component for clean, path-agnostic imports:
 *
 *   import { Button, Card, Hero, ServiceCard } from '$lib';
 *   import type { Service, SiteSettings } from '$lib';
 *
 * NOTE: Sanity clients are NOT re-exported here — import directly:
 *   import { client } from '$lib/sanity/client';           // server-only
 *   import { publicClient } from '$lib/sanity/publicClient'; // universal
 *   import { sanityImage } from '$lib/sanity/image';
 *   import { getServiceBySlug } from '$lib/sanity/queries';
 */

// ── Layout Components ──────────────────────────────────────────────────
export { default as Header } from './components/layout/Header.svelte';
export { default as Footer } from './components/layout/Footer.svelte';

// ── UI Components ──────────────────────────────────────────────────────
export { default as Badge } from './components/ui/Badge.svelte';
export { default as Button } from './components/ui/Button.svelte';
export { default as Card } from './components/ui/Card.svelte';
export { default as Container } from './components/ui/Container.svelte';
export { default as SectionWrapper } from './components/ui/SectionWrapper.svelte';

// ── Section Components ─────────────────────────────────────────────────
export { default as BlogCard } from './components/sections/BlogCard.svelte';
export { default as CtaBand } from './components/sections/CtaBand.svelte';
export { default as FaqAccordion } from './components/sections/FaqAccordion.svelte';
export { default as Hero } from './components/sections/Hero.svelte';
export { default as PortableText } from './components/sections/PortableText.svelte';
export { default as ProcessSteps } from './components/sections/ProcessSteps.svelte';
export { default as ReviewGrid } from './components/sections/ReviewGrid.svelte';
export { default as ServiceAreaGrid } from './components/sections/ServiceAreaGrid.svelte';
export { default as ServiceCard } from './components/sections/ServiceCard.svelte';
export { default as TeamMemberCard } from './components/sections/TeamMemberCard.svelte';
export { default as TestimonialCard } from './components/sections/TestimonialCard.svelte';
export { default as TrustBar } from './components/sections/TrustBar.svelte';

// ── Types ──────────────────────────────────────────────────────────────
export type {
	// Primitives
	SanityImage,
	SanityImageSource,
	PortableTextBody,
	SeoMeta,
	// Site
	BusinessAddress,
	BusinessHour,
	SocialProfile,
	SiteSettings,
	// Navigation
	NavItem,
	NavSubItem,
	Navigation,
	// Footer
	FooterLink,
	FooterColumn,
	FooterSettings,
	// Services
	ServiceCard as ServiceCardType,
	ServiceBenefit,
	ProcessStep,
	Service,
	// Service Areas
	LocalTrustSignal,
	ServiceArea,
	// Blog
	PostCategory,
	Post,
	// FAQ
	FaqItem,
	// Testimonials
	Testimonial,
	// Team
	TeamMemberCard as TeamMemberCardType,
	TeamMember,
	// Pages
	HeroSection,
	TrustSignal,
	ValueProp,
	HomePage,
	AboutPage,
	ServicesIndexPage,
	ContactPage,
	FaqPage,
	BlogIndexPage
} from './types/index.js';
