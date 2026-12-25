import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import SeoHead from '../components/SeoHead';
import FaqSection from '../components/FaqSection';
import { RelatedCaseStudies } from '../components/RelatedLinks';
import { CASE_STUDIES, MARKETS, SERVICES, type MarketId } from '../data/site';
import { MONTHLY, PRICES, formatPrice } from '../data/prices';
import { buildBreadcrumbSchema, buildFaqSchema, buildServiceSchema } from '../lib/schema';
import { trackEvent } from '../lib/analytics';

/** Landing page for one country, with prices in its own currency. */
export default function Market({ id }: { id: MarketId }) {
  const { t, i18n } = useTranslation();
  const { path, currency } = MARKETS[id];
  const key = `market.${id}`;
  const name = t(`${key}.nav`);
  const faqItems = [0, 1, 2].map((i) => ({ q: t(`${key}.q${i}`), a: t(`${key}.a${i}`) }));
  const cta = 'px-8 py-4 text-xs font-accent font-semibold uppercase tracking-[0.18em]';

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 md:px-12 space-y-20">
      <SeoHead
        title={t(`seo.${id}.title`)}
        description={t(`seo.${id}.desc`)}
        path={path}
        schema={[
          buildServiceSchema('websites', name, t(`seo.${id}.desc`), path),
          buildFaqSchema(faqItems),
          buildBreadcrumbSchema([
            { name: t('nav.home'), path: '/' },
            { name, path },
          ]),
        ]}
      />

      <section className="pb-14 border-b-2 border-brand-ink">
        <h1 className="text-5xl md:text-7xl lg:text-[6rem] font-display uppercase text-brand-ink leading-[0.95] tracking-tight mb-8">
          <span className="block">{t(`${key}.t1`)}</span>{' '}
          <span className="bg-brand-accent px-4 py-0.5 border-2 border-brand-ink inline-block mt-2">{t(`${key}.t2`)}</span>
        </h1>
        <p className="font-sans text-lg md:text-xl text-brand-ink leading-relaxed max-w-3xl border-s-4 border-brand-accent ps-5 py-1 mb-8">
          {t(`${key}.answer`)}
        </p>
        <div className="flex flex-wrap gap-4">
          <Link to="/contact" onClick={() => trackEvent('booking_click', { source: `market_${id}` })} className={`btn-lime ${cta}`}>
            {t('home.cta1')}
          </Link>
          <Link to="/pricing" className={`btn-outline ${cta}`}>{t('home.cta2')}</Link>
        </div>
      </section>

      <section>
        <h2 className="text-3xl md:text-5xl font-display uppercase text-brand-ink mb-10 max-w-3xl">{t(`${key}.h`)}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="bg-brand-surface card-elevation-sm p-7">
              <h3 className="text-2xl font-display uppercase text-brand-ink mb-2">{t(`${key}.p${i}t`)}</h3>
              <p className="font-sans text-brand-secondary leading-relaxed">{t(`${key}.p${i}d`)}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-3xl md:text-5xl font-display uppercase text-brand-ink mb-8">{t('pricing.tableTitle')}</h2>
        <ul className="bg-brand-surface card-elevation-sm divide-y divide-brand-ink/15">
          {SERVICES.map((s) => (
            <li key={s.slug}>
              <Link to={`/services/${s.slug}`} className="p-5 md:px-7 flex items-center justify-between gap-6 font-sans hover:bg-brand-bg transition-colors">
                <span className="font-bold text-brand-ink">{t(`svc.${s.slug}.title`)}</span>
                <span className="text-end text-brand-secondary text-sm">
                  <strong className="block text-base text-brand-ink whitespace-nowrap">
                    {formatPrice(PRICES[s.slug], i18n.language)[currency]}
                    {MONTHLY.includes(s.slug) && t('ui.perMonth')}
                  </strong>
                  {t(`svc.${s.slug}.time`)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="font-sans text-sm text-brand-secondary mt-4">{t('pricing.taxNote')}</p>
      </section>

      <FaqSection items={faqItems} />
      <RelatedCaseStudies slugs={CASE_STUDIES.map((c) => c.slug)} heading={t('ui.seeWork')} />
    </div>
  );
}
