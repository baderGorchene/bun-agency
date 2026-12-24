export const SITE_URL = 'https://aapit.com';
export const SITE_NAME = 'Aapit';
export const SITE_EMAIL = 'hello@aapit.com';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/work-novagoods.jpg`;
export const SITE_LASTMOD = '2026-12-25';

export const SOCIAL_URLS = {
  instagram: 'https://instagram.com/aapit',
  linkedin: 'https://linkedin.com/company/aapit',
  behance: 'https://behance.net/aapit',
} as const;

export interface ServiceDefinition {
  slug: string;
  contactParam: string;
  i18nIndex: number;
  icon: string;
  priceFrom: string;
  timeline: string;
  seoTitle: string;
  seoDescription: string;
  answerBlock: string;
  relatedServiceSlugs: string[];
  relatedWorkSlugs: string[];
}

export interface CaseStudyDefinition {
  slug: string;
  num: string;
  i18nKey: 'p1' | 'p2' | 'p3';
  serviceSlug: string;
  contactParam: string;
  image: string;
  imageAlt: string;
  width: number;
  height: number;
  year: string;
  seoTitle: string;
  seoDescription: string;
  relatedServiceSlugs: string[];
}

export const SERVICES: ServiceDefinition[] = [
  {
    slug: 'websites',
    contactParam: 'websites',
    i18nIndex: 0,
    icon: 'web',
    priceFrom: '$2,400',
    timeline: '3–4 Weeks',
    seoTitle: 'Small Business Website Design & Development | Aapit',
    seoDescription:
      'Fast, mobile-first websites and e-commerce stores built to convert small business visitors into customers. Custom design, hosting, and SEO setup.',
    answerBlock:
      'Aapit designs and builds fast, mobile-first small business websites and e-commerce stores starting at $2,400, typically launched in 3–4 weeks with full code ownership and foundational SEO included.',
    relatedServiceSlugs: ['seo', 'ai-search-aeo', 'graphic-design'],
    relatedWorkSlugs: ['novagoods-storefront', 'atelier-print-brand-kit'],
  },
  {
    slug: 'graphic-design',
    contactParam: 'graphic-design',
    i18nIndex: 1,
    icon: 'palette',
    priceFrom: '$1,200',
    timeline: '2 Weeks',
    seoTitle: 'Graphic Design & Brand Identity for Small Business | Aapit',
    seoDescription:
      'Distinctive logos, color systems, brand guidelines, social kits, and marketing collateral built for small businesses. Full source file ownership.',
    answerBlock:
      'Aapit creates complete small business brand identities — logos, color systems, typography kits, and marketing collateral — starting at $1,200 with a 2-week turnaround and 100% source file ownership.',
    relatedServiceSlugs: ['printing', 'websites', 'video-creation'],
    relatedWorkSlugs: ['atelier-print-brand-kit', 'opal-launch-campaign'],
  },
  {
    slug: 'video-creation',
    contactParam: 'video',
    i18nIndex: 2,
    icon: 'movie',
    priceFrom: '$1,500',
    timeline: '1–2 Weeks',
    seoTitle: 'Short-Form Video Creation, Reels & Promo Edits | Aapit',
    seoDescription:
      'Scroll-stopping Instagram Reels, TikToks, product demos, and motion title videos crafted to launch small business campaigns and convert paid social.',
    answerBlock:
      'Aapit produces short-form vertical Reels, TikToks, and promotional video edits starting at $1,500, delivered with motion title graphics and ad-ready aspect ratios for web and social.',
    relatedServiceSlugs: ['graphic-design', 'websites', 'seo'],
    relatedWorkSlugs: ['opal-launch-campaign', 'novagoods-storefront'],
  },
  {
    slug: 'printing',
    contactParam: 'printing',
    i18nIndex: 3,
    icon: 'print',
    priceFrom: '$850',
    timeline: '1–2 Weeks',
    seoTitle: 'Print Design & Production for Small Businesses | Aapit',
    seoDescription:
      'Business cards, menus, packaging, labels, signage, and flyers prepared in press-ready CMYK. Direct print partner coordination or printer handoff.',
    answerBlock:
      'Aapit handles end-to-end print design and press-ready CMYK production for business cards, menus, packaging, signage, and flyers starting at $850, with direct vendor coordination available.',
    relatedServiceSlugs: ['graphic-design', 'websites', 'video-creation'],
    relatedWorkSlugs: ['atelier-print-brand-kit'],
  },
  {
    slug: 'seo',
    contactParam: 'seo',
    i18nIndex: 4,
    icon: 'search',
    priceFrom: '$950',
    timeline: 'Monthly / Sprint',
    seoTitle: 'Local & Technical SEO Services for Small Business | Aapit',
    seoDescription:
      'Rank higher on Google Search and Google Maps with technical audits, Core Web Vitals fixes, Google Business optimization, and transparent reporting.',
    answerBlock:
      'Aapit delivers local and technical SEO for small businesses starting at $950, covering keyword strategy, Core Web Vitals, Google Business Profile optimization, and monthly rank tracking.',
    relatedServiceSlugs: ['ai-search-aeo', 'websites', 'video-creation'],
    relatedWorkSlugs: ['novagoods-storefront', 'atelier-print-brand-kit'],
  },
  {
    slug: 'ai-search-aeo',
    contactParam: 'aeo',
    i18nIndex: 5,
    icon: 'auto_awesome',
    priceFrom: '$1,100',
    timeline: 'Monthly / Sprint',
    seoTitle: 'AI Search Optimization (AEO) Services | Aapit',
    seoDescription:
      'Get recommended by ChatGPT, Perplexity, Gemini, and Google AI Overviews with structured schema markup, question-first FAQs, and entity authority.',
    answerBlock:
      'Aapit implements Answer Engine Optimization (AEO) starting at $1,100 so AI assistants like ChatGPT, Perplexity, Gemini, and Google AI Overviews cite and recommend your small business directly.',
    relatedServiceSlugs: ['seo', 'websites', 'graphic-design'],
    relatedWorkSlugs: ['novagoods-storefront'],
  },
];

export const CASE_STUDIES: CaseStudyDefinition[] = [
  {
    slug: 'atelier-print-brand-kit',
    num: '01/',
    i18nKey: 'p1',
    serviceSlug: 'printing',
    contactParam: 'printing',
    image: '/work-atelier.jpg',
    imageAlt:
      'Overhead flat-lay of Atelier Roastery matte black coffee bag, off-white printed menus, and branded paper cup with vermilion sticker seal on concrete',
    width: 1024,
    height: 768,
    year: '2026',
    seoTitle: 'Atelier Print & Brand Kit Case Study | Aapit',
    seoDescription:
      'How Aapit helped Atelier Roastery lift walk-in orders by 42% with a high-contrast visual identity, printed menus, coffee sleeves, and signage.',
    relatedServiceSlugs: ['graphic-design', 'printing', 'seo'],
  },
  {
    slug: 'novagoods-storefront',
    num: '02/',
    i18nKey: 'p2',
    serviceSlug: 'websites',
    contactParam: 'websites',
    image: '/work-novagoods.jpg',
    imageAlt:
      'NovaGoods responsive e-commerce product page displayed on a matte black laptop and smartphone with a floating #1 AI Pick search recommendation card',
    width: 1024,
    height: 768,
    year: '2026',
    seoTitle: 'NovaGoods Storefront & AI Search Case Study | Aapit',
    seoDescription:
      'How Aapit tripled organic search inquiries for NovaGoods with a fast Shopify storefront, local SEO, and AI Search (AEO) structured schema.',
    relatedServiceSlugs: ['websites', 'seo', 'ai-search-aeo'],
  },
  {
    slug: 'opal-launch-campaign',
    num: '03/',
    i18nKey: 'p3',
    serviceSlug: 'video-creation',
    contactParam: 'video',
    image: '/work-opal.jpg',
    imageAlt:
      'Opal Studio three-panel vertical Reels storyboard showing black-and-white fashion stills, bold OPAL LAUNCH typography, timecode 00:04:12, and vermilion play badge',
    width: 1024,
    height: 576,
    year: '2026',
    seoTitle: 'Opal Launch Video Campaign Case Study | Aapit',
    seoDescription:
      'How Aapit generated 180K+ organic views for Opal Studio using six high-contrast vertical launch Reels, motion title graphics, and ad-ready cuts.',
    relatedServiceSlugs: ['video-creation', 'graphic-design', 'websites'],
  },
];

export const FAQ_INDICES = [0, 1, 2, 3, 4] as const;

export const LEGACY_REDIRECTS: Array<{ from: string; to: string }> = [
  { from: '/portfolio', to: '/work' },
  { from: '/projects', to: '/work' },
  { from: '/case-studies', to: '/work' },
  { from: '/quote', to: '/pricing' },
  { from: '/book', to: '/contact' },
  { from: '/services/video', to: '/services/video-creation' },
  { from: '/services/aeo', to: '/services/ai-search-aeo' },
];

export const STATIC_ROUTES = [
  '/',
  '/services',
  ...SERVICES.map((s) => `/services/${s.slug}`),
  '/work',
  ...CASE_STUDIES.map((c) => `/work/${c.slug}`),
  '/pricing',
  '/contact',
];

export function getServiceBySlug(slug: string | undefined): ServiceDefinition | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getCaseStudyBySlug(slug: string | undefined): CaseStudyDefinition | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
