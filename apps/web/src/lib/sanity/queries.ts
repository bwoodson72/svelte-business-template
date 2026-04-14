/**
 * GROQ Query Library
 *
 * All queries project only the fields required by the frontend.
 * No wildcard (*) projections — explicit fields only.
 *
 * Naming convention:
 *   get<Type>       → fetches a single document or the first match
 *   getAll<Type>s   → fetches a list (for index pages / prerender)
 *   getAll<Type>Slugs → fetches slug strings only (for SvelteKit generateEntries)
 */

// ── Reusable Sub-Projections ──────────────────────────────────────────

/** Image projection: returns alt + resolved CDN URL + crop/hotspot for transforms. */
const img = `{ alt, "url": asset->url, hotspot, crop }`;

/** Minimal service card projection (for references + index lists). */
const serviceCard = `{
  _id,
  title,
  "slug": slug.current,
  shortDescription
}`;

/** SEO fields sub-projection. */
const seoProj = `{
  seoTitle,
  metaDescription,
  canonicalUrl,
  ogTitle,
  ogDescription,
  "ogImage": ogImage.asset->url,
  noIndex
}`;

// ── Site Configuration ────────────────────────────────────────────────

export const getSiteSettings = `
  *[_type == "siteSettings"][0] {
    businessName,
    tagline,
    primaryPhone,
    email,
    address {
      street,
      city,
      state,
      zip,
      country
    },
    businessHours[] {
      _key,
      day,
      openTime,
      closeTime,
      closed
    },
    serviceRadiusSummary,
    logo ${img},
    "faviconUrl": favicon.asset->url,
    "defaultOgImageUrl": defaultOgImage.asset->url,
    socialProfiles[] {
      _key,
      platform,
      url,
      label
    },
    defaultSeoTitle,
    defaultMetaDescription,
    canonicalDomain,
    primaryCtaLabel,
    primaryCtaHref,
    secondaryCtaLabel,
    secondaryCtaHref,
    googleAnalyticsId,
    googleTagManagerId,
    metaPixelId,
    vercelAnalyticsEnabled
  }
`;

export const getNavigation = `
  *[_type == "navigation" && _id == "mainNavigation"][0] {
    title,
    items[] {
      _key,
      label,
      href,
      children[] {
        _key,
        label,
        href
      }
    }
  }
`;

export const getFooterSettings = `
  *[_type == "footerSettings"][0] {
    columns[] {
      _key,
      heading,
      links[] {
        _key,
        label,
        href
      }
    },
    copyrightText,
    bottomLinks[] {
      _key,
      label,
      href
    }
  }
`;

// ── Page Documents ────────────────────────────────────────────────────

export const getHomePage = `
  *[_type == "homePage"][0] {
    hero {
      headline,
      subheadline,
      image ${img},
      primaryCtaLabel,
      primaryCtaHref,
      secondaryCtaLabel,
      secondaryCtaHref
    },
    trustSignals[] {
      _key,
      icon,
      label,
      value
    },
    featuredServices[]-> ${serviceCard},
    valuePropHeadline,
    valueProps[] {
      _key,
      icon,
      headline,
      body
    },
    processHeadline,
    processSteps[] {
      _key,
      stepNumber,
      headline,
      body
    },
    testimonialsHeadline,
    featuredTestimonials[]-> {
      _id,
      authorName,
      authorTitle,
      body,
      rating,
      source,
      authorPhoto ${img}
    },
    serviceAreaPreviewHeadline,
    faqPreviewHeadline,
    faqPreviewItems[]-> {
      _id,
      question,
      answer
    },
    finalCtaHeadline,
    finalCtaBody,
    seo ${seoProj}
  }
`;

export const getAboutPage = `
  *[_type == "aboutPage"][0] {
    headline,
    subheadline,
    heroImage ${img},
    storyHeadline,
    storyBody,
    team[]-> {
      _id,
      name,
      role,
      photo ${img},
      bio
    },
    credentialsHeadline,
    credentials[] {
      _key,
      label,
      body
    },
    philosophyHeadline,
    philosophyBody,
    ctaHeadline,
    seo ${seoProj}
  }
`;

export const getServicesIndexPage = `
  *[_type == "servicesIndexPage"][0] {
    headline,
    subheadline,
    introBody,
    seo ${seoProj}
  }
`;

