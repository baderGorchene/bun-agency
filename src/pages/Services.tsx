import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'motion/react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import SeoHead from '../components/SeoHead';
import { RelatedCaseStudies } from '../components/RelatedLinks';
import { CASE_STUDIES, SERVICES } from '../data/site';
import { MONTHLY, PRICES, formatPrice } from '../data/prices';
import { buildBreadcrumbSchema, buildCollectionPageSchema } from '../lib/schema';
import { EASE_EXPO, SPRING_PARALLAX, staggerContainer, fadeUpItem } from '../lib/motion';

export default function Services() {
  const { t, i18n } = useTranslation();
  const prefersReducedMotion = useReducedMotion();
  const ctaRef = useRef<HTMLElement>(null);

  const { scrollYProgress: ctaScroll } = useScroll({
    target: ctaRef,
    offset: ['start end', 'end start'],
  });

  const backdropY = useSpring(useTransform(ctaScroll, [0, 1], [24, -24]), SPRING_PARALLAX);
  const mascotY = useSpring(useTransform(ctaScroll, [0, 1], [12, -12]), SPRING_PARALLAX);

  const services = SERVICES.map((s) => ({
    ...s,
    title: t(`svc.${s.slug}.title`),
    desc: t(`svc.${s.slug}.desc`),
    features: [0, 1, 2, 3].map((fi) => t(`svc.${s.slug}.f${fi}`)),
    price: formatPrice(PRICES[s.slug], i18n.language).main + (MONTHLY.includes(s.slug) ? t('ui.perMonth') : ''),
  }));

  return (
    <div className="relative min-h-screen overflow-hidden">
      <SeoHead
        title={t('seo.services.title')}
        description={t('seo.services.desc')}
        path="/services"
        schema={[
          buildCollectionPageSchema(
            t('nav.services'),
            t('services.desc'),
            '/services',
            services.map((s) => ({ name: s.title, path: `/services/${s.slug}` }))
          ),
          buildBreadcrumbSchema([
            { name: t('nav.home'), path: '/' },
            { name: t('nav.services'), path: '/services' },
          ]),
        ]}
      />
      <div className="max-w-7xl mx-auto px-6 py-20 md:py-28 md:px-12 relative z-10">
        <section className="mb-20 pb-14 border-b-2 border-brand-ink relative">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE_EXPO }}
          >
            <div className="flex items-center gap-3 mb-7">
              <span className="w-5 h-1.5 bg-brand-accent border border-brand-ink block" />
              <span className="font-accent text-xs font-bold uppercase tracking-[0.22em] text-brand-ink">
                {t('services.label')}
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-[6rem] font-display uppercase text-brand-ink mb-8 leading-[0.9] tracking-tight">
              <span className="block">{t('services.title1')}</span>{' '}
              <span className="inline-flex items-baseline flex-wrap mt-2">
                <span className="bg-brand-accent text-brand-ink px-4 py-0.5 border-2 border-brand-ink inline-block">
                  {t('services.title2')}
                </span>
                <span
                  aria-hidden="true"
                  className="w-4 h-4 md:w-5 md:h-5 bg-brand-ink inline-block ms-2.5 shrink-0"
                />
              </span>
            </h1>
          </motion.div>
          <p className="font-sans text-lg md:text-2xl text-brand-secondary max-w-3xl border-s-4 border-brand-ink ps-6 py-1 leading-relaxed">
            {t('services.desc')}
          </p>
        </section>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-8%' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-brand-ink border-2 border-brand-ink mb-24 card-elevation-sm"
        >
          {services.map((s, i) => (
            <motion.article
              key={s.slug}
              variants={fadeUpItem}
              className="bg-brand-surface p-7 flex flex-col justify-between hover:bg-brand-bg transition-colors duration-300 group relative overflow-hidden"
            >
              {/* Top vermilion sweep bar */}
              <span
                aria-hidden="true"
                className="absolute top-0 inset-x-0 h-[3px] bg-brand-accent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
              />

              <div>
                <div className="flex justify-between items-start mb-10">
                  <div className="w-14 h-14 border-2 border-brand-ink bg-brand-bg flex items-center justify-center group-hover:bg-brand-accent group-hover:shadow-[3px_3px_0px_#0E0E11] group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200">
                    <span className="material-symbols-outlined text-3xl text-brand-ink">
                      {s.icon}
                    </span>
                  </div>
                  <span className="font-accent text-xs font-bold tracking-[0.16em] px-2.5 py-1 border border-brand-ink bg-brand-bg text-brand-ink group-hover:bg-brand-accent transition-colors duration-200">
                    0{i + 1}/
                  </span>
                </div>
                <h2 className="text-2xl font-display uppercase text-brand-ink mb-2">{s.title}</h2>
                <p className="font-accent text-xs font-bold text-brand-ink mb-4">
                  {t('ui.startingAt')} {s.price}
                </p>
                <p className="font-sans text-brand-secondary mb-8 text-sm leading-relaxed">{s.desc}</p>
              </div>

              <div>
                <ul className="space-y-3 border-t border-brand-ink/15 pt-6 mb-7">
                  {s.features.map((f, fi) => (
                    <li key={fi} className="flex items-center gap-3 font-sans text-sm font-medium text-brand-ink/85">
                      <span className="w-2 h-2 bg-brand-accent border border-brand-ink shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-5">
                  <Link
                    to={`/services/${s.slug}`}
                    className="inline-flex items-center gap-2 font-accent text-xs font-bold uppercase tracking-[0.16em] text-brand-ink border-b-2 border-brand-ink/30 hover:border-brand-ink pb-1 transition-colors"
                  >
                    {t('ui.learnMore')}
                    <span className="material-symbols-outlined rtl:-scale-x-100 text-sm transition-transform group-hover:translate-x-1" aria-hidden="true">
                      arrow_forward
                    </span>
                  </Link>
                  <Link
                    to={`/contact?service=${s.slug}`}
                    className="font-accent text-xs font-semibold uppercase tracking-[0.14em] text-brand-secondary hover:text-brand-ink transition-colors"
                  >
                    {t('services.requestService')}
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <section
          ref={ctaRef}
          className="px-8 pt-10 md:px-14 md:pt-14 pb-0 relative overflow-hidden bg-brand-ink text-white card-elevation-accent paper-ink-grain"
        >
          <div className="bg-grid-dark absolute inset-0 pointer-events-none" />
          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-10">
            <div className="max-w-2xl pb-10 md:pb-14">
              <h2 className="text-4xl md:text-6xl mb-4 font-display uppercase leading-[0.95]">
                {t('services.cta_title1')}{' '}
                <span className="text-brand-accent">{t('services.cta_title2')}</span>
              </h2>
              <p className="font-sans text-white/75 text-base md:text-lg mb-8">
                {t('services.cta_desc')}
              </p>
              <Link
                to="/contact"
                className="btn-lime-dark px-10 py-5 font-accent font-semibold uppercase tracking-[0.18em] text-xs shrink-0"
              >
                {t('services.cta_btn')}
              </Link>
            </div>

            <div className="relative flex items-end justify-center self-center lg:self-end shrink-0">
              <motion.div
                aria-hidden="true"
                style={prefersReducedMotion ? undefined : { y: backdropY }}
                className="absolute inset-x-3 bottom-0 top-6 bg-brand-accent poster-backdrop-shape z-0 will-change-transform"
              />
              <motion.img
                src="/mascot-paperplane.png"
                alt=""
                width={520}
                height={576}
                style={prefersReducedMotion ? undefined : { y: mascotY }}
                className="relative z-10 w-48 md:w-60 h-auto object-contain block select-none pointer-events-none will-change-transform"
              />
            </div>
          </div>
        </section>

        <div className="mt-20">
          <RelatedCaseStudies slugs={CASE_STUDIES.map((c) => c.slug)} heading={t('ui.seeWork')} />
        </div>
      </div>
    </div>
  );
}
