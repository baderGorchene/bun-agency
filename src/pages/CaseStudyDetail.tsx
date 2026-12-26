import { useEffect } from 'react';
import { Link, useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { CASE_STUDIES } from '../data/site';
import { buildBreadcrumbSchema } from '../lib/schema';
import { trackEvent } from '../lib/analytics';
import SeoHead from '../components/SeoHead';
import { RelatedCaseStudies, RelatedServices } from '../components/RelatedLinks';
import NotFound from './NotFound';
import { ArtPanel, Crumbs, MangaHead, ServiceArt, taglineKey } from '../components/MangaParts';
import { withPhone } from '../lib/images';

export default function CaseStudyDetail() {
  const { slug } = useParams();
  const { t } = useTranslation();
  const study = CASE_STUDIES.find((c) => c.slug === slug);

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
  const summary = t(`home.featured.${study.i18nKey}.summary`);
  const deliverables = [0, 1, 2].map((i) => t(`home.featured.${study.i18nKey}.d${i}`));
  const otherStudies = CASE_STUDIES.filter((c) => c.slug !== study.slug).map((c) => c.slug);

  return (
    <article className="manga relative min-h-screen overflow-hidden">
      <SeoHead
        title={t(`home.featured.${study.i18nKey}.seoTitle`)}
        description={t(`home.featured.${study.i18nKey}.seoDesc`)}
        path={`/work/${study.slug}`}
        ogImage={study.image}
        schema={[
          buildBreadcrumbSchema([
            { name: t('nav.home'), path: '/' },
            { name: t('nav.work'), path: '/work' },
            { name: title, path: `/work/${study.slug}` },
          ]),
        ]}
      />

      <MangaHead
        label={<Crumbs section={t('nav.work')} to="/work" title={title} />}
        lines={[title]}
        desc={<><strong className="block">{t('work.concept')} · {category}</strong>{t('work.conceptNote')}</>}
      >
        <ArtPanel caption={t(taglineKey(study.serviceSlug))} className="manga-head-art"><ServiceArt slug={study.serviceSlug} loading="eager" /></ArtPanel>
      </MangaHead>

      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 md:px-12 relative z-10 space-y-16">
        <div className="card-elevation-md overflow-hidden bg-brand-ink">
          <img
            {...withPhone(study.image)}
            alt={t(`home.featured.${study.i18nKey}.alt`)}
            width={study.width}
            height={study.height}
            className="w-full h-auto max-h-[600px] object-cover block"
          />
        </div>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-3xl font-display uppercase text-brand-ink">{t('ui.overview')}</h2>
            <p className="font-sans text-lg text-brand-ink leading-relaxed">{summary}</p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                to={`/contact?service=${study.serviceSlug}`}
                onClick={() => trackEvent('booking_click', { source: 'case_study', case_study: study.slug })}
                className="btn-lime px-8 py-4 text-xs font-accent font-semibold uppercase tracking-[0.18em]"
              >
                {t('caseStudy.cta')}
              </Link>
              <Link
                to={`/services/${study.serviceSlug}`}
                className="btn-outline px-7 py-4 text-xs font-accent font-semibold uppercase tracking-[0.16em]"
              >
                {t('ui.relatedService')}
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

        <RelatedServices slugs={study.relatedServiceSlugs} heading={t('ui.servicesUsed')} />
        <RelatedCaseStudies slugs={otherStudies} heading={t('ui.moreWork')} />
      </div>
    </article>
  );
}