export const getContactPage = `
  *[_type == "contactPage"][0] {
    headline,
    subheadline,
    formHeadline,
    availabilityNote,
    showMap,
    mapEmbedUrl,
    seo ${seoProj}
  }
`;

export const getFaqPage = `
  *[_type == "faqPage"][0] {
    headline,
    subheadline,
    ctaHeadline,
    seo ${seoProj}
  }
`;

export const getBlogIndexPage = `
  *[_type == "blogIndexPage"][0] {
    headline,
    subheadline,
    seo ${seoProj}
  }
`;

// ── Services ──────────────────────────────────────────────────────────

export const getAllServices = `
  *[_type == "service"] | order(sortOrder asc, title asc) {
    _id,
    title,
    "slug": slug.current,
    shortDescription,
    heroImage ${img},
    featured,
    sortOrder
  }
`;

export const getServiceBySlug = `
  *[_type == "service" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    shortDescription,
    heroImage ${img},
    overviewHeadline,
    overviewBody,
    benefits[] {
      _key,
      headline,
      body
    },
    processHeadline,
    processSteps[] {
      _key,
      stepNumber,
      headline,
      body
    },
    relatedFaqs[]-> {
      _id,
      question,
      answer,
      category
    },
    relatedTestimonials[]-> {
      _id,
      authorName,
      authorTitle,
      body,
      rating,
      source,
      authorPhoto ${img}
    },
    relatedServices[]-> ${serviceCard},
    publishedAt,
    featured,
    seo ${seoProj}
  }
`;

export const getAllServiceSlugs = `
  *[_type == "service" && defined(slug.current)] {
    "slug": slug.current
  }
`;

// ── Service Areas ─────────────────────────────────────────────────────

export const getAllServiceAreas = `
  *[_type == "serviceArea"] | order(title asc) {
    _id,
    title,
    "slug": slug.current,
    state
  }
`;

export const getServiceAreaBySlug = `
  *[_type == "serviceArea" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    state,
    localHeadline,
    localIntroBody,
    relatedServices[]-> ${serviceCard},
    localTrustSignals[] {
      _key,
      label,
      body
    },
    relatedFaqs[]-> {
      _id,
      question,
      answer,
      category
    },
    ctaHeadline,
    seo ${seoProj}
  }
`;

export const getAllServiceAreaSlugs = `
  *[_type == "serviceArea" && defined(slug.current)] {
    "slug": slug.current
  }
`;

// ── FAQ ───────────────────────────────────────────────────────────────

export const getAllFaqItems = `
  *[_type == "faqItem"] | order(category asc, sortOrder asc) {
    _id,
    question,
    answer,
    category,
    sortOrder
  }
`;

// ── Blog ──────────────────────────────────────────────────────────────

export const getAllPosts = `
  *[_type == "post"] | order(publishedAt desc) {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    featuredImage ${img},
    publishedAt,
    featured,
    categories[]-> {
      _id,
      title,
      "slug": slug.current
    }
  }
`;

export const getPostBySlug = `
  *[_type == "post" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    featuredImage ${img},
    body,
    publishedAt,
    categories[]-> {
      _id,
      title,
      "slug": slug.current
    },
    author-> {
      _id,
      name,
      role,
      photo ${img}
    },
    seo ${seoProj}
  }
`;

export const getAllPostSlugs = `
  *[_type == "post" && defined(slug.current)] {
    "slug": slug.current
  }
`;

// ── Testimonials ──────────────────────────────────────────────────────

export const getAllTestimonials = `
  *[_type == "testimonial"] | order(rating desc) {
    _id,
    authorName,
    authorTitle,
    body,
    rating,
    source,
    authorPhoto ${img},
    relatedService-> ${serviceCard}
  }
`;

export const getFeaturedTestimonials = `
  *[_type == "testimonial" && featured == true] | order(rating desc) {
    _id,
    authorName,
    authorTitle,
    body,
    rating,
    source,
    authorPhoto ${img}
  }
`;

// ── Team ──────────────────────────────────────────────────────────────

export const getAllTeamMembers = `
  *[_type == "teamMember"] | order(sortOrder asc, name asc) {
    _id,
    name,
    role,
    photo ${img},
    bio
  }
`;
