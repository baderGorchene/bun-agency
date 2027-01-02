// Checks the built pages in dist/. Run `npm run build` first.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const errors = [];
const warnings = [];
const fail = (page, message) => errors.push(`${page}: ${message}`);
const exists = (path) => existsSync(join('dist', path)) || existsSync(join('dist', path, 'index.html'));

if (!existsSync('dist/sitemap.xml')) {
  console.error('dist/sitemap.xml is missing. Run `npm run build` first.');
  process.exit(1);
}

const entries = [...readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<url><loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const pages = new Map(entries.map((url) => {
  const file = join('dist', new URL(url).pathname, 'index.html');
  return [url, existsSync(file) ? readFileSync(file, 'utf8') : ''];
}));
const alternatesOf = (html) =>
  Object.fromEntries([...html.matchAll(/<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/g)].map((m) => [m[1], m[2]]));
const seen = { title: new Map(), description: new Map() };
const icons = new Set(readFileSync('index.html', 'utf8').match(/icon_names=([^&"]+)/)[1].split(','));

for (const [url, html] of pages) {
  const path = new URL(url).pathname;
  if (!html) { fail(path, 'in the sitemap but not built'); continue; }
  const lang = path.match(/^\/(en|ar)(?=\/|$)/)?.[1] ?? 'fr';
  const text = html.replace(/<(script|style|head)\b[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ');

  if (!html.includes(`<html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}">`)) fail(path, 'wrong lang or dir');
  if ((html.match(/<h1\b/g) ?? []).length !== 1) fail(path, 'needs exactly one h1');
  if (html.match(/<link rel="canonical" href="([^"]+)"/)?.[1] !== url) fail(path, 'canonical is not its own URL');
  if (html.includes('content="noindex')) fail(path, 'noindex on a page in the sitemap');
  const words = text.trim().split(/\s+/).length;
  if (words < 150) fail(path, `only ${words} words in the HTML`);

  const values = {
    title: html.match(/<title>([^<]*)<\/title>/)?.[1].replace(/&amp;/g, '&') ?? '',
    description: html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '',
  };
  for (const [kind, min, max] of [['title', 0, 60], ['description', 120, 165]]) {
    const value = values[kind];
    if (!value) fail(path, `no ${kind}`);
    else if (seen[kind].has(value)) fail(path, `same ${kind} as ${seen[kind].get(value)}`);
    seen[kind].set(value, path);
    if (value.length < min || value.length > max) warnings.push(`${path}: ${kind} has ${value.length} characters`);
  }

  if (/href="[^"]*\?service=/.test(html)) fail(path, 'links to ?service=, which search engines crawl as an extra page; use #service=');
  if (html.includes('family=El+Messiri') !== (lang === 'ar')) fail(path, 'the Arabic font belongs on Arabic pages only');

  const alternates = alternatesOf(html);
  for (const l of ['fr', 'en', 'ar', 'x-default']) {
    const target = pages.get(alternates[l]);
    if (!target) fail(path, `hreflang ${l} points to a missing page`);
    else if (alternatesOf(target)[lang] !== url) fail(path, `hreflang ${l} does not link back`);
  }

  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(json);
      // Google asks that FAQ markup matches what visitors can read.
      if (data['@type'] === 'FAQPage' && !data.mainEntity.every((q) => html.includes(q.name.replace(/'/g, '&#x27;'))))
        fail(path, 'FAQ schema has a question that is not on the page');
    } catch { fail(path, 'broken JSON-LD'); }
  }

  for (const [, href] of html.matchAll(/<a\b[^>]*?href="(\/[^"?#]*)/g)) if (!exists(href)) fail(path, `broken link ${href}`);
  for (const [, src] of html.matchAll(/<img\b[^>]*?src="(\/[^"]+)"/g)) if (!exists(src)) fail(path, `missing image ${src}`);
  const share = html.match(/<meta property="og:image" content="https?:\/\/[^/]+([^"]+)"/)?.[1];
  if (!share || !exists(share)) fail(path, `missing share image ${share}`);
  for (const [, icon] of html.matchAll(/material-symbols-outlined[^>]*>([a-z_]+)</g))
    if (!icons.has(icon)) fail(path, `icon ${icon} is not in the index.html font link`);

  const rawKey = text.match(/\b(nav|ui|seo|home|svc|plan|market|faq|homeFaq|work|send|contact|pricing|footer|chat|alt|guide)\.[a-z0-9]+(\.[\w-]+)*\b/i);
  if (rawKey && !/\.(com|tn|fr)$/.test(rawKey[0])) fail(path, `untranslated key ${rawKey[0]}`);
  if (/\{\{|undefined|NaN/.test(text)) fail(path, 'unfilled value in the text');
}

// Every language must have the same strings.
const keys = Object.fromEntries(readdirSync('src/locales').map((f) =>
  [f, new Set([...readFileSync(join('src/locales', f), 'utf8').matchAll(/^ {2}"([^"]+)":/gm)].map((m) => m[1]))]));
for (const [a, setA] of Object.entries(keys)) for (const [b, setB] of Object.entries(keys))
  for (const k of setA) if (!setB.has(k)) fail(b, `missing "${k}" (present in ${a})`);

warnings.forEach((w) => console.warn(`warning  ${w}`));
errors.forEach((e) => console.error(`error    ${e}`));
console.log(`${pages.size} pages checked: ${errors.length} errors, ${warnings.length} warnings`);
process.exit(errors.length ? 1 : 0);
