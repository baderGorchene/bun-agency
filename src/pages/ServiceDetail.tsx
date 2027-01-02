import { useEffect } from 'react';
import { Link, useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { SERVICES } from '../data/site';
import { MONTHLY, PRICES, formatPrice } from '../data/prices';
import { buildBreadcrumbSchema, buildFaqSchema, buildServiceSchema } from '../lib/schema';
import { trackEvent } from '../lib/analytics';
import SeoHead from '../components/SeoHead';
import FaqSection from '../components/FaqSection';
import { PriceGuideLink, RelatedServices } from '../components/RelatedLinks';
import NotFound from './NotFound';
import { ArtPanel, Crumbs, MangaHead, PanelArt, taglineKey } from '../components/MangaParts';

export default function ServiceDetail() {
  const { slug } = useParams();
  const { t, i18n } = useTranslation();
  const service = SERVICES.find((s) => s.slug === slug);

  useEffect(() => {
    if (service) {
      trackEvent('service_view', { service_slug: service.slug });
    }
  }, [service]);

  if (!service) {
    return <NotFound />;
  }

  const key = `svc.${service.slug}`;
  const path = `/services/${service.slug}`;
  const title = t(`${key}.title`);
  const price = formatPrice(PRICES[service.slug], i18n.language);
  const perMonth = MONTHLY.includes(service.slug) ? t('ui.perMonth') : '';
  const faqItems = [0, 1, 2].map((i) => ({ q: t(`${key}.q${i}`), a: t(`${key}.a${i}`) }));

  return (
    <div className="manga relative min-h-screen overflow-hidden">
      <SeoHead
        title={t(`${key}.seoTitle`)}
        description={t(`${key}.seoDesc`)}
        path={path}
        schema={[
          buildServiceSchema(service.slug),
          buildFaqSchema(faqItems),
          buildBreadcrumbSchema([
            { name: t('nav.home'), path: '/' },
            { name: t('nav.services'), path: '/services' },
            { name: title, path },
          ]),
        ]}
      />

      <MangaHead
        label={<Crumbs section={t('nav.services')} to="/services" title={title} />}
        lines={[t([`${key}.h1`, `${key}.title`])]}
        desc={t(`${key}.answer`)}
        under={
          <div className="manga-offer">
            <dl>
              <div>
                <dt>{t('ui.startingAt')}</dt>
                <dd><strong className="font-display">{price.main}{perMonth}</strong> {price.other}{perMonth}</dd>
              </div>
              <div>
                <dt>{t('ui.timeline')}</dt>
                <dd><strong>{t(`${key}.time`)}</strong></dd>
              </div>
            </dl>
            <div className="flex flex-wrap gap-3">
              <Link
                to={`/contact#service=${service.slug}`}
                onClick={() => trackEvent('booking_click', { source: 'service_detail', service: service.slug })}
                className="btn-lime px-6 py-3.5 text-sm font-bold"
              >
                {t('services.requestService')}
              </Link>
              <Link to="/pricing" className="btn-outline px-6 py-3.5 text-sm font-bold">{t('ui.viewPricing')}</Link>
            </div>
          </div>
        }
      >
        <ArtPanel caption={t(taglineKey(service.slug))} className="manga-head-art"><PanelArt name={service.slug} loading="eager" /></ArtPanel>
      </MangaHead>

      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 md:px-12 relative z-10 space-y-16">
        {/* Deliverables & Overview */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-3xl font-display uppercase text-brand-ink">{t('ui.included')}</h2>
            <p className="font-sans text-base text-brand-secondary leading-relaxed">{t(`${key}.desc`)}</p>
            {service.slug === 'websites' && <PriceGuideLink />}
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="bg-brand-surface card-elevation-sm p-6 flex items-start gap-4">
                <span className="font-accent text-xs font-bold px-2 py-1 bg-brand-accent text-brand-ink border border-brand-ink shrink-0">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="font-sans text-base font-bold text-brand-ink">{t(`${key}.f${i}`)}</h3>
                  <p className="font-sans text-sm text-brand-secondary leading-relaxed mt-2">{t(`${key}.d${i}`)}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <FaqSection items={faqItems} title={t('ui.questions')} />
        <RelatedServices slugs={service.relatedServiceSlugs} heading={t('ui.pairWith')} />
      </div>
    </div>
  );
}
