import { Link } from 'react-router';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { CASE_STUDIES, SERVICES } from '../data/site';
import { buildBreadcrumbSchema, buildCollectionPageSchema } from '../lib/schema';
import SeoHead from '../components/SeoHead';
import { RelatedServices } from '../components/RelatedLinks';
import { ArtPanel, MangaCta, MangaHead, PanelArt } from '../components/MangaParts';
import { staggerContainer, fadeUpItem } from '../lib/motion';
import { withPhone } from '../lib/images';

export default function Work() {
  const { t } = useTranslation();

  return (
    <div className="manga relative min-h-screen overflow-hidden">
      <SeoHead
        title={t('seo.work.title')}
        description={t('seo.work.desc')}
        path="/work"
        schema={[
          buildCollectionPageSchema(
            t('home.featured.label'),
            t('work.desc'),
            '/work',
            CASE_STUDIES.map((cs) => ({ name: t(`home.featured.${cs.i18nKey}.title`), path: `/work/${cs.slug}` }))
          ),
          buildBreadcrumbSchema([
            { name: t('nav.home'), path: '/' },
            { name: t('nav.work'), path: '/work' },
          ]),
        ]}
      />

      <MangaHead lines={[t('work.title1'), t('work.title2')]} desc={t('work.desc')} label={t('home.featured.label')}>
        <ArtPanel caption={t('home.method.3')} className="manga-head-art"><PanelArt name="method-3" loading="eager" /></ArtPanel>
      </MangaHead>

      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 md:px-12 relative z-10 space-y-20">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-8%' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {CASE_STUDIES.map((cs) => (
            <motion.article key={cs.slug} variants={fadeUpItem} className="flex flex-col md:first:col-span-2">
              <Link
                to={`/work/${cs.slug}`}
                className="manga-card group flex-1"
              >
                <ArtPanel className="concept-art">
                  <img {...withPhone(cs.image)} alt={t(`home.featured.${cs.i18nKey}.alt`)} width={cs.width} height={cs.height} className="panel-art" />
                  <span className="manga-tag absolute top-4 start-4">{t('work.concept')}</span>
                </ArtPanel>
                <div className="flex flex-col flex-1 justify-between gap-6">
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
                    {t('ui.readConcept')}
                    <span className="material-symbols-outlined rtl:-scale-x-100 text-sm transition-transform group-hover:translate-x-1" aria-hidden="true">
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
          heading={t('nav.services')}
        />

        <MangaCta
          title={t('work.ctaTitle')}
          text={t('work.ctaDesc')}
          art={<img {...withPhone('/manga/owner-worried.webp')} alt="" width={720} height={854} loading="lazy" className="manga-cta-art" />}
        >
          <Link to="/contact" className="btn-lime px-7 py-4 text-sm font-bold">{t('nav.startProject')}</Link>
          <Link to="/pricing" className="btn-outline px-7 py-4 text-sm font-bold">{t('nav.pricing')}</Link>
        </MangaCta>
      </div>
    </div>
  );
}
