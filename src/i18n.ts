import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { withPrices } from './data/prices';

export const LANGS = ['fr', 'en', 'ar'] as const;
export type Lang = (typeof LANGS)[number];

/** French lives at the root, English under /en, Arabic under /ar. */
export const langBase = (lang: string) => (lang === 'fr' ? '' : `/${lang}`);

export const langFromPath = (path: string): Lang => {
  const first = path.split('/')[1];
  return first === 'en' || first === 'ar' ? first : 'fr';
};

export const localePath = (lang: string, path: string) => langBase(lang) + (path === '/' ? '' : path) || '/';

i18n.use(initReactI18next).init({
  resources: {},
  lng: 'fr',
  fallbackLng: false,
  keySeparator: false,
  nsSeparator: false,
  initAsync: false,
  interpolation: { escapeValue: false },
});

const LOCALES: Record<string, () => Promise<{ default: Record<string, string> }>> = {
  fr: () => import('./locales/fr'),
  en: () => import('./locales/en'),
  ar: () => import('./locales/ar'),
};

/** Visitors download only the language they read; changing it is a full page load. */
export async function setLang(lang: string) {
  if (!i18n.hasResourceBundle(lang, 'translation')) {
    i18n.addResourceBundle(lang, 'translation', withPrices(lang, (await LOCALES[lang]()).default));
  }
  await i18n.changeLanguage(lang);
}

export default i18n;
