import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import fr from './locales/fr';
import en from './locales/en';
import ar from './locales/ar';
import { PRICES, formatPrice, type PriceId } from './data/prices';

export const LANGS = ['fr', 'en', 'ar'] as const;
export type Lang = (typeof LANGS)[number];

/** French lives at the root, English under /en, Arabic under /ar. */
export const langBase = (lang: string) => (lang === 'fr' ? '' : `/${lang}`);

export const langFromPath = (path: string): Lang => {
  const first = path.split('/')[1];
  return first === 'en' || first === 'ar' ? first : 'fr';
};

export const localePath = (lang: string, path: string) => langBase(lang) + (path === '/' ? '' : path) || '/';

function withPrices(lang: Lang, strings: Record<string, string>) {
  return Object.fromEntries(
    Object.entries(strings).map(([key, text]) => [
      key,
      text.replace(/\{\{([pq])\.([\w-]+)\}\}/g, (_, currency, id) => {
        const { euros, dinars } = formatPrice(PRICES[id as PriceId], lang);
        return currency === 'p' ? euros : dinars;
      }),
    ])
  );
}

i18n.use(initReactI18next).init({
  resources: {
    fr: { translation: withPrices('fr', fr) },
    en: { translation: withPrices('en', en) },
    ar: { translation: withPrices('ar', ar) },
  },
  lng: 'fr',
  fallbackLng: false,
  keySeparator: false,
  nsSeparator: false,
  initAsync: false,
  interpolation: { escapeValue: false },
});

export default i18n;
