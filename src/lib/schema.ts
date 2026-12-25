import i18n, { localePath } from '../i18n';
import { SITE_URL, SITE_NAME, SITE_EMAIL, SOCIAL_URLS, WHATSAPP_NUMBER } from '../data/site';
import { MONTHLY, PRICES, type PriceId } from '../data/prices';

export type JsonLdObject = Record<string, unknown>;

const ORG_ID = `${SITE_URL}/#organization`;
const AREA_SERVED = ['France', 'Tunisia'].map((name) => ({ '@type': 'Country', name }));
const absolute = (path: string) => SITE_URL + localePath(i18n.language, path);

export function buildOrganizationSchema(): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo-lapainit.png`,
    description: i18n.t('home.desc'),
    email: SITE_EMAIL,
    areaServed: AREA_SERVED,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: SITE_EMAIL,
      ...(WHATSAPP_NUMBER && { telephone: `+${WHATSAPP_NUMBER}` }),
      availableLanguage: ['fr', 'ar', 'en'],
    },
    sameAs: Object.values(SOCIAL_URLS),
  };
}

export function buildWebSiteSchema(): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: absolute('/'),
    inLanguage: i18n.language,
    publisher: { '@id': ORG_ID },
  };
}

export function buildBreadcrumbSchema(items: Array<{ name: string; path: string }>): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  };
}

export function buildServiceSchema(id: PriceId, name: string, description: string, path: string): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    serviceType: name,
    url: absolute(path),
    provider: { '@type': 'Organization', '@id': ORG_ID, name: SITE_NAME, url: SITE_URL },
    areaServed: AREA_SERVED,
    offers: PRICES[id].map((minPrice, i) => ({
      '@type': 'Offer',
      url: absolute('/pricing'),
      priceSpecification: {
        '@type': MONTHLY.includes(id) ? 'UnitPriceSpecification' : 'PriceSpecification',
        minPrice,
        priceCurrency: ['EUR', 'TND'][i],
        ...(MONTHLY.includes(id) && { unitCode: 'MON' }),
      },
    })),
  };
}

export function buildFaqSchema(items: Array<{ q: string; a: string }>): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: i18n.language,
    mainEntity: items.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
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
    url: absolute(path),
    inLanguage: i18n.language,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: items.map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: item.name,
        url: absolute(item.path),
      })),
    },
  };
}
