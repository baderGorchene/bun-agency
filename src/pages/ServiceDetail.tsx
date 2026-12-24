import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { getServiceBySlug } from '../data/site';
import { buildBreadcrumbSchema, buildServiceSchema } from '../lib/schema';
import { trackEvent } from '../lib/analytics';
import SeoHead from '../components/SeoHead';
import { RelatedCaseStudies, RelatedServices } from '../components/RelatedLinks';
import NotFound from './NotFound';
import { EASE_EXPO } from '../lib/motion';

export default function ServiceDetail() {
  const { slug } = useParams();
  const { t } = useTranslation();
  const service = getServiceBySlug(slug);

  useEffect(() => {
    if (service) {
      trackEvent('service_view', { service_slug: service.slug });
    }
  }, [service]);

  if (!service) {
    return <NotFound />;
  }

  const title = t(`services.arr.${service.i18nIndex}.title`);
  const desc = t(`services.arr.${service.i18nIndex}.desc`);
  const features = [0, 1, 2, 3].map((fi) => t(`services.arr.${service.i18nIndex}.f${fi}`));

  return (
    <div className="relative min-h-screen overflow-hidden">
      <SeoHead
        title={service.seoTitle}
        description={service.seoDescription}
        canonicalPath={`/services/${service.slug}`}
        schema={[
          buildServiceSchema(service, title, service.seoDescription),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: title, path: `/services/${service.slug}` },
          ]),
        ]}
      />

      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 md:px-12 relative z-10 space-y-16">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="font-accent text-xs font-semibold uppercase tracking-[0.16em] text-brand-secondary flex items-center gap-2">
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
                {t('services.label')} · 0{service.i18nIndex + 1}/
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-display uppercase text-brand-ink leading-[0.92] tracking-tight mb-6">
              {title}
            </h1>
            {/* Direct AI-extractable answer block */}
            <p className="font-sans text-lg md:text-xl text-brand-ink leading-relaxed max-w-2xl border-s-4 border-brand-accent ps-5 py-1 bg-brand-surface/70">
              {service.answerBlock}
            </p>
          </motion.div>

          <div className="lg:col-span-4 bg-brand-surface card-elevation-md p-7 space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-brand-ink/15">
              <span className="font-accent text-[11px] font-bold uppercase tracking-[0.18em] text-brand-secondary">
                Starting At
              </span>
              <span className="text-3xl font-display text-brand-ink">{service.priceFrom}</span>
            </div>
            <div className="flex items-center justify-between pb-4 border-b border-brand-ink/15">
              <span className="font-accent text-[11px] font-bold uppercase tracking-[0.18em] text-brand-secondary">
                Typical Timeline
              </span>
              <span className="font-accent text-xs font-bold uppercase tracking-[0.14em] px-2.5 py-1 bg-brand-bg border border-brand-ink text-brand-ink">
                {service.timeline}
              </span>
            </div>
            <div className="flex flex-col gap-3">
              <Link
                to={`/contact?service=${service.contactParam}`}
                onClick={() => trackEvent('booking_click', { source: 'service_detail', service: service.slug })}
                className="btn-lime w-full py-4 text-xs font-accent font-semibold uppercase tracking-[0.18em]"
              >
                {t('services.requestService')}
              </Link>
              <Link
                to="/pricing"
                className="btn-outline w-full py-3.5 text-xs font-accent font-semibold uppercase tracking-[0.16em]"
              >
                View All Pricing
              </Link>
            </div>
          </div>
        </section>

        {/* Deliverables & Overview */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-3xl font-display uppercase text-brand-ink">What’s Included</h2>
            <p className="font-sans text-base text-brand-secondary leading-relaxed">{desc}</p>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map((feat, i) => (
              <div key={i} className="bg-brand-surface card-elevation-sm p-6 flex items-start gap-4">
                <span className="font-accent text-xs font-bold px-2 py-1 bg-brand-accent text-brand-ink border border-brand-ink shrink-0">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="font-sans text-base font-bold text-brand-ink">{feat}</h3>
                </div>
              </div>
            ))}
          </div>
        </section>

        <RelatedCaseStudies slugs={service.relatedWorkSlugs} heading="Proof of Work" />
        <RelatedServices slugs={service.relatedServiceSlugs} heading="Pair With" />
      </div>
    </div>
  );
}
