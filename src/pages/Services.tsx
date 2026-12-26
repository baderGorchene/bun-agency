import { motion } from 'motion/react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import SeoHead from '../components/SeoHead';
import { RelatedCaseStudies } from '../components/RelatedLinks';
import { CASE_STUDIES, SERVICES } from '../data/site';
import { MONTHLY, PRICES, formatPrice } from '../data/prices';
import { buildBreadcrumbSchema, buildCollectionPageSchema } from '../lib/schema';
import { ArtPanel, MangaCta, MangaHead, PanelArt, WebsiteBoard } from '../components/MangaParts';
import { staggerContainer, fadeUpItem } from '../lib/motion';

export default function Services() {
  const { t, i18n } = useTranslation();

  const services = SERVICES.map((s) => ({
    ...s,
    title: t(`svc.${s.slug}.title`),
    desc: t(`svc.${s.slug}.desc`),
    features: [0, 1, 2, 3].map((fi) => t(`svc.${s.slug}.f${fi}`)),
    price: formatPrice(PRICES[s.slug], i18n.language).main + (MONTHLY.includes(s.slug) ? t('ui.perMonth') : ''),
  }));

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
            services.map((s) => ({ name: s.title, path: `/services/${s.slug}` }))
          ),
          buildBreadcrumbSchema([
            { name: t('nav.home'), path: '/' },
            { name: t('nav.services'), path: '/services' },
          ]),
        ]}
      />
      <MangaHead page="services" label={t('services.label')}>
        <div className="manga-head-figure">
          <img src="/manga/heroine-arrives.webp" alt={t('ui.mascotAlt')} width={760} height={932} />
        </div>
      </MangaHead>

      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 md:px-12 relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-8%' }}
          className="manga-grid mb-24"
        >
          {services.map((s, i) => (
            <motion.article
              key={s.slug}
              variants={fadeUpItem}
              className="manga-card group"
            >
              <ArtPanel caption={t(s.slug === 'websites' ? 'home.site.title' : `home.tech.${s.slug}`)}>
                {s.slug === 'websites' ? <div className="fill-burst absolute inset-0"><WebsiteBoard /></div> : <PanelArt name={s.slug} />}
                <span aria-hidden="true" className="step-number">{i + 1}</span>
              </ArtPanel>

              <div>
                <h2 className="text-2xl font-display uppercase text-brand-ink mb-2">{s.title}</h2>
                <p className="font-accent text-sm font-bold text-brand-ink mb-3">
                  {t('ui.startingAt')} {s.price}
                </p>
                <p className="font-sans text-brand-secondary mb-6 leading-relaxed">{s.desc}</p>
              </div>

              <div>
                <ul className="grid sm:grid-cols-2 gap-x-5 gap-y-2.5 border-t-2 border-brand-ink pt-5 mb-6">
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

        <MangaCta
          title={`${t('services.cta_title1')} ${t('services.cta_title2')}`}
          text={t('services.cta_desc')}
          art={<img src="/mascot-paperplane.png" alt="" width={520} height={576} loading="lazy" className="manga-cta-art" />}
        >
          <Link to="/contact" className="btn-lime px-7 py-4 text-sm font-bold">{t('services.cta_btn')}</Link>
        </MangaCta>

        <div className="mt-20">
          <RelatedCaseStudies slugs={CASE_STUDIES.map((c) => c.slug)} heading={t('ui.seeWork')} />
        </div>
      </div>
    </div>
  );
}
