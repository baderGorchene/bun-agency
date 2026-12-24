import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { CASE_STUDIES, SERVICES } from '../data/site';
import { buildBreadcrumbSchema, buildCollectionPageSchema } from '../lib/schema';
import SeoHead from '../components/SeoHead';
import { RelatedServices } from '../components/RelatedLinks';
import { EASE_EXPO, staggerContainer, fadeUpItem } from '../lib/motion';

export default function Work() {
  const { t } = useTranslation();

  return (
    <div className="relative min-h-screen overflow-hidden">
      <SeoHead
        title="Selected Work & Case Studies | Aapit"
        description="Explore small business case studies from Aapit: print & brand kits, fast Shopify storefronts, AI search (AEO), and vertical launch videos."
        canonicalPath="/work"
        schema={[
          buildCollectionPageSchema(
            'Aapit Case Studies',
            'Selected creative and digital case studies for small businesses.',
            '/work',
            CASE_STUDIES.map((cs) => ({
              name: t(`home.featured.${cs.i18nKey}.title`),
              path: `/work/${cs.slug}`,
            }))
          ),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Work', path: '/work' },
          ]),
        ]}
      />

      <div className="max-w-7xl mx-auto px-6 py-20 md:py-28 md:px-12 relative z-10 space-y-20">
        <section className="pb-14 border-b-2 border-brand-ink">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: EASE_EXPO }}
          >
            <div className="flex items-center gap-3 mb-7">
              <span className="w-5 h-1.5 bg-brand-accent border border-brand-ink block" />
              <span className="font-accent text-xs font-bold uppercase tracking-[0.22em] text-brand-ink">
                {t('home.featured.label')}
              </span>
            </div>
            <h1 className="text-5xl md:text-[7rem] font-display uppercase text-brand-ink mb-6 leading-[0.9] tracking-tight">
              <span className="block">Selected</span>
              <span className="inline-flex items-baseline flex-wrap mt-2">
                <span className="bg-brand-accent text-brand-ink px-4 py-0.5 border-2 border-brand-ink inline-block">
                  Case Studies
                </span>
                <span
                  aria-hidden="true"
                  className="w-4 h-4 md:w-5 md:h-5 bg-brand-ink inline-block ms-2.5 shrink-0"
                />
              </span>
            </h1>
          </motion.div>
          <p className="font-sans text-lg md:text-2xl text-brand-secondary max-w-3xl border-s-4 border-brand-ink ps-6 py-1 leading-relaxed">
            Real outcomes across print, web development, short-form video, SEO, and AI search — built for small business teams.
          </p>
        </section>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-8%' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {CASE_STUDIES.map((cs) => (
            <motion.article key={cs.slug} variants={fadeUpItem} className="flex flex-col">
              <Link
                to={`/work/${cs.slug}`}
                className="bg-brand-surface card-elevation-md overflow-hidden flex flex-col flex-1 group transition-all duration-200 hover:-translate-y-1 hover:shadow-[8px_8px_0px_#0E0E11]"
              >
                <div className="aspect-[16/10] bg-brand-ink border-b-2 border-brand-ink overflow-hidden relative">
                  <img
                    src={cs.image}
                    alt={cs.imageAlt}
                    width={cs.width}
                    height={cs.height}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 block"
                  />
                  <span className="absolute top-3 start-3 px-2.5 py-1 bg-brand-accent text-brand-ink border border-brand-ink font-accent text-[10px] font-bold uppercase tracking-[0.14em]">
                    {t(`home.featured.${cs.i18nKey}.metric`)}
                  </span>
                </div>
                <div className="p-7 flex flex-col flex-1 justify-between gap-6">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-accent text-xs font-bold tracking-[0.18em] text-brand-ink">
                        {cs.num}
                      </span>
                      <span className="font-accent text-[11px] uppercase tracking-[0.14em] text-brand-secondary">
                        {t(`home.featured.${cs.i18nKey}.cat`)}
                      </span>
                    </div>
                    <h2 className="text-2xl font-display uppercase text-brand-ink mb-3">
                      {t(`home.featured.${cs.i18nKey}.title`)}
                    </h2>
                    <p className="font-sans text-sm text-brand-secondary leading-relaxed">
                      {t(`home.featured.${cs.i18nKey}.summary`)}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 font-accent text-xs font-bold uppercase tracking-[0.16em] text-brand-ink">
                    Read case study
                    <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">
                      arrow_forward
                    </span>
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </motion.div>

        <RelatedServices
          slugs={SERVICES.slice(0, 3).map((s) => s.slug)}
          heading="Explore Core Services"
        />

        <section className="p-10 md:p-14 bg-brand-ink text-white card-elevation-accent paper-ink-grain relative overflow-hidden">
          <div className="bg-grid-dark absolute inset-0 pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="max-w-xl">
              <h2 className="text-3xl md:text-5xl font-display uppercase mb-3">
                Want results like these?
              </h2>
              <p className="font-sans text-white/75 text-base">
                Pick a transparent package or tell us about your business and we will send a practical plan within 24 hours.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link to="/pricing" className="btn-outline border-white text-white hover:bg-brand-surface hover:text-brand-ink px-7 py-4 text-xs font-accent font-semibold uppercase tracking-[0.16em]">
                See Pricing
              </Link>
              <Link to="/contact" className="btn-lime-dark px-8 py-4 text-xs font-accent font-semibold uppercase tracking-[0.16em]">
                Start a Project
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
