import { useEffect } from 'react';
import { Link, useParams } from 'react-router';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { SERVICES } from '../data/site';
import { MONTHLY, PRICES, formatPrice } from '../data/prices';
import { buildBreadcrumbSchema, buildFaqSchema, buildServiceSchema } from '../lib/schema';
import { trackEvent } from '../lib/analytics';
import SeoHead from '../components/SeoHead';
import FaqSection from '../components/FaqSection';
import { RelatedCaseStudies, RelatedServices } from '../components/RelatedLinks';
import NotFound from './NotFound';
import { EASE_EXPO } from '../lib/motion';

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
    <div className="relative min-h-screen overflow-hidden">
      <SeoHead
        title={t(`${key}.seoTitle`)}
        description={t(`${key}.seoDesc`)}
        path={path}
        schema={[
          buildServiceSchema(service.slug, title, t(`${key}.seoDesc`), path),
          buildFaqSchema(faqItems),
          buildBreadcrumbSchema([
            { name: t('nav.home'), path: '/' },
            { name: t('nav.services'), path: '/services' },
            { name: title, path },
          ]),
        ]}
      />

      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 md:px-12 relative z-10 space-y-16">
        {/* Breadcrumb */}
        <nav aria-label={t('ui.breadcrumb')} className="font-accent text-xs font-semibold uppercase tracking-[0.16em] text-brand-secondary flex items-center gap-2">
          <Link to="/" className="hover:text-brand-ink transition-colors">{t('nav.home')}</Link>
          <span aria-hidden="true">/</span>
          <Link to="/services" className="hover:text-brand-ink transition-colors">{t('nav.services')}</Link>
          <span aria-hidden="true">/</span>
          <span className="text-brand-ink">{title}</span>
        </nav>

        {/* Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b-2 border-brand-ink items-end">
          <motion.div
            className="lg:col-span-8"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_EXPO }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="w-5 h-1.5 bg-brand-accent border border-brand-ink block" />
              <span className="font-accent text-xs font-bold uppercase tracking-[0.22em] text-brand-ink">
                {t('services.label')} · 0{SERVICES.indexOf(service) + 1}/
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-display uppercase text-brand-ink leading-[0.92] tracking-tight mb-6">
              {title}
            </h1>
            {/* Direct AI-extractable answer block */}
            <p className="font-sans text-lg md:text-xl text-brand-ink leading-relaxed max-w-2xl border-s-4 border-brand-accent ps-5 py-1 bg-brand-surface/70">
              {t(`${key}.answer`)}
            </p>
          </motion.div>

          <div className="lg:col-span-4 bg-brand-surface card-elevation-md p-7 space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-brand-ink/15">
              <span className="font-accent text-[11px] font-bold uppercase tracking-[0.18em] text-brand-secondary">
                {t('ui.startingAt')}
              </span>
              <span className="text-end">
                <span className="text-3xl font-display text-brand-ink block">{price.main}{perMonth}</span>
                <span className="font-sans text-sm text-brand-secondary">{price.other}{perMonth}</span>
              </span>
            </div>
            <div className="flex items-center justify-between pb-4 border-b border-brand-ink/15">
              <span className="font-accent text-[11px] font-bold uppercase tracking-[0.18em] text-brand-secondary">
                {t('ui.timeline')}
              </span>
              <span className="font-accent text-xs font-bold uppercase tracking-[0.14em] px-2.5 py-1 bg-brand-bg border border-brand-ink text-brand-ink">
                {t(`${key}.time`)}
              </span>
            </div>
            <div className="flex flex-col gap-3">
              <Link
                to={`/contact?service=${service.slug}`}
                onClick={() => trackEvent('booking_click', { source: 'service_detail', service: service.slug })}
                className="btn-lime w-full py-4 text-xs font-accent font-semibold uppercase tracking-[0.18em]"
              >
                {t('services.requestService')}
              </Link>
              <Link
                to="/pricing"
                className="btn-outline w-full py-3.5 text-xs font-accent font-semibold uppercase tracking-[0.16em]"
              >
                {t('ui.viewPricing')}
              </Link>
            </div>
          </div>
        </section>

        {/* Deliverables & Overview */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-3xl font-display uppercase text-brand-ink">{t('ui.included')}</h2>
            <p className="font-sans text-base text-brand-secondary leading-relaxed">{t(`${key}.desc`)}</p>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="bg-brand-surface card-elevation-sm p-6 flex items-start gap-4">
                <span className="font-accent text-xs font-bold px-2 py-1 bg-brand-accent text-brand-ink border border-brand-ink shrink-0">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="font-sans text-base font-bold text-brand-ink">{t(`${key}.f${i}`)}</h3>
                </div>
              </div>
            ))}
          </div>
        </section>

        <FaqSection items={faqItems} title={t('ui.questions')} />
        <RelatedServices slugs={service.relatedServiceSlugs} heading={t('ui.pairWith')} />
        <RelatedCaseStudies slugs={service.relatedWorkSlugs} heading={t('ui.seeWork')} />
      </div>
    </div>
  );
}
