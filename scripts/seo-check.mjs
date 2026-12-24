import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const PUBLIC_DIR = path.join(ROOT, 'public');
const PAGES_DIR = path.join(ROOT, 'src', 'pages');

const errors = [];
const warnings = [];

function checkHtmlFiles() {
  const htmlFiles = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name === 'index.html') htmlFiles.push(full);
    }
  }
  if (!fs.existsSync(DIST_DIR)) {
    errors.push('dist/ does not exist. Run npm run build first.');
    return;
  }
  walk(DIST_DIR);

  const seenTitles = new Map();
  for (const file of htmlFiles) {
    const rel = path.relative(DIST_DIR, file);
    const html = fs.readFileSync(file, 'utf8');

    const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/);
    if (!titleMatch || !titleMatch[1].trim()) {
      errors.push(`${rel}: missing <title>`);
    } else {
      const title = titleMatch[1].replace(/&amp;/g, '&').trim();
      if (title.length > 65) warnings.push(`${rel}: title is ${title.length} chars (>65): "${title}"`);
      if (seenTitles.has(title)) {
        errors.push(`${rel}: duplicate <title> "${title}" (also in ${seenTitles.get(title)})`);
      } else {
        seenTitles.set(title, rel);
      }
    }

    const descMatch = html.match(/<meta\s+name="description"\s+content="([\s\S]*?)"/);
    if (!descMatch || !descMatch[1].trim()) {
      errors.push(`${rel}: missing meta description`);
    }

    if (!/<link\s+rel="canonical"\s+href="https:\/\/[^"]+"/.test(html)) {
      errors.push(`${rel}: missing valid canonical <link>`);
    }

    const jsonLdMatches = [...html.matchAll(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
    if (jsonLdMatches.length === 0) {
      errors.push(`${rel}: missing JSON-LD structured data`);
    }
    for (const m of jsonLdMatches) {
      try {
        const parsed = JSON.parse(m[1]);
        if (!parsed['@context'] || !parsed['@type']) {
          errors.push(`${rel}: JSON-LD missing @context or @type`);
        }
      } catch (e) {
        errors.push(`${rel}: invalid JSON-LD (${e.message})`);
      }
    }
  }
}

function checkPageHeadings() {
  for (const file of fs.readdirSync(PAGES_DIR)) {
    if (!file.endsWith('.tsx')) continue;
    const content = fs.readFileSync(path.join(PAGES_DIR, file), 'utf8');
    const h1Count = (content.match(/<h1[\s>]/g) || []).length;
    if (h1Count !== 1) {
      errors.push(`src/pages/${file}: expected exactly 1 <h1>, found ${h1Count}`);
    }
  }
}

function checkRobotsAndSitemap() {
  const robotsPath = path.join(PUBLIC_DIR, 'robots.txt');
  const sitemapPath = path.join(PUBLIC_DIR, 'sitemap.xml');

  if (!fs.existsSync(robotsPath)) {
    errors.push('public/robots.txt is missing');
  } else {
    const robots = fs.readFileSync(robotsPath, 'utf8');
    if (!/Sitemap:\s*https:\/\//i.test(robots)) {
      errors.push('public/robots.txt missing Sitemap directive');
    }
  }

  if (!fs.existsSync(sitemapPath)) {
    errors.push('public/sitemap.xml is missing');
  } else {
    const sitemap = fs.readFileSync(sitemapPath, 'utf8');
    const locs = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
    if (locs.length === 0) {
      errors.push('public/sitemap.xml contains no <loc> URLs');
    }
    for (const loc of locs) {
      const urlPath = new URL(loc).pathname;
      const htmlPath = urlPath === '/'
        ? path.join(DIST_DIR, 'index.html')
        : path.join(DIST_DIR, urlPath.replace(/^\//, ''), 'index.html');
      if (!fs.existsSync(htmlPath)) {
        errors.push(`sitemap URL ${loc} has no built HTML shell at ${path.relative(ROOT, htmlPath)}`);
      }
    }
  }
}

function checkInternalLinks() {
  const validStaticPaths = new Set([
    '/',
    '/services',
    '/services/websites',
    '/services/graphic-design',
    '/services/video-creation',
    '/services/printing',
    '/services/seo',
    '/services/ai-search-aeo',
    '/work',
    '/work/atelier-print-brand-kit',
    '/work/novagoods-storefront',
    '/work/opal-launch-campaign',
    '/pricing',
    '/contact',
  ]);

  function walkSrc(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walkSrc(full);
      else if (entry.name.endsWith('.tsx')) {
        const content = fs.readFileSync(full, 'utf8');
        const staticLinks = [...content.matchAll(/to="(\/[^"{}]*)"/g)];
        for (const m of staticLinks) {
          const clean = m[1].split('?')[0].split('#')[0];
          if (!validStaticPaths.has(clean)) {
            errors.push(`${path.relative(ROOT, full)}: broken internal <Link to="${m[1]}">`);
          }
        }
      }
    }
  }
  walkSrc(path.join(ROOT, 'src'));
}

checkHtmlFiles();
checkPageHeadings();
checkRobotsAndSitemap();
checkInternalLinks();

if (warnings.length > 0) {
  console.log('SEO Warnings:');
  for (const w of warnings) console.log(`  - ${w}`);
}

if (errors.length > 0) {
  console.error('SEO Check FAILED:');
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log('SEO Check PASSED (titles, descriptions, canonicals, JSON-LD, H1s, links, robots.txt, sitemap.xml).');
