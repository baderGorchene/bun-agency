import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import App from './App';
import i18n, { LANGS, langBase, localePath } from './i18n';

export { SITE_URL, SITE_LASTMOD, STATIC_ROUTES } from './data/site';
export { LANGS, localePath };

/** Used only by scripts/generate-seo-assets.mjs at build time. */
export function render(lang: string, path: string) {
  i18n.changeLanguage(lang);
  const html = renderToString(
    <StrictMode>
      <StaticRouter basename={langBase(lang) || '/'} location={localePath(lang, path)}>
        <App />
      </StaticRouter>
    </StrictMode>
  );
  // React puts the page's title, meta and link tags first; they belong in <head>.
  const head = html.match(/^(?:<title>.*?<\/title>|<(?:meta|link)\b[^>]*>)*/)![0];
  return { head, body: html.slice(head.length), dir: i18n.dir(lang) };
}
