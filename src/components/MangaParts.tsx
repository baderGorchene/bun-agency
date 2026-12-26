import React from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { withPhone } from '../lib/images';

/** Which part of each drawing to keep when a panel crops it, as CSS object-position. */
const FOCUS: Record<string, string> = {
  'video-creation': '48% 0%', 'marketing-strategy': '48% 40%', automation: '30% 0%', seo: '45% 0%',
  'ai-search-aeo': '50% 13%', 'graphic-design': '62% 0%', printing: '46% 8%',
  'method-1': '4% 55%', 'method-2': '14% 40%', 'method-3': '55% 65%', 'method-4': '8% 15%',
};

export function PanelArt({ name, focus = FOCUS[name], loading = 'lazy' }: { name: string; focus?: string; loading?: 'lazy' | 'eager' }) {
  return <img {...withPhone(`/manga/${name}.webp`)} alt="" width={1152} height={864} loading={loading} className="panel-art" style={{ objectPosition: focus }} />;
}

/** The heroine holding up a finished website. */
export function WebsiteBoard() {
  return (
    <div aria-hidden="true" className="board">
      <img src="/manga/build-website.webp" alt="" width={900} height={900} loading="lazy" />
      <div className="browser">
        <span className="browser-bar"><i /><i /><i /></span>
        <img {...withPhone('/manga/cover-back.webp')} alt="" width={864} height={616} loading="lazy" className="browser-photo" />
        <span className="browser-lines"><b /><b /><em /></span>
      </div>
    </div>
  );
}

/** The drawing that stands for one service. */
export function ServiceArt({ slug, loading }: { slug: string; loading?: 'lazy' | 'eager' }) {
  return slug === 'websites' ? <div className="fill-burst absolute inset-0"><WebsiteBoard /></div> : <PanelArt name={slug} loading={loading} />;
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
      <img src="/manga/ink-swirl.svg" alt="" className="reader-ink" />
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
        <h2 className="text-3xl md:text-5xl uppercase leading-none">{title}</h2>
        <p>{text}</p>
        <div className="flex flex-wrap gap-3">{children}</div>
      </div>
      {art}
    </section>
  );
}
