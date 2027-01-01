import React from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { withPhone } from '../lib/images';

/** Which part of each drawing to keep when a panel crops it, as CSS object-position. */
const FOCUS: Record<string, string> = {
  websites: '45% 30%', 'video-creation': '88% 20%', 'marketing-strategy': '45% 15%', automation: '66% 20%', seo: '50% 45%',
  'ai-search-aeo': '50% 25%', 'graphic-design': '22% 15%', printing: '88% 25%',
  'method-1': '4% 55%', 'method-2': '14% 40%', 'method-3': '55% 65%', 'method-4': '8% 15%',
};

interface PanelArtProps {
  name: string;
  /** Describes the drawing by default. Pass "" where the text beside it already says the same. */
  alt?: string;
  focus?: string;
  loading?: 'lazy' | 'eager';
}

export function PanelArt({ name, alt, focus = FOCUS[name], loading = 'lazy' }: PanelArtProps) {
  const { t } = useTranslation();
  return <img {...withPhone(name)} alt={alt ?? t(`alt.${name}`)} loading={loading} decoding="async" className="panel-art drift" style={{ objectPosition: focus }} />;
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
  /** Fills the other column. */
  children: React.ReactNode;
}

/** Opening band of an inside page. */
export function MangaHead({ label, lines, desc, under, children }: MangaHeadProps) {
  return (
    <section className="manga-head">
      <div className="manga-head-grid">
        <div className="manga-head-copy">
          {label && <div className="manga-tag">{label}</div>}
          <h1 className={`cover-logo ${lines.join(' ').length > 30 ? 'is-long' : ''}`}>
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
        <h2 className="text-3xl md:text-5xl uppercase leading-none">{title}</h2>
        <p>{text}</p>
        <div className="flex flex-wrap gap-3">{children}</div>
      </div>
      {art}
    </section>
  );
}
