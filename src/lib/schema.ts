import {
  SITE_URL,
  SITE_NAME,
  SITE_EMAIL,
  DEFAULT_OG_IMAGE,
  SOCIAL_URLS,
  type ServiceDefinition,
  type CaseStudyDefinition,
} from '../data/site';

export type JsonLdObject = Record<string, unknown>;

export function buildOrganizationSchema(): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo-lapainit.png`,
    email: SITE_EMAIL,
    sameAs: [SOCIAL_URLS.instagram, SOCIAL_URLS.linkedin, SOCIAL_URLS.behance],
  };
}

export function buildProfessionalServiceSchema(description: string): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: SITE_NAME,
    url: SITE_URL,
    image: DEFAULT_OG_IMAGE,
    email: SITE_EMAIL,
    description,
    areaServed: 'Worldwide',
    priceRange: '$$',
    sameAs: [SOCIAL_URLS.instagram, SOCIAL_URLS.linkedin, SOCIAL_URLS.behance],
  };
}

export function buildWebSiteSchema(): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: ['en', 'fr', 'ar'],
  };
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; path: string }>
): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === '/' ? '' : item.path}`,
    })),
  };
}

export function buildServiceSchema(
  service: ServiceDefinition,
  title: string,
  description: string
): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: title,
    description,
    serviceType: title,
    provider: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
    areaServed: 'Worldwide',
    url: `${SITE_URL}/services/${service.slug}`,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'USD',
      price: service.priceFrom.replace(/[^0-9.]/g, ''),
      availability: 'https://schema.org/InStock',
      url: `${SITE_URL}/contact?service=${service.contactParam}`,
    },
  };
}

export function buildCaseStudySchema(
  study: CaseStudyDefinition,
  title: string,
  summary: string
): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description: summary,
    image: `${SITE_URL}${study.image}`,
    datePublished: `${study.year}-01-15`,
    dateModified: '2026-12-25',
    author: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/logo-lapainit.png`,
      },
    },
    mainEntityOfPage: `${SITE_URL}/work/${study.slug}`,
  };
}

export function buildFaqSchema(
  items: Array<{ q: string; a: string }>
): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}

export function buildCollectionPageSchema(
  name: string,
  description: string,
  path: string,
  items: Array<{ name: string; path: string }>
): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name,
    description,
    url: `${SITE_URL}${path}`,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: items.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: item.name,
        url: `${SITE_URL}${item.path}`,
      })),
    },
  };
}
