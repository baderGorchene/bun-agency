import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import SeoHead from '../components/SeoHead';
import FaqSection from '../components/FaqSection';
import { ArtPanel, Crumbs, MangaHead, PanelArt } from '../components/MangaParts';
import { PRICES, YEARLY_HOSTING_EUR, formatPrice } from '../data/prices';
import { PRICE_GUIDE } from '../data/site';
import { buildArticleSchema, buildBreadcrumbSchema, buildFaqSchema } from '../lib/schema';
import { trackEvent } from '../lib/analytics';

/** Median advertised prices in France, in euros. Source: Les Créavores, quoted by France Num, read on PRICE_GUIDE.updated. */
const MEDIAN = { once: 1200, maintenance: 49, subscription: 59 };
const MONTHS = 36;
const SOURCES = [
  'https://www.francenum.gouv.fr/guides-et-conseils/developpement-commercial/site-web/combien-payer-pour-un-site-web-ou-un-site-e',
  'https://lescreavores.fr/observatoire-achat-site-internet/',
  'https://www.francenum.gouv.fr/aides-financieres/trouver-une-aide-financiere',
];

const H2 = 'text-3xl md:text-4xl font-display uppercase text-brand-ink mb-6';
const TEXT = 'font-sans text-brand-secondary leading-relaxed';

/** What a tradesperson pays for a website in France. */
export default function PriceGuide() {
  const { t, i18n } = useTranslation();
  const { path, updated } = PRICE_GUIDE;
  const euros = (n: number) => formatPrice([n, 0], i18n.language).euros;
  const title = t('guide.h1');
  const faqItems = [0, 1, 2].map((i) => ({ q: t(`guide.q${i}`), a: t(`guide.a${i}`) }));
  const rows = [
    [t('guide.row0'), euros(MEDIAN.once), `${euros(MEDIAN.maintenance)}${t('ui.perMonth')}`, euros(MEDIAN.once + MEDIAN.maintenance * MONTHS)],
    [t('guide.row1'), t('guide.varies'), `${euros(MEDIAN.subscription)}${t('ui.perMonth')}`, euros(MEDIAN.subscription * MONTHS)],
    [t('guide.row2'), euros(PRICES.websites[0]), t('guide.perYear', { price: euros(YEARLY_HOSTING_EUR) }), euros(PRICES.websites[0] + YEARLY_HOSTING_EUR * 3)],
  ];

  return (
    <div className="manga relative overflow-hidden">
      <SeoHead
        title={t('seo.guide.title')}
        description={t('seo.guide.desc')}
        path={path}
        schema={[
          buildArticleSchema(title, t('seo.guide.desc'), path, updated),
          buildFaqSchema(faqItems),
          buildBreadcrumbSchema([
            { name: t('nav.home'), path: '/' },
            { name: t('nav.pricing'), path: '/pricing' },
            { name: t('guide.nav'), path },
          ]),
        ]}
      />

      <MangaHead
        label={<Crumbs section={t('nav.pricing')} to="/pricing" title={t('guide.nav')} />}
        lines={[title]}
        desc={t('guide.answer')}
      >
        <ArtPanel caption={t('home.method.2')} className="manga-head-art"><PanelArt name="method-2" loading="eager" /></ArtPanel>
      </MangaHead>

      <article className="max-w-4xl mx-auto px-6 py-16 md:py-20 md:px-12 space-y-16">
        <p className={TEXT}>
          {t('guide.by')}{' '}
          <time dateTime={updated}>{new Date(updated).toLocaleDateString(i18n.language === 'ar' ? 'ar-TN' : i18n.language, { dateStyle: 'long', timeZone: 'UTC' })}</time>.{' '}
          {t('guide.disclosure')}
        </p>

        <section>
          <h2 className={H2}>{t('guide.compare')}</h2>
          <div className="overflow-x-auto bg-brand-surface card-elevation-sm">
            <table className="w-full text-start font-sans text-[0.8rem] md:text-base">
              <thead className="bg-brand-ink text-white font-accent text-xs">
                <tr>{[0, 1, 2, 3].map((i) => <th key={i} scope="col" className="text-start px-2 py-3 md:px-6 md:py-4">{t(`guide.col${i}`)}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-brand-ink/15">
                {rows.map(([name, start, then, total], i) => (
                  <tr key={name} className={i === 2 ? 'bg-brand-accent' : ''}>
                    <th scope="row" className="text-start px-2 py-3 md:px-6 md:py-4 font-bold">{name}</th>
                    <td className="px-2 py-3 md:px-6 md:py-4">{start}</td>
                    <td className="px-2 py-3 md:px-6 md:py-4">{then}</td>
                    <td className="px-2 py-3 md:px-6 md:py-4 font-bold whitespace-nowrap">{total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="font-sans text-sm text-brand-secondary mt-4">{t('guide.note')}</p>
        </section>

        {(['change', 'yearly', 'check'] as const).map((part) => (
          <section key={part}>
            <h2 className={H2}>{t(`guide.${part}`)}</h2>
            <ul className={`${TEXT} space-y-4`}>
              {[0, 1, 2, 3].map((i) => (
                <li key={i}><strong className="text-brand-ink">{t(`guide.${part}${i}t`)}</strong> {t(`guide.${part}${i}d`)}</li>
              ))}
            </ul>
          </section>
        ))}

        <section className="bg-brand-surface card-elevation-md p-7 md:p-10">
          <h2 className={H2}>{t('guide.ours')}</h2>
          <p className={`${TEXT} mb-6`}>{t('guide.oursText')}</p>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact#service=websites" onClick={() => trackEvent('booking_click', { source: 'price_guide' })} className="btn-lime px-7 py-4 text-sm font-bold">{t('home.cta1')}</Link>
            <Link to="/services/websites" className="btn-outline px-7 py-4 text-sm font-bold">{t('ui.exploreService')}</Link>
          </div>
        </section>

        <FaqSection items={faqItems} />

        <section>
          <h2 className={H2}>{t('guide.sources')}</h2>
          <ul className={`${TEXT} space-y-3`}>
            {SOURCES.map((url, i) => (
              <li key={url}><a href={url} target="_blank" rel="noopener" className="underline underline-offset-4 hover:text-brand-ink">{t(`guide.source${i}`)}</a></li>
            ))}
          </ul>
        </section>
      </article>
    </div>
  );
}
