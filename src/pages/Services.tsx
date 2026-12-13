import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Services() {
  const { t } = useTranslation();

  const services = [
    {
      slug: "websites",
      icon: "web",
      title: t('services.arr.0.title'),
      desc: t('services.arr.0.desc'),
      features: [
        t('services.arr.0.f0'),
        t('services.arr.0.f1'),
        t('services.arr.0.f2'),
        t('services.arr.0.f3')
      ]
    },
    {
      slug: "graphic-design",
      icon: "palette",
      title: t('services.arr.1.title'),
      desc: t('services.arr.1.desc'),
      features: [
        t('services.arr.1.f0'),
        t('services.arr.1.f1'),
        t('services.arr.1.f2'),
        t('services.arr.1.f3')
      ]
    },
    {
      slug: "video",
      icon: "movie",
      title: t('services.arr.2.title'),
      desc: t('services.arr.2.desc'),
      features: [
        t('services.arr.2.f0'),
        t('services.arr.2.f1'),
        t('services.arr.2.f2'),
        t('services.arr.2.f3')
      ]
    },
    {
      slug: "printing",
      icon: "print",
      title: t('services.arr.3.title'),
      desc: t('services.arr.3.desc'),
      features: [
        t('services.arr.3.f0'),
        t('services.arr.3.f1'),
        t('services.arr.3.f2'),
        t('services.arr.3.f3')
      ]
    },
    {
      slug: "seo",
      icon: "search",
      title: t('services.arr.4.title'),
      desc: t('services.arr.4.desc'),
      features: [
        t('services.arr.4.f0'),
        t('services.arr.4.f1'),
        t('services.arr.4.f2'),
        t('services.arr.4.f3')
      ]
    },
    {
      slug: "aeo",
      icon: "auto_awesome",
      title: t('services.arr.5.title'),
      desc: t('services.arr.5.desc'),
      features: [
        t('services.arr.5.f0'),
        t('services.arr.5.f1'),
        t('services.arr.5.f2'),
        t('services.arr.5.f3')
      ]
    }
  ];

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 py-20 md:py-28 md:px-12 relative z-10">
        <section className="mb-20 pb-14 border-b-2 border-brand-ink relative">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-3 mb-7">
              <span className="w-5 h-1.5 bg-brand-accent border border-brand-ink block" />
              <span className="font-accent text-xs font-bold uppercase tracking-[0.22em] text-brand-ink">
                {t('services.label')}
              </span>
            </div>
            <h1 className="text-5xl md:text-[7rem] font-display uppercase text-brand-ink mb-8 leading-[0.9] tracking-tight">
              <span className="block">{t('services.title1')}</span>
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-brand-ink border-2 border-brand-ink mb-24">
          {services.map((s, i) => (
            <motion.article
              key={s.slug}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              className="bg-brand-surface p-9 md:p-10 flex flex-col justify-between hover:bg-brand-bg transition-colors duration-300 group"
            >
              <div>
                <div className="flex justify-between items-start mb-10">
                  <div className="w-14 h-14 border-2 border-brand-ink bg-brand-bg flex items-center justify-center group-hover:bg-brand-accent transition-colors duration-300">
                    <span className="material-symbols-outlined text-3xl text-brand-ink">
                      {s.icon}
                    </span>
                  </div>
                  <span className="font-accent text-xs font-bold tracking-[0.16em] px-2.5 py-1 border border-brand-ink bg-brand-bg text-brand-ink group-hover:bg-brand-accent transition-colors duration-300">
                    0{i + 1}/
                  </span>
                </div>
                <h2 className="text-3xl font-display uppercase text-brand-ink mb-4">{s.title}</h2>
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

                <Link
                  to={`/contact?service=${s.slug}`}
                  className="inline-flex items-center gap-2 font-accent text-xs font-bold uppercase tracking-[0.16em] text-brand-ink border-b-2 border-brand-ink/30 hover:border-brand-ink pb-1 transition-colors"
                >
                  {t('services.requestService')}
                  <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        <section className="px-8 pt-10 md:px-14 md:pt-14 pb-0 relative overflow-hidden bg-brand-ink text-white border-2 border-brand-ink shadow-[8px_8px_0px_#F04422]">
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
              <div
                aria-hidden="true"
                className="absolute inset-x-3 bottom-0 top-6 bg-brand-accent poster-backdrop-shape z-0"
              />
              <img
                src="/mascot-paperplane.png"
                alt="Lapainit Mascot"
                className="relative z-10 w-48 md:w-60 h-auto object-contain block select-none pointer-events-none"
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
