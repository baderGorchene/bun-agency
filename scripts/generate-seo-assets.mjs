import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const PUBLIC_DIR = path.join(ROOT, 'public');
const SITE_URL = 'https://aapit.com';
const LASTMOD = '2026-12-25';

const ROUTES = [
  {
    path: '/',
    priority: '1.0',
    changefreq: 'weekly',
    title: 'Aapit | Creative & Digital Agency for Small Businesses',
    description:
      'Websites, graphic design, video creation, printing, SEO, and AI search (AEO) built for small businesses. Fast turnaround and transparent pricing.',
    h1: 'Design With Intent',
    summary:
      'Aapit helps small businesses stand out with custom websites, graphic design, short-form video creation, printing, local SEO, and AI search (AEO).',
    ogImage: `${SITE_URL}/work-novagoods.jpg`,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: 'Aapit',
      url: SITE_URL,
      email: 'hello@aapit.com',
      image: `${SITE_URL}/work-novagoods.jpg`,
      areaServed: 'Worldwide',
      description:
        'Full-service small business creative and digital agency offering websites, graphic design, video creation, printing, SEO, and AI search (AEO).',
    },
  },
  {
    path: '/services',
    priority: '0.9',
    changefreq: 'monthly',
    title: 'Creative & Digital Services for Small Business | Aapit',
    description:
      'Websites, graphic design, video creation, printing, local SEO, and AI search (AEO) built under one roof for small businesses.',
    h1: 'Six Disciplines, One Studio',
    summary:
      'Explore Aapit services: small business websites, graphic design, video creation, printing, SEO, and AI search (AEO).',
    ogImage: `${SITE_URL}/work-novagoods.jpg`,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Aapit Services',
      url: `${SITE_URL}/services`,
    },
  },
  {
    path: '/services/websites',
    priority: '0.9',
    changefreq: 'monthly',
    title: 'Small Business Website Design & Development | Aapit',
    description:
      'Fast, mobile-first websites and e-commerce stores built to convert small business visitors into customers. Custom design, hosting, and SEO setup.',
    h1: 'Websites',
    summary:
      'Aapit designs and builds fast, mobile-first small business websites and e-commerce stores starting at $2,400, typically launched in 3–4 weeks.',
    ogImage: `${SITE_URL}/work-novagoods.jpg`,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Websites',
      provider: { '@type': 'Organization', name: 'Aapit', url: SITE_URL },
      url: `${SITE_URL}/services/websites`,
      offers: { '@type': 'Offer', priceCurrency: 'USD', price: '2400' },
    },
  },
  {
    path: '/services/graphic-design',
    priority: '0.9',
    changefreq: 'monthly',
    title: 'Graphic Design & Brand Identity for Small Business | Aapit',
    description:
      'Distinctive logos, color systems, brand guidelines, social kits, and marketing collateral built for small businesses. Full source file ownership.',
    h1: 'Graphic Design',
    summary:
      'Aapit creates complete small business brand identities — logos, color systems, typography kits, and marketing collateral — starting at $1,200.',
    ogImage: `${SITE_URL}/work-atelier.jpg`,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Graphic Design',
      provider: { '@type': 'Organization', name: 'Aapit', url: SITE_URL },
      url: `${SITE_URL}/services/graphic-design`,
      offers: { '@type': 'Offer', priceCurrency: 'USD', price: '1200' },
    },
  },
  {
    path: '/services/video-creation',
    priority: '0.9',
    changefreq: 'monthly',
    title: 'Short-Form Video Creation, Reels & Promo Edits | Aapit',
    description:
      'Scroll-stopping Instagram Reels, TikToks, product demos, and motion title videos crafted to launch small business campaigns and convert paid social.',
    h1: 'Video Creation',
    summary:
      'Aapit produces short-form vertical Reels, TikToks, and promotional video edits starting at $1,500 with motion title graphics and ad-ready exports.',
    ogImage: `${SITE_URL}/work-opal.jpg`,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Video Creation',
      provider: { '@type': 'Organization', name: 'Aapit', url: SITE_URL },
      url: `${SITE_URL}/services/video-creation`,
      offers: { '@type': 'Offer', priceCurrency: 'USD', price: '1500' },
    },
  },
  {
    path: '/services/printing',
    priority: '0.9',
    changefreq: 'monthly',
    title: 'Print Design & Production for Small Businesses | Aapit',
    description:
      'Business cards, menus, packaging, labels, signage, and flyers prepared in press-ready CMYK. Direct print partner coordination or printer handoff.',
    h1: 'Printing',
    summary:
      'Aapit handles end-to-end print design and press-ready CMYK production for business cards, menus, packaging, signage, and flyers starting at $850.',
    ogImage: `${SITE_URL}/work-atelier.jpg`,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Printing',
      provider: { '@type': 'Organization', name: 'Aapit', url: SITE_URL },
      url: `${SITE_URL}/services/printing`,
      offers: { '@type': 'Offer', priceCurrency: 'USD', price: '850' },
    },
  },
  {
    path: '/services/seo',
    priority: '0.9',
    changefreq: 'monthly',
    title: 'Local & Technical SEO Services for Small Business | Aapit',
    description:
      'Rank higher on Google Search and Google Maps with technical audits, Core Web Vitals fixes, Google Business optimization, and transparent reporting.',
    h1: 'SEO',
    summary:
      'Aapit delivers local and technical SEO for small businesses starting at $950, covering keyword strategy, Core Web Vitals, and Google Business optimization.',
    ogImage: `${SITE_URL}/work-novagoods.jpg`,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'SEO',
      provider: { '@type': 'Organization', name: 'Aapit', url: SITE_URL },
      url: `${SITE_URL}/services/seo`,
      offers: { '@type': 'Offer', priceCurrency: 'USD', price: '950' },
    },
  },
  {
    path: '/services/ai-search-aeo',
    priority: '0.9',
    changefreq: 'monthly',
    title: 'AI Search Optimization (AEO) Services | Aapit',
    description:
      'Get recommended by ChatGPT, Perplexity, Gemini, and Google AI Overviews with structured schema markup, question-first FAQs, and entity authority.',
    h1: 'AI Search (AEO)',
    summary:
      'Aapit implements Answer Engine Optimization (AEO) starting at $1,100 so AI assistants recommend your small business directly.',
    ogImage: `${SITE_URL}/work-novagoods.jpg`,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'AI Search (AEO)',
      provider: { '@type': 'Organization', name: 'Aapit', url: SITE_URL },
      url: `${SITE_URL}/services/ai-search-aeo`,
      offers: { '@type': 'Offer', priceCurrency: 'USD', price: '1100' },
    },
  },
  {
    path: '/work',
    priority: '0.85',
    changefreq: 'monthly',
    title: 'Selected Work & Case Studies | Aapit',
    description:
      'Explore small business case studies from Aapit: print & brand kits, fast Shopify storefronts, AI search (AEO), and vertical launch videos.',
    h1: 'Selected Case Studies',
    summary:
      'Case studies demonstrating real small business results across print, web development, short-form video, SEO, and AI search.',
    ogImage: `${SITE_URL}/work-atelier.jpg`,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Aapit Case Studies',
      url: `${SITE_URL}/work`,
    },
  },
  {
    path: '/work/atelier-print-brand-kit',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'Atelier Print & Brand Kit Case Study | Aapit',
    description:
      'How Aapit helped Atelier Roastery lift walk-in orders by 42% with a high-contrast visual identity, printed menus, coffee sleeves, and signage.',
    h1: 'Atelier Print & Brand Kit',
    summary:
      'Complete café rebrand uniting a high-contrast visual identity with tactile print menus, coffee sleeves, and loyalty cards (+42% walk-in orders).',
    ogImage: `${SITE_URL}/work-atelier.jpg`,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: 'Atelier Print & Brand Kit',
      image: `${SITE_URL}/work-atelier.jpg`,
      datePublished: '2026-01-15',
      dateModified: LASTMOD,
      author: { '@type': 'Organization', name: 'Aapit', url: SITE_URL },
      mainEntityOfPage: `${SITE_URL}/work/atelier-print-brand-kit`,
    },
  },
  {
    path: '/work/novagoods-storefront',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'NovaGoods Storefront & AI Search Case Study | Aapit',
    description:
      'How Aapit tripled organic search inquiries for NovaGoods with a fast Shopify storefront, local SEO, and AI Search (AEO) structured schema.',
    h1: 'NovaGoods Storefront',
    summary:
      'Fast mobile-first e-commerce storefront engineered with structured schema and FAQ pages to rank on Google and AI answers (3x search inquiries).',
    ogImage: `${SITE_URL}/work-novagoods.jpg`,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: 'NovaGoods Storefront',
      image: `${SITE_URL}/work-novagoods.jpg`,
      datePublished: '2026-01-15',
      dateModified: LASTMOD,
      author: { '@type': 'Organization', name: 'Aapit', url: SITE_URL },
      mainEntityOfPage: `${SITE_URL}/work/novagoods-storefront`,
    },
  },
  {
    path: '/work/opal-launch-campaign',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'Opal Launch Video Campaign Case Study | Aapit',
    description:
      'How Aapit generated 180K+ organic views for Opal Studio using six high-contrast vertical launch Reels, motion title graphics, and ad-ready cuts.',
    h1: 'Opal Launch Campaign',
    summary:
      'High-energy short-form video suite and motion titles designed to launch Opal Studio across Instagram Reels, TikTok, and paid social (180K+ views).',
    ogImage: `${SITE_URL}/work-opal.jpg`,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: 'Opal Launch Campaign',
      image: `${SITE_URL}/work-opal.jpg`,
      datePublished: '2026-01-15',
      dateModified: LASTMOD,
      author: { '@type': 'Organization', name: 'Aapit', url: SITE_URL },
      mainEntityOfPage: `${SITE_URL}/work/opal-launch-campaign`,
    },
  },
  {
    path: '/pricing',
    priority: '0.9',
    changefreq: 'monthly',
    title: 'Pricing & Small Business Packages | Aapit',
    description:
      'Transparent pricing for websites, brand & print kits, video creation, SEO, and AI search (AEO). Packages start at $1,450 or build a custom quote.',
    h1: 'Clear Plans, Real Growth',
    summary:
      'Straightforward packages starting at $1,450 (Brand & Print Starter), $3,200 (Website & Video Launch), and $1,200/mo (SEO & AI Search).',
    ogImage: `${SITE_URL}/work-novagoods.jpg`,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How fast can you launch a website or brand kit?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Brand & Print Starter kits typically ship in 2 weeks. Custom small-business websites with launch video take 3–4 weeks from kickoff to go-live.',
          },
        },
        {
          '@type': 'Question',
          name: 'Do I own 100% of my website, source files, and print artwork?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Upon final milestone payment, you receive full ownership of all source design files, press-ready PDFs, video exports, and website code.',
          },
        },
      ],
    },
  },
  {
    path: '/contact',
    priority: '0.85',
    changefreq: 'monthly',
    title: 'Contact & Start a Project | Aapit',
    description:
      'Start your small business website, brand design, video, print, SEO, or AI search project with Aapit. Reply within 24 hours.',
    h1: 'Start Your Project',
    summary:
      'Contact Aapit at hello@aapit.com for websites, graphic design, video creation, printing, SEO, and AI search (AEO).',
    ogImage: `${SITE_URL}/work-novagoods.jpg`,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: 'Contact Aapit',
      url: `${SITE_URL}/contact`,
    },
  },
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function generateSitemap() {
  const urls = ROUTES.map(
    (r) => `  <url>
    <loc>${SITE_URL}${r.path === '/' ? '' : r.path}</loc>
    <lastmod>${LASTMOD}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
  ).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), xml, 'utf8');
  if (fs.existsSync(DIST_DIR)) {
    fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), xml, 'utf8');
  }
  console.log(`Generated sitemap.xml with ${ROUTES.length} routes.`);
}

function generateRouteHtmlShells() {
  const templatePath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(templatePath)) {
    console.log('dist/index.html not found — skipping route HTML prerender.');
    return;
  }
  const baseHtml = fs.readFileSync(templatePath, 'utf8');

  const navLinks = ROUTES.map(
    (r) => `<li><a href="${r.path}">${escapeHtml(r.h1)}</a></li>`
  ).join('\n          ');

  for (const route of ROUTES) {
    const canonical = `${SITE_URL}${route.path === '/' ? '' : route.path}`;
    const schemaScript = `<script type="application/ld+json" data-aapit-schema="true">${JSON.stringify(route.schema)}</script>`;

    let html = baseHtml;
    html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(route.title)}</title>`);
    html = html.replace(
      /<meta\s+name="description"[\s\S]*?\/>/,
      `<meta name="description" content="${escapeHtml(route.description)}" />`
    );
    html = html.replace(
      /<link rel="canonical" href=".*?" \/>/,
      `<link rel="canonical" href="${canonical}" />`
    );
    html = html.replace(
      /<meta property="og:title" content=".*?" \/>/,
      `<meta property="og:title" content="${escapeHtml(route.title)}" />`
    );
    html = html.replace(
      /<meta\s+property="og:description"[\s\S]*?\/>/,
      `<meta property="og:description" content="${escapeHtml(route.description)}" />`
    );
    html = html.replace(
      /<meta property="og:url" content=".*?" \/>/,
      `<meta property="og:url" content="${canonical}" />`
    );
    html = html.replace(
      /<meta property="og:image" content=".*?" \/>/,
      `<meta property="og:image" content="${route.ogImage}" />`
    );
    html = html.replace(
      /<meta name="twitter:title" content=".*?" \/>/,
      `<meta name="twitter:title" content="${escapeHtml(route.title)}" />`
    );
    html = html.replace(
      /<meta\s+name="twitter:description"[\s\S]*?\/>/,
      `<meta name="twitter:description" content="${escapeHtml(route.description)}" />`
    );
    html = html.replace(
      /<meta name="twitter:image" content=".*?" \/>/,
      `<meta name="twitter:image" content="${route.ogImage}" />`
    );
    html = html.replace('</head>', `    ${schemaScript}\n  </head>`);
    html = html.replace(
      '<div id="root"></div>',
      `<div id="root"></div>\n    <noscript>\n      <main>\n        <h1>${escapeHtml(route.h1)}</h1>\n        <p>${escapeHtml(route.summary)}</p>\n        <nav aria-label="Site links"><ul>\n          ${navLinks}\n        </ul></nav>\n      </main>\n    </noscript>`
    );

    if (route.path === '/') {
      fs.writeFileSync(templatePath, html, 'utf8');
    } else {
      const targetDir = path.join(DIST_DIR, route.path.replace(/^\//, ''));
      fs.mkdirSync(targetDir, { recursive: true });
      fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
    }
  }
  console.log(`Prerendered SEO HTML shells for ${ROUTES.length} routes in dist/.`);
}

generateSitemap();
generateRouteHtmlShells();
