import { motion } from 'motion/react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import SeoHead from '../components/SeoHead';
import { SERVICES } from '../data/site';
import { PRICES, formatPrice } from '../data/prices';
import { buildBreadcrumbSchema, buildCollectionPageSchema } from '../lib/schema';
import { MangaCta, MangaHead, PanelArt, ServiceCard } from '../components/MangaParts';
import { staggerContainer, fadeUpItem } from '../lib/motion';
import { withPhone } from '../lib/images';

export default function Services() {
  const { t, i18n } = useTranslation();

  const [lead, ...others] = SERVICES;

  return (
    <div className="manga relative min-h-screen overflow-hidden">
      <SeoHead
        title={t('seo.services.title')}
        description={t('seo.services.desc')}
        path="/services"
        schema={[
          buildCollectionPageSchema(
            t('nav.services'),
            t('services.desc'),
            '/services',
            SERVICES.map((s) => ({ name: t(`svc.${s.slug}.title`), path: `/services/${s.slug}` }))
          ),
          buildBreadcrumbSchema([
            { name: t('nav.home'), path: '/' },
            { name: t('nav.services'), path: '/services' },
          ]),
        ]}
      />
      <MangaHead lines={[t('services.title1'), t('services.title2')]} desc={t('services.desc')}>
        <div className="manga-head-figure">
          <img {...withPhone('/manga/heroine-arrives.webp')} alt={t('ui.mascotAlt')} width={760} height={932} />
        </div>
      </MangaHead>

      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 md:px-12 relative z-10">
        <article className="lead-service mb-6">
          <div className="lead-art"><PanelArt name={lead.slug} /></div>
          <div className="lead-copy">
            <h2>{t(`svc.${lead.slug}.title`)}</h2>
            <p>{t(`svc.${lead.slug}.desc`)}</p>
            <p>
              <span className="block text-base">{t('ui.startingAt')}</span>
              <span className="big-price">{formatPrice(PRICES[lead.slug], i18n.language).main}</span>
            </p>
            <ul className="ticks">
              {[0, 1, 2, 3].map((i) => <li key={i}>{t(`svc.${lead.slug}.f${i}`)}</li>)}
            </ul>
            <Link to={`/services/${lead.slug}`} className="btn-lime-dark gap-2.5 px-7 py-3.5 font-bold">
              {t('ui.learnMore')}
              <span className="material-symbols-outlined rtl:-scale-x-100 text-xl" aria-hidden="true">arrow_forward</span>
            </Link>
          </div>
          <span aria-hidden="true" className="page-number">1</span>
        </article>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-8%' }}
          className="manga-grid"
        >
          {others.map((s, i) => (
            <motion.div key={s.slug} variants={fadeUpItem}><ServiceCard slug={s.slug} page={i + 2} /></motion.div>
          ))}
        </motion.div>
        <p className="font-sans mt-6 mb-20">{t('pricing.taxNote')}</p>

        <MangaCta
          title={`${t('services.cta_title1')} ${t('services.cta_title2')}`}
          text={t('services.cta_desc')}
          art={<img src="/manga/mascot-paperplane.webp" alt="" width={520} height={576} loading="lazy" className="manga-cta-art" />}
        >
          <Link to="/contact" className="btn-lime px-7 py-4 text-sm font-bold">{t('services.cta_btn')}</Link>
        </MangaCta>
      </div>
    </div>
  );
}
