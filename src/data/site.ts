import type { PriceId } from './prices';

export const SITE_URL = 'https://www.aapit.com';
export const SITE_NAME = 'Aapit';
export const SITE_EMAIL = 'hello@aapit.com';
export const SITE_LASTMOD = '2026-12-25';

/** International format, digits only, e.g. '21612345678'. WhatsApp stays hidden while this is empty. */
export const WHATSAPP_NUMBER: string = '21627152129';

export const SOCIAL_URLS = {
  instagram: 'https://instagram.com/aapit',
  linkedin: 'https://linkedin.com/company/aapit',
  behance: 'https://behance.net/aapit',
} as const;

export interface ServiceDefinition {
  slug: PriceId;
  icon: string;
  relatedServiceSlugs: string[];
  relatedWorkSlugs: string[];
}

export interface CaseStudyDefinition {
  slug: string;
  num: string;
  i18nKey: 'p1' | 'p2' | 'p3';
  serviceSlug: PriceId;
  image: string;
  width: number;
  height: number;
  relatedServiceSlugs: string[];
}

export const SERVICES: ServiceDefinition[] = [
  { slug: 'websites', icon: 'web', relatedServiceSlugs: ['seo', 'video-creation', 'automation'], relatedWorkSlugs: ['novagoods-storefront', 'atelier-print-brand-kit'] },
  { slug: 'video-creation', icon: 'movie', relatedServiceSlugs: ['marketing-strategy', 'websites', 'graphic-design'], relatedWorkSlugs: ['opal-launch-campaign'] },
  { slug: 'marketing-strategy', icon: 'campaign', relatedServiceSlugs: ['websites', 'video-creation', 'seo'], relatedWorkSlugs: ['opal-launch-campaign', 'atelier-print-brand-kit'] },
  { slug: 'automation', icon: 'bolt', relatedServiceSlugs: ['websites', 'marketing-strategy', 'ai-search-aeo'], relatedWorkSlugs: ['novagoods-storefront'] },
  { slug: 'seo', icon: 'search', relatedServiceSlugs: ['ai-search-aeo', 'websites', 'marketing-strategy'], relatedWorkSlugs: ['novagoods-storefront'] },
  { slug: 'ai-search-aeo', icon: 'auto_awesome', relatedServiceSlugs: ['seo', 'websites', 'automation'], relatedWorkSlugs: ['novagoods-storefront'] },
  { slug: 'graphic-design', icon: 'palette', relatedServiceSlugs: ['printing', 'websites', 'video-creation'], relatedWorkSlugs: ['atelier-print-brand-kit', 'opal-launch-campaign'] },
  { slug: 'printing', icon: 'print', relatedServiceSlugs: ['graphic-design', 'websites', 'marketing-strategy'], relatedWorkSlugs: ['atelier-print-brand-kit'] },
];

export const PLANS = ['launch', 'growth', 'autopilot'] as const satisfies readonly PriceId[];

/** Concept projects for fictional brands. Never describe them as client results. */
export const CASE_STUDIES: CaseStudyDefinition[] = [
  { slug: 'atelier-print-brand-kit', num: '01/', i18nKey: 'p1', serviceSlug: 'graphic-design', image: '/work-atelier.jpg', width: 1024, height: 768, relatedServiceSlugs: ['graphic-design', 'printing', 'websites'] },
  { slug: 'novagoods-storefront', num: '02/', i18nKey: 'p2', serviceSlug: 'websites', image: '/work-novagoods.jpg', width: 1024, height: 768, relatedServiceSlugs: ['websites', 'seo', 'ai-search-aeo'] },
  { slug: 'opal-launch-campaign', num: '03/', i18nKey: 'p3', serviceSlug: 'video-creation', image: '/work-opal.jpg', width: 1024, height: 576, relatedServiceSlugs: ['video-creation', 'graphic-design', 'marketing-strategy'] },
];

export const MARKETS = {
  france: { path: '/agence-web-france', currency: 'euros' },
  tunisie: { path: '/agence-digitale-tunisie', currency: 'dinars' },
} as const;

export type MarketId = keyof typeof MARKETS;

/** Every indexable page, without its language prefix. Drives prerendering and the sitemap. */
export const STATIC_ROUTES = [
  '/',
  '/services',
  ...SERVICES.map((s) => `/services/${s.slug}`),
  '/work',
  ...CASE_STUDIES.map((c) => `/work/${c.slug}`),
  '/pricing',
  '/contact',
  MARKETS.france.path,
  MARKETS.tunisie.path,
];
