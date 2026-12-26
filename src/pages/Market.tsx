import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import SeoHead from '../components/SeoHead';
import FaqSection from '../components/FaqSection';
import { RelatedCaseStudies } from '../components/RelatedLinks';
import { CASE_STUDIES, MARKETS, SERVICES, type MarketId } from '../data/site';
import { MONTHLY, PRICES, formatPrice } from '../data/prices';
import { buildBreadcrumbSchema, buildFaqSchema, buildServiceSchema } from '../lib/schema';
import { trackEvent } from '../lib/analytics';
import { ArtPanel, MangaHead, PanelArt } from '../components/MangaParts';

/** Scene at the top of each country page: a remote conversation, and an opening day. */
const SCENES = { france: { art: 'method-1', caption: 'home.method.1' }, tunisie: { art: 'method-4', caption: 'home.method.4' } } as const;

/** Landing page for one country, with prices in its own currency. */
export default function Market({ id }: { id: MarketId }) {
  const { t, i18n } = useTranslation();
  const { path, currency } = MARKETS[id];
  const key = `market.${id}`;
  const name = t(`${key}.nav`);
  const faqItems = [0, 1, 2].map((i) => ({ q: t(`${key}.q${i}`), a: t(`${key}.a${i}`) }));
  const { art, caption } = SCENES[id];

  return (
    <div className="manga relative overflow-hidden">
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

      <MangaHead
        lines={[t(`${key}.t1`), t(`${key}.t2`)]}
        desc={t(`${key}.answer`)}
        under={
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" onClick={() => trackEvent('booking_click', { source: `market_${id}` })} className="btn-invert px-7 py-4 text-sm font-bold">
              {t('home.cta1')}
            </Link>
            <Link to="/pricing" className="btn-outline not-hover:bg-white px-7 py-4 text-sm font-bold">{t('home.cta2')}</Link>
          </div>
        }
      >
        <ArtPanel caption={t(caption)} className="manga-head-art"><PanelArt name={art} focus="50% 30%" loading="eager" /></ArtPanel>
      </MangaHead>

      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 md:px-12 space-y-20">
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
    </div>
  );
}
