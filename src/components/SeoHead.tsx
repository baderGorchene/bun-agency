import { useTranslation } from 'react-i18next';
import { SITE_URL, SITE_NAME } from '../data/site';
import { LANGS, localePath } from '../i18n';
import type { JsonLdObject } from '../lib/schema';

interface SeoHeadProps {
  title: string;
  description: string;
  /** Page path without its language prefix, e.g. "/pricing". */
  path: string;
  ogImage?: string;
  noindex?: boolean;
  schema?: JsonLdObject[];
}

const OG_LOCALES: Record<string, string> = { fr: 'fr_FR', en: 'en_US', ar: 'ar_AR' };

/** React 19 moves title, meta and link tags into <head>, on the server and in the browser. */
export default function SeoHead({ title, description, path, ogImage, noindex = false, schema = [] }: SeoHeadProps) {
  const lang = useTranslation().i18n.language;
  const url = SITE_URL + localePath(lang, path);
  const image = SITE_URL + (ogImage ?? `/share-${lang}.jpg`);

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'} />
      {!noindex && (
        <>
          <link rel="canonical" href={url} />
          {LANGS.map((l) => (
            <link key={l} rel="alternate" hrefLang={l} href={SITE_URL + localePath(l, path)} />
          ))}
          <link rel="alternate" hrefLang="x-default" href={SITE_URL + localePath('fr', path)} />
        </>
      )}
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content={OG_LOCALES[lang]} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary_large_image" />
      {schema.map((entry, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(entry).replace(/</g, '\\u003c') }}
        />
      ))}
    </>
  );
}
