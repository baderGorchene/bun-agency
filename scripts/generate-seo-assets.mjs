// Runs after `vite build`: writes one full HTML page per route and language, the sitemap and the 404 page.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { createServer } from 'vite';

const vite = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', optimizeDeps: { noDiscovery: true } });
try {
  const { render, LANGS, localePath, SITE_URL, SITE_LASTMOD, STATIC_ROUTES } =
    await vite.ssrLoadModule('/src/prerender.tsx');
  const template = readFileSync('dist/index.html', 'utf8');

  const write = (file, content) => {
    mkdirSync(dirname(join('dist', file)), { recursive: true });
    writeFileSync(join('dist', file), content);
  };

  const urls = [];
  for (const path of STATIC_ROUTES) {
    const alternates = [...LANGS.map((l) => [l, l]), ['x-default', 'fr']]
      .map(([tag, l]) => `<xhtml:link rel="alternate" hreflang="${tag}" href="${SITE_URL}${localePath(l, path)}"/>`)
      .join('');
    for (const lang of LANGS) {
      const { head, body, dir } = render(lang, path);
      // Functions as replacements: the content may contain "$".
      const page = template
        .replace(/<html[^>]*>/, () => `<html lang="${lang}" dir="${dir}">`)
        .replace('</head>', () => `${head}</head>`)
        .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
      write(join(localePath(lang, path), 'index.html'), page);
      urls.push(`<url><loc>${SITE_URL}${localePath(lang, path)}</loc><lastmod>${SITE_LASTMOD}</lastmod>${alternates}</url>`);
    }
  }

  write('404.html', template.replace('</head>', '<meta name="robots" content="noindex"></head>'));
  write(
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`
  );
  console.log(`Wrote ${urls.length} pages, sitemap.xml and 404.html`);
} finally {
  await vite.close();
}
