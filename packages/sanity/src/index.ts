/**
 * @template/sanity
 *
 * Exports all Sanity schema type definitions.
 * Consumed by:
 *   - apps/web/sanity.config.ts  (Studio configuration)
 *   - apps/web/src/lib/sanity/   (type inference, future Sanity typegen)
 */

// ── Shared Objects ─────────────────────────────────────────────────────
export { seoFieldsType } from './schemas/shared/seoFields.js';

// ── Singleton Page Documents ───────────────────────────────────────────
export { siteSettingsType } from './schemas/siteSettings.js';
export { navigationType } from './schemas/navigation.js';
export { footerSettingsType } from './schemas/footerSettings.js';
export { homePageType } from './schemas/homePage.js';
export { aboutPageType } from './schemas/aboutPage.js';
export { servicesIndexPageType } from './schemas/servicesIndexPage.js';
export { contactPageType } from './schemas/contactPage.js';
export { faqPageType } from './schemas/faqPage.js';
export { blogIndexPageType } from './schemas/blogIndexPage.js';

// ── Repeatable Document Types ──────────────────────────────────────────
export { serviceType } from './schemas/service.js';
export { serviceAreaType } from './schemas/serviceArea.js';
export { postType } from './schemas/post.js';
export { postCategoryType } from './schemas/postCategory.js';
export { testimonialType } from './schemas/testimonial.js';
export { faqItemType } from './schemas/faqItem.js';
export { teamMemberType } from './schemas/teamMember.js';

// ── Aggregated schema types array (pass directly to defineConfig) ──────
import { seoFieldsType } from './schemas/shared/seoFields.js';
import { siteSettingsType } from './schemas/siteSettings.js';
import { navigationType } from './schemas/navigation.js';
import { footerSettingsType } from './schemas/footerSettings.js';
import { homePageType } from './schemas/homePage.js';
import { aboutPageType } from './schemas/aboutPage.js';
import { servicesIndexPageType } from './schemas/servicesIndexPage.js';
import { contactPageType } from './schemas/contactPage.js';
import { faqPageType } from './schemas/faqPage.js';
import { blogIndexPageType } from './schemas/blogIndexPage.js';
import { serviceType } from './schemas/service.js';
import { serviceAreaType } from './schemas/serviceArea.js';
import { postType } from './schemas/post.js';
import { postCategoryType } from './schemas/postCategory.js';
import { testimonialType } from './schemas/testimonial.js';
import { faqItemType } from './schemas/faqItem.js';
import { teamMemberType } from './schemas/teamMember.js';

export const schemaTypes = [
	// Shared objects first (referenced by document schemas)
	seoFieldsType,
	// Singletons
	siteSettingsType,
	navigationType,
	footerSettingsType,
	homePageType,
	aboutPageType,
	servicesIndexPageType,
	contactPageType,
	faqPageType,
	blogIndexPageType,
	// Repeatables
	serviceType,
	serviceAreaType,
	postType,
	postCategoryType,
	testimonialType,
	faqItemType,
	teamMemberType
];
