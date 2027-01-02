// Runs after `vite build`: writes one full HTML page per route and language, the sitemap, the 404 page
// and the trailing-slash redirects.
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { createServer } from 'vite';

const ARABIC_FONT = 'family=El+Messiri:wght@400..700&';

/**
 * Fetches a page when the visitor points at its link. Only our own pages: no files, API or query strings.
 * "prefetch", not "prerender": the app handles most clicks itself, so a hidden full page would be wasted.
 */
const SPECULATION_RULES = `<script type="speculationrules">${JSON.stringify({
  prefetch: [{
    where: { and: [
      { href_matches: '/*' },
      { not: { href_matches: ['/api/*', '/*.*', '/*\\?(.+)'] } },
      { not: { selector_matches: '[href^="#"], [target="_blank"]' } },
    ] },
    eagerness: 'moderate',
  }],
})}</script>`;

/** The page component of a route, and the locale keys that hold its text. */
function sourceOf(path) {
  const slug = path.match(/^\/services\/(.+)/)?.[1];
  if (slug) return { page: 'ServiceDetail', keys: `svc\\.${slug}\\.` };
  return {
    '/': { page: 'Home', keys: '(home|homeFaq|seo\\.home)\\.', more: ['src/components/MangaCover.tsx', 'src/components/MangaPages.tsx'] },
    '/services': { page: 'Services', keys: '(services|seo\\.services|svc\\.[a-z-]+\\.(title|desc|f[0-9]))\\b' },
    '/pricing': { page: 'Pricing', keys: '(pricing|plan|faq|seo\\.pricing)\\.' },
    '/contact': { page: 'Contact', keys: '(contact|seo\\.contact)\\.' },
    '/agence-web-france': { page: 'Market', keys: '(market|seo)\\.france\\.' },
    '/guides/prix-site-web-artisan': { page: 'PriceGuide', keys: '(guide|seo\\.guide)\\.' },
    '/agence-digitale-tunisie': { page: 'Market', keys: '(market|seo)\\.tunisie\\.' },
  }[path];
}

const git = (...args) => {
  try { return execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch { return ''; }
};
const today = new Date().toISOString().slice(0, 10);
// A shallow clone has no real dates per file, so every page then gets the date of the last commit.
const fullHistory = git('rev-parse', '--is-shallow-repository') === 'false';

/** Day of the last commit that changed this page's component, its text in this language, or the prices. */
function lastmod(lang, { page, keys, more = [] }) {
  const dates = fullHistory
    ? [
        git('log', '-1', '--format=%cs', '--', `src/pages/${page}.tsx`, 'src/data/prices.ts', ...more),
        git('log', '-1', '--format=%cs', '--extended-regexp', `-G"${keys}`, '--', `src/locales/${lang}.ts`),
      ]
    : [git('log', '-1', '--format=%cs')];
  const latest = dates.sort().at(-1);
  return latest && (latest > today ? today : latest);
}

const vite = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', optimizeDeps: { noDiscovery: true } });
try {
  const { render, LANGS, localePath, SITE_URL, STATIC_ROUTES } = await vite.ssrLoadModule('/src/prerender.tsx');
  const template = readFileSync('dist/index.html', 'utf8');
  if (!template.includes(ARABIC_FONT)) throw new Error('index.html no longer loads El Messiri as expected');
  const manifest = JSON.parse(readFileSync('dist/.vite/manifest.json', 'utf8'));

  /** Script tags for the page's and language's own code, so the browser does not discover it late. */
  const preloads = (...sources) => {
    const files = new Set();
    const add = (key) => {
      if (manifest[key].isEntry || files.has(manifest[key].file)) return;
      files.add(manifest[key].file);
      manifest[key].imports?.forEach(add);
    };
    sources.forEach(add);
    return [...files].map((file) => `<link rel="modulepreload" crossorigin href="/${file}">`).join('');
  };

  const write = (file, content) => {
    mkdirSync(dirname(join('dist', file)), { recursive: true });
    writeFileSync(join('dist', file), content);
  };

  const urls = [];
  const slashRedirects = [];
  for (const path of STATIC_ROUTES) {
    const source = sourceOf(path);
    if (!source) throw new Error(`Add ${path} to sourceOf()`);
    const alternates = [...LANGS.map((l) => [l, l]), ['x-default', 'fr']]
      .map(([tag, l]) => `<xhtml:link rel="alternate" hreflang="${tag}" href="${SITE_URL}${localePath(l, path)}"/>`)
      .join('');
    for (const lang of LANGS) {
      const { head, body, dir } = await render(lang, path);
      const scripts = preloads(`src/pages/${source.page}.tsx`, `src/locales/${lang}.ts`) + SPECULATION_RULES;
      // Functions as replacements: the content may contain "$".
      const page = template
        .replace(/<html[^>]*>/, () => `<html lang="${lang}" dir="${dir}">`)
        .replace(ARABIC_FONT, () => (lang === 'ar' ? ARABIC_FONT : ''))
        .replace('</head>', () => `${head}${scripts}</head>`)
        .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
      const url = localePath(lang, path);
      write(join(url, 'index.html'), page);
      if (url !== '/') slashRedirects.push(`${url}/ ${url} 301`);
      const date = lastmod(lang, source);
      urls.push(`<url><loc>${SITE_URL}${url}</loc>${date ? `<lastmod>${date}</lastmod>` : ''}${alternates}</url>`);
    }
  }

  write('404.html', template.replace('</head>', '<meta name="robots" content="noindex"></head>'));
  write(
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`
  );
  // Cloudflare's own trailing-slash redirect is a temporary 307. Exact rules must come before the * ones.
  write('_redirects', `# Added by scripts/generate-seo-assets.mjs\n${slashRedirects.join('\n')}\n\n${readFileSync('public/_redirects', 'utf8')}`);
  rmSync('dist/.vite', { recursive: true });
  console.log(`Wrote ${urls.length} pages, sitemap.xml, 404.html and ${slashRedirects.length} redirects`);
} finally {
  await vite.close();
}
