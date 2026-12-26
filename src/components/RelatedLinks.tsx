import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { SERVICES, CASE_STUDIES } from '../data/site';
import { ArtPanel, ServiceArt } from './MangaParts';
import { MONTHLY, PRICES, formatPrice } from '../data/prices';
import { withPhone } from '../lib/images';

export function RelatedServices({ slugs, heading }: { slugs: string[]; heading: string }) {
  const { t, i18n } = useTranslation();
  const items = SERVICES.filter((s) => slugs.includes(s.slug));
  if (items.length === 0) return null;

  return (
    <section className="pt-14 border-t-2 border-brand-ink">
      <div className="flex items-center gap-3 mb-7">
        <span className="w-5 h-1.5 bg-brand-accent border border-brand-ink block" />
        <h2 className="text-2xl md:text-3xl font-display uppercase text-brand-ink">{heading}</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map((s) => (
          <Link
            key={s.slug}
            to={`/services/${s.slug}`}
            className="manga-card group"
          >
            <ArtPanel className="small-art"><ServiceArt slug={s.slug} /></ArtPanel>
            <div>
              <h3 className="text-xl font-display uppercase text-brand-ink mb-2">
                {t(`svc.${s.slug}.title`)}
              </h3>
              <p className="font-accent text-sm font-bold text-brand-ink mb-3">
                {t('ui.startingAt')} {formatPrice(PRICES[s.slug], i18n.language).main}
                {MONTHLY.includes(s.slug) && t('ui.perMonth')}
              </p>
              <p className="font-sans text-sm text-brand-secondary leading-relaxed">
                {t(`svc.${s.slug}.desc`)}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 font-accent text-xs font-bold uppercase tracking-[0.16em] text-brand-ink">
              {t('ui.exploreService')}
              <span className="material-symbols-outlined rtl:-scale-x-100 text-sm transition-transform group-hover:translate-x-1" aria-hidden="true">
                arrow_forward
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function RelatedCaseStudies({ slugs, heading }: { slugs: string[]; heading: string }) {
  const { t } = useTranslation();
  const items = CASE_STUDIES.filter((c) => slugs.includes(c.slug));
  if (items.length === 0) return null;

  return (
    <section className="pt-14 border-t-2 border-brand-ink">
      <div className="flex items-center justify-between mb-7 flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <span className="w-5 h-1.5 bg-brand-accent border border-brand-ink block" />
          <h2 className="text-2xl md:text-3xl font-display uppercase text-brand-ink">{heading}</h2>
        </div>
        <Link
          to="/work"
          className="font-accent text-xs font-bold uppercase tracking-[0.16em] text-brand-ink hover:underline inline-flex items-center gap-1.5"
        >
          {t('ui.viewAllWork')}
          <span className="material-symbols-outlined rtl:-scale-x-100 text-sm" aria-hidden="true">arrow_forward</span>
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((cs) => (
          <Link
            key={cs.slug}
            to={`/work/${cs.slug}`}
            className="manga-card group"
          >
            <ArtPanel className="small-art">
              <img
                {...withPhone(cs.image)}
                alt={t(`home.featured.${cs.i18nKey}.alt`)}
                width={cs.width}
                height={cs.height}
                loading="lazy"
                className="panel-art"
              />
            </ArtPanel>
            <div className="flex flex-col flex-1 justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-accent text-[10px] font-bold tracking-[0.16em] px-2 py-0.5 bg-brand-accent text-brand-ink border border-brand-ink">
                    {cs.num}
                  </span>
                  <span className="font-accent text-[10px] font-bold uppercase tracking-[0.14em] text-brand-secondary">
                    {t('work.concept')}
                  </span>
                </div>
                <h3 className="text-xl font-display uppercase text-brand-ink mb-1">
                  {t(`home.featured.${cs.i18nKey}.title`)}
                </h3>
                <p className="font-accent text-[11px] uppercase tracking-[0.14em] text-brand-secondary">
                  {t(`home.featured.${cs.i18nKey}.cat`)}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
