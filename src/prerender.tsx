import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import App from './App';
import i18n, { LANGS, langBase, localePath, setLang } from './i18n';

export { SERVICES, SITE_URL, STATIC_ROUTES } from './data/site';
export { LANGS, localePath };

/** Used only by scripts/generate-seo-assets.mjs at build time. */
export async function render(lang: string, path: string) {
  await setLang(lang);
  const draw = () => renderToString(
    <StrictMode>
      <StaticRouter basename={langBase(lang) || '/'} location={localePath(lang, path)}>
        <App />
      </StaticRouter>
    </StrictMode>
  );
  let html = draw();
  // "<!--$!-->" marks a part whose code is still loading: draw again once it is there.
  for (let tries = 0; html.includes('<!--$!-->'); html = draw()) {
    if (++tries > 100) throw new Error(`${localePath(lang, path)} never finished loading`);
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
  // React puts the page's title, meta and link tags first; they belong in <head>.
  const head = html.match(/^(?:<title>.*?<\/title>|<(?:meta|link)\b[^>]*>)*/)![0];
  return { head, body: html.slice(head.length), dir: i18n.dir(lang) };
}
