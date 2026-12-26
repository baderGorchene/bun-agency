import React from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { withPhone } from '../lib/images';
import { MONTHLY, PRICES, formatPrice, type PriceId } from '../data/prices';

/** Which part of each drawing to keep when a panel crops it, as CSS object-position. */
const FOCUS: Record<string, string> = {
  websites: '45% 30%', 'video-creation': '88% 20%', 'marketing-strategy': '45% 15%', automation: '66% 20%', seo: '50% 45%',
  'ai-search-aeo': '50% 25%', 'graphic-design': '22% 15%', printing: '88% 25%',
  'method-1': '4% 55%', 'method-2': '14% 40%', 'method-3': '55% 65%', 'method-4': '8% 15%',
};

export function PanelArt({ name, focus = FOCUS[name], loading = 'lazy' }: { name: string; focus?: string; loading?: 'lazy' | 'eager' }) {
  return <img {...withPhone(`/manga/${name}.webp`)} alt="" width={1152} height={864} loading={loading} decoding="async" className="panel-art drift" style={{ objectPosition: focus }} />;
}

/** Locale key of a service's catchphrase. */
export const taglineKey = (slug: string) => (slug === 'websites' ? 'home.site.title' : `home.tech.${slug}`);

/** A drawing with a slanted lower edge and an optional caption box on it. */
export function ArtPanel({ children, caption, className = '' }: { children: React.ReactNode; caption?: string; className?: string }) {
  return (
    <div className={`art-panel ${className}`}>
      <div className="art-clip"><div className="art-inner">{children}</div></div>
      {caption && <p className="narration art-caption">{caption}</p>}
    </div>
  );
}

/** A service as one clickable panel: drawing, price tag, short description. */
export function ServiceCard({ slug, heading: Heading = 'h2', page }: { key?: React.Key; slug: PriceId; heading?: 'h2' | 'h3'; page?: number }) {
  const { t, i18n } = useTranslation();
  return (
    <Link to={`/services/${slug}`} className="manga-card">
      <div className="card-art">
        <PanelArt name={slug} />
        <p className="price-tag">
          <span className="sr-only">{t('ui.startingAt')} </span>
          {formatPrice(PRICES[slug], i18n.language).main}{MONTHLY.includes(slug) && t('ui.perMonth')}
        </p>
      </div>
      <div className="card-copy">
        <Heading>{t(`svc.${slug}.title`)}</Heading>
        <p className="card-tagline">{t(taglineKey(slug))}</p>
        <p>{t(`svc.${slug}.desc`)}</p>
      </div>
      <span className="card-more">
        {t('ui.learnMore')}
        <span className="material-symbols-outlined rtl:-scale-x-100 text-xl" aria-hidden="true">arrow_forward</span>
      </span>
      {page && <span aria-hidden="true" className="page-number">{page}</span>}
    </Link>
  );
}

/** Path back up from a detail page: home, its section, then the page itself. */
export function Crumbs({ section, to, title }: { section: string; to: string; title: string }) {
  const { t } = useTranslation();
  return (
    <nav aria-label={t('ui.breadcrumb')} className="crumbs">
      <Link to="/">{t('nav.home')}</Link>
      <span aria-hidden="true">/</span>
      <Link to={to}>{section}</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{title}</span>
    </nav>
  );
}

interface MangaHeadProps {
  label?: React.ReactNode;
  /** The title, one entry per line. */
  lines: string[];
  desc: React.ReactNode;
  /** Goes below the text. */
  under?: React.ReactNode;
  /** Fills the other column. Without it, the text sits beside the title and the page's first block overlaps the band. */
  children?: React.ReactNode;
}

/** Opening band of an inside page. */
export function MangaHead({ label, lines, desc, under, children }: MangaHeadProps) {
  return (
    <section className={`manga-head ${children ? '' : 'manga-head-plain'}`}>
      <div className="manga-head-grid">
        <div className="manga-head-copy">
          {label && <div className="manga-tag">{label}</div>}
          <h1 className="cover-logo">
            {lines.map((line, i) => <React.Fragment key={line}>{i > 0 && ' '}<span>{line}</span></React.Fragment>)}
          </h1>
          <p className="manga-head-desc">{desc}</p>
          {under}
        </div>
        {children}
      </div>
    </section>
  );
}

/** Closing panel: a figure in a burst of lines, with the invitation in a white box. */
export function MangaCta({ title, text, art, children }: { title: string; text: string; art: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="manga-cta fill-burst">
      <div className="manga-cta-copy">
        <h2 className="text-3xl md:text-5xl leading-none">{title}</h2>
        <p>{text}</p>
        <div className="flex flex-wrap gap-3">{children}</div>
      </div>
      {art}
    </section>
  );
}
