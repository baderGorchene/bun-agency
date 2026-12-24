import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { CASE_STUDIES, getCaseStudyBySlug } from '../data/site';
import { buildBreadcrumbSchema, buildCaseStudySchema } from '../lib/schema';
import { trackEvent } from '../lib/analytics';
import SeoHead from '../components/SeoHead';
import { RelatedCaseStudies, RelatedServices } from '../components/RelatedLinks';
import NotFound from './NotFound';
import { EASE_EXPO } from '../lib/motion';

export default function CaseStudyDetail() {
  const { slug } = useParams();
  const { t } = useTranslation();
  const study = getCaseStudyBySlug(slug);

  useEffect(() => {
    if (study) {
      trackEvent('case_study_view', { case_study_slug: study.slug });
    }
  }, [study]);

  if (!study) {
    return <NotFound />;
  }

  const title = t(`home.featured.${study.i18nKey}.title`);
  const category = t(`home.featured.${study.i18nKey}.cat`);
  const metric = t(`home.featured.${study.i18nKey}.metric`);
  const summary = t(`home.featured.${study.i18nKey}.summary`);
  const deliverables = [0, 1, 2].map((i) => t(`home.featured.${study.i18nKey}.d${i}`));
  const otherStudies = CASE_STUDIES.filter((c) => c.slug !== study.slug).map((c) => c.slug);

  return (
    <article className="relative min-h-screen overflow-hidden">
      <SeoHead
        title={study.seoTitle}
        description={study.seoDescription}
        canonicalPath={`/work/${study.slug}`}
        ogImage={study.image}
        ogType="article"
        schema={[
          buildCaseStudySchema(study, title, summary),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Work', path: '/work' },
            { name: title, path: `/work/${study.slug}` },
          ]),
        ]}
      />

      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 md:px-12 relative z-10 space-y-16">
        <nav aria-label="Breadcrumb" className="font-accent text-xs font-semibold uppercase tracking-[0.16em] text-brand-secondary flex items-center gap-2">
          <Link to="/" className="hover:text-brand-ink transition-colors">{t('nav.home')}</Link>
          <span aria-hidden="true">/</span>
          <Link to="/work" className="hover:text-brand-ink transition-colors">Work</Link>
          <span aria-hidden="true">/</span>
          <span className="text-brand-ink">{title}</span>
        </nav>

        <header className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b-2 border-brand-ink items-end">
          <motion.div
            className="lg:col-span-8"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_EXPO }}
          >
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="px-2.5 py-1 bg-brand-accent text-brand-ink border border-brand-ink font-accent text-xs font-bold tracking-[0.16em]">
                {study.num}
              </span>
              <span className="font-accent text-xs font-bold uppercase tracking-[0.18em] text-brand-secondary">
                {category} · {study.year}
              </span>
            </div>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-display uppercase text-brand-ink leading-[0.94] tracking-tight">
              {title}
            </h1>
          </motion.div>
          <div className="lg:col-span-4 bg-brand-ink text-white p-6 card-elevation-accent paper-ink-grain">
            <span className="font-accent text-[10px] font-bold uppercase tracking-[0.2em] text-brand-accent block mb-1">
              {t('caseStudy.outcome')}
            </span>
            <p className="text-2xl md:text-3xl font-display uppercase">{metric}</p>
          </div>
        </header>

        <div className="card-elevation-md overflow-hidden bg-brand-ink">
          <img
            src={study.image}
            alt={study.imageAlt}
            width={study.width}
            height={study.height}
            className="w-full h-auto max-h-[600px] object-cover block"
          />
        </div>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-3xl font-display uppercase text-brand-ink">Project Overview</h2>
            <p className="font-sans text-lg text-brand-ink leading-relaxed">{summary}</p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                to={`/contact?service=${study.contactParam}`}
                onClick={() => trackEvent('booking_click', { source: 'case_study', case_study: study.slug })}
                className="btn-lime px-8 py-4 text-xs font-accent font-semibold uppercase tracking-[0.18em]"
              >
                {t('caseStudy.cta')}
              </Link>
              <Link
                to={`/services/${study.serviceSlug}`}
                className="btn-outline px-7 py-4 text-xs font-accent font-semibold uppercase tracking-[0.16em]"
              >
                Explore Related Service
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-brand-surface card-elevation-sm p-8">
            <h2 className="font-accent text-xs font-bold uppercase tracking-[0.2em] text-brand-secondary mb-5">
              {t('caseStudy.deliverables')}
            </h2>
            <ul className="space-y-4">
              {deliverables.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 font-sans text-sm font-medium text-brand-ink">
                  <span className="w-2.5 h-2.5 bg-brand-accent border border-brand-ink mt-1 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <RelatedServices slugs={study.relatedServiceSlugs} heading="Services Used" />
        <RelatedCaseStudies slugs={otherStudies} heading="More Case Studies" />
      </div>
    </article>
  );
}
