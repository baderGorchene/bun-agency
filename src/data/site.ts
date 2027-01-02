import type { PriceId } from './prices';

export const SITE_URL = 'https://www.aapit.com';
export const SITE_NAME = 'Aapit';
export const SITE_EMAIL = 'hello@aapit.com';

/** International format, digits only, e.g. '21612345678'. WhatsApp stays hidden while this is empty. */
export const WHATSAPP_NUMBER: string = '21627152129';

export const SOCIAL_URLS = {
  instagram: 'https://www.instagram.com/aapit.agency/',
} as const;

export interface ServiceDefinition {
  slug: PriceId;
  icon: string;
  relatedServiceSlugs: string[];
}

export const SERVICES: ServiceDefinition[] = [
  { slug: 'websites', icon: 'web', relatedServiceSlugs: ['seo', 'video-creation', 'automation'] },
  { slug: 'video-creation', icon: 'movie', relatedServiceSlugs: ['marketing-strategy', 'websites', 'graphic-design'] },
  { slug: 'marketing-strategy', icon: 'campaign', relatedServiceSlugs: ['websites', 'video-creation', 'seo'] },
  { slug: 'automation', icon: 'bolt', relatedServiceSlugs: ['websites', 'marketing-strategy', 'ai-search-aeo'] },
  { slug: 'seo', icon: 'search', relatedServiceSlugs: ['ai-search-aeo', 'websites', 'marketing-strategy'] },
  { slug: 'ai-search-aeo', icon: 'auto_awesome', relatedServiceSlugs: ['seo', 'websites', 'automation'] },
  { slug: 'graphic-design', icon: 'palette', relatedServiceSlugs: ['printing', 'websites', 'video-creation'] },
  { slug: 'printing', icon: 'print', relatedServiceSlugs: ['graphic-design', 'websites', 'marketing-strategy'] },
];

export const PLANS = ['launch', 'growth', 'autopilot'] as const satisfies readonly PriceId[];

export const MARKETS = {
  france: { path: '/agence-web-france', currency: 'euros' },
  tunisie: { path: '/agence-digitale-tunisie', currency: 'dinars' },
} as const;

export type MarketId = keyof typeof MARKETS;

/** Change `updated` only after checking the sources again. */
export const PRICE_GUIDE = { path: '/guides/prix-site-web-artisan', updated: '2027-01-02' } as const;

/** Every indexable page, without its language prefix. Drives prerendering and the sitemap. */
export const STATIC_ROUTES = [
  '/',
  '/services',
  ...SERVICES.map((s) => `/services/${s.slug}`),
  '/pricing',
  '/contact',
  MARKETS.france.path,
  MARKETS.tunisie.path,
  PRICE_GUIDE.path,
];
