import i18n, { LANGS, localePath } from '../i18n';
import { PLANS, SERVICES, SITE_URL, SITE_NAME, SITE_EMAIL, SOCIAL_URLS, WHATSAPP_NUMBER, type MarketId } from '../data/site';
import { MONTHLY, PRICES, type PriceId } from '../data/prices';

export type JsonLdObject = Record<string, unknown>;

const HOME_URL = `${SITE_URL}/`;
const ORG_ID = `${HOME_URL}#organization`;
/** Points to the full Organization on the homepage. */
const ORG = { '@type': 'Organization', '@id': ORG_ID, name: SITE_NAME, url: HOME_URL };
const country = (name: string) => ({ '@type': 'Country', name });
const AREA_SERVED = ['France', 'Tunisia'].map(country);
/** In the same order as the two prices in prices.ts. */
const MARKET_OFFERS = [
  { market: 'france', currency: 'EUR', region: 'FR', country: 'France' },
  { market: 'tunisie', currency: 'TND', region: 'TN', country: 'Tunisia' },
] as const;
const absolute = (path: string) => SITE_URL + localePath(i18n.language, path);

export function buildOrganizationSchema(): JsonLdObject {
  const logo = `${SITE_URL}/logo-aapit.png`;
  const phone = WHATSAPP_NUMBER && { telephone: `+${WHATSAPP_NUMBER}` };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        ...ORG,
        logo: { '@type': 'ImageObject', '@id': `${HOME_URL}#logo`, url: logo, contentUrl: logo, width: 512, height: 512, caption: SITE_NAME },
        image: { '@type': 'ImageObject', url: `${SITE_URL}/share-${i18n.language}.jpg`, width: 1200, height: 630 },
        description: i18n.t('seo.org.desc'),
        email: SITE_EMAIL,
        ...phone,
        knowsLanguage: ['fr', 'ar', 'en'],
        areaServed: AREA_SERVED,
        contactPoint: [{
          '@type': 'ContactPoint',
          contactType: 'sales',
          email: SITE_EMAIL,
          ...phone,
          url: absolute('/contact'),
          areaServed: ['FR', 'TN'],
          availableLanguage: ['fr', 'ar', 'en'],
        }],
        sameAs: Object.values(SOCIAL_URLS),
      },
      {
        '@type': 'WebSite',
        '@id': `${HOME_URL}#website`,
        url: HOME_URL,
        name: SITE_NAME,
        inLanguage: LANGS,
        publisher: { '@id': ORG_ID },
      },
    ],
  };
}

export function buildContactPageSchema(name: string, description: string): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name,
    description,
    url: absolute('/contact'),
    inLanguage: i18n.language,
    mainEntity: ORG,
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

/** One service or pack with its starting price in each country, or only in the country of `market`. */
function serviceNode(id: PriceId, market?: MarketId): JsonLdObject {
  const { t, language } = i18n;
  const isPack = (PLANS as readonly string[]).includes(id);
  const url = absolute(isPack ? '/pricing' : `/services/${id}`);
  const name = isPack ? t('plan.name', { title: t(`plan.${id}.title`) }) : t(`svc.${id}.title`);
  const regions = new Intl.DisplayNames([language], { type: 'region' });
  return {
    '@type': 'Service',
    '@id': isPack ? `${url}#pack-${id}` : `${url}#service`,
    name,
    description: isPack ? [0, 1, 2, 3].map((i) => t(`plan.${id}.f${i}`)).join(', ') : t(`svc.${id}.desc`),
    serviceType: name,
    url,
    provider: ORG,
    areaServed: market ? country(MARKET_OFFERS.find((m) => m.market === market)!.country) : AREA_SERVED,
    offers: MARKET_OFFERS.flatMap((m, i) => (market && m.market !== market ? [] : {
      '@type': 'Offer',
      name: `${name} (${regions.of(m.region)} / ${m.currency})`,
      url: absolute('/pricing'),
      areaServed: country(m.country),
      priceSpecification: {
        '@type': MONTHLY.includes(id) ? 'UnitPriceSpecification' : 'PriceSpecification',
        minPrice: PRICES[id][i],
        priceCurrency: m.currency,
        ...(MONTHLY.includes(id) && { unitCode: 'MON' }),
      },
    })),
  };
}

export function buildServiceSchema(id: PriceId): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    ...serviceNode(id),
    description: i18n.t(`svc.${id}.seoDesc`),
    // Service has no inLanguage of its own, so it goes on the page that describes it.
    mainEntityOfPage: { '@type': 'WebPage', '@id': absolute(`/services/${id}`), inLanguage: i18n.language },
  };
}

/** Every service and pack, or only the services priced for one country. */
export function buildOfferCatalogSchema(name: string, path: string, market?: MarketId): JsonLdObject {
  const ids: PriceId[] = [...SERVICES.map((s) => s.slug), ...(market ? [] : PLANS)];
  return {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    '@id': `${absolute(path)}#catalog`,
    name,
    url: absolute(path),
    itemListElement: ids.map((id) => serviceNode(id, market)),
  };
}

export function buildArticleSchema(headline: string, description: string, path: string, updated: string): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    description,
    image: `${SITE_URL}/share-${i18n.language}.jpg`,
    datePublished: '2027-01-02',
    dateModified: updated,
    inLanguage: i18n.language,
    mainEntityOfPage: absolute(path),
    author: ORG,
    publisher: ORG,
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
    publisher: ORG,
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
