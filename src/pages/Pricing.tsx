import { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useReducedMotion } from 'motion/react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import QuoteModal from '../components/QuoteModal';
import FaqSection from '../components/FaqSection';
import SeoHead from '../components/SeoHead';
import { PLANS, SERVICES } from '../data/site';
import { MONTHLY, PRICES, formatPrice, type PriceId } from '../data/prices';
import { buildBreadcrumbSchema, buildFaqSchema } from '../lib/schema';
import { EASE_EXPO, SPRING_PARALLAX, staggerContainer, fadeUpItem } from '../lib/motion';

export default function Pricing() {
  const { t, i18n } = useTranslation();
  const [selectedFeatures, setSelectedFeatures] = useState<PriceId[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activePlan, setActivePlan] = useState<{ title: string; price?: string; features?: string[] }>({ title: '' });
  const prefersReducedMotion = useReducedMotion();

  const customRef = useRef<HTMLElement>(null);
  const { scrollYProgress: customScroll } = useScroll({
    target: customRef,
    offset: ['start end', 'center center'],
  });
  const peekY = useSpring(useTransform(customScroll, [0, 1], [-48, 0]), SPRING_PARALLAX);

  /** Main currency first for the language, with "/month" where it applies. */
  const priceOf = (id: PriceId) => {
    const { main, other } = formatPrice(PRICES[id], i18n.language);
    const suffix = MONTHLY.includes(id) ? t('ui.perMonth') : '';
    return { main: main + suffix, other: other + suffix };
  };

  const total = formatPrice(
    [0, 1].map((currency) => selectedFeatures.reduce((sum, id) => sum + PRICES[id][currency], 0)),
    i18n.language
  );

  const openModal = (plan: typeof activePlan) => {
    setActivePlan(plan);
    setIsModalOpen(true);
  };

  const toggleFeature = (id: PriceId) => {
    setSelectedFeatures(prev =>
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  const plans = PLANS.map((id) => ({
    id,
    title: t(`plan.${id}.title`),
    price: priceOf(id),
    features: [0, 1, 2, 3].map((i) => t(`plan.${id}.f${i}`)),
    highlight: id === 'growth',
  }));

  const faqItems = [0, 1, 2, 3, 4, 5].map((i) => ({ q: t(`faq.items.${i}.q`), a: t(`faq.items.${i}.a`) }));

  return (
    <div className="relative min-h-screen overflow-hidden">
      <SeoHead
        title={t('seo.pricing.title')}
        description={t('seo.pricing.desc')}
        path="/pricing"
        schema={[
          buildFaqSchema(faqItems),
          buildBreadcrumbSchema([
            { name: t('nav.home'), path: '/' },
            { name: t('nav.pricing'), path: '/pricing' },
          ]),
        ]}
      />
      <QuoteModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        planDetails={activePlan}
      />

      <div className="max-w-7xl mx-auto px-6 py-20 md:py-28 md:px-12 relative z-10">
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-20 pb-14 border-b-2 border-brand-ink">
          <div className="md:col-span-8">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: EASE_EXPO }}
            >
              <div className="flex items-center gap-3 mb-7">
                <span className="w-5 h-1.5 bg-brand-accent border border-brand-ink block" />
                <span className="font-accent text-xs font-bold uppercase tracking-[0.22em] text-brand-ink">
                  {t('pricing.label')}
                </span>
              </div>
              <h1 className="text-5xl md:text-7xl lg:text-[5.4rem] font-display uppercase text-brand-ink leading-[0.9] tracking-tight">
                <span className="block">{t('pricing.title1')}</span>{' '}
                <span className="inline-flex items-baseline flex-wrap mt-2">
                  <span className="bg-brand-accent text-brand-ink px-4 py-0.5 border-2 border-brand-ink inline-block">
                    {t('pricing.title2')}
                  </span>
                  <span
                    aria-hidden="true"
                    className="w-4 h-4 md:w-5 md:h-5 bg-brand-ink inline-block ms-2.5 shrink-0"
                  />
                </span>
              </h1>
            </motion.div>
          </div>
          <div className="md:col-span-4 flex flex-col justify-end">
            <p className="font-sans text-lg md:text-xl text-brand-secondary border-s-4 border-brand-ink ps-6 py-1 leading-relaxed">
              {t('pricing.desc')}
            </p>
          </div>
        </section>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-8%' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24"
        >
          {plans.map((p) => (
            <motion.div
              key={p.id}
              variants={fadeUpItem}
              className={`p-9 md:p-10 flex flex-col group transition-transform duration-200 hover:-translate-y-1 relative overflow-hidden ${
                p.highlight
                  ? 'bg-brand-ink text-white card-elevation-accent paper-ink-grain'
                  : 'bg-brand-surface text-brand-ink card-elevation-md'
              }`}
            >
              {p.highlight && <div className="bg-grid-dark absolute inset-0 pointer-events-none" />}
              <div className="relative z-10 h-full flex flex-col">
                <div className={`mb-8 border-b pb-8 ${p.highlight ? 'border-white/15' : 'border-brand-ink/15'}`}>
                  <div className="flex justify-between items-center mb-6 gap-2">
                    <span
                      className={`font-accent text-[10px] uppercase tracking-[0.18em] font-bold border px-3 py-1.5 inline-block ${
                        p.highlight
                          ? 'border-brand-accent bg-brand-accent text-brand-ink'
                          : 'border-brand-ink text-brand-ink bg-brand-bg'
                      }`}
                    >
                      {t(`plan.${p.id}.tier`)}
                    </span>
                    <span className={`font-accent text-[11px] font-bold uppercase tracking-[0.12em] px-2.5 py-1 border ${
                      p.highlight ? 'border-white/25 text-brand-accent' : 'border-brand-ink/25 text-brand-ink bg-brand-bg'
                    }`}>
                      {t(`plan.${p.id}.time`)}
                    </span>
                  </div>

                  <h2 className="text-3xl md:text-4xl mb-4 font-display uppercase tracking-tight">{p.title}</h2>

                  <div className="mb-4">
                    <span className={`font-accent text-[10px] uppercase tracking-[0.16em] block mb-1 ${p.highlight ? 'text-white/60' : 'text-brand-secondary'}`}>
                      {t('ui.startingAt')}
                    </span>
                    <div className={`text-3xl md:text-4xl font-display ${p.highlight ? 'text-brand-accent' : 'text-brand-ink'}`}>
                      {p.price.main}
                    </div>
                    <span className={`font-sans text-sm ${p.highlight ? 'text-white/75' : 'text-brand-secondary'}`}>
                      {p.price.other}
                    </span>
                  </div>

                  <p className={`font-sans text-sm ${p.highlight ? 'text-white/75' : 'text-brand-secondary'}`}>
                    {t(`plan.${p.id}.subtitle`)}
                  </p>
                </div>

                <ul className="flex-grow flex flex-col gap-3.5 mb-10">
                  {p.features.map((f, fi) => (
                    <li key={fi} className="flex items-start gap-3 font-sans text-sm font-medium leading-relaxed">
                      <span
                        className={`w-2 h-2 mt-1.5 shrink-0 ${
                          p.highlight ? 'bg-brand-accent' : 'bg-brand-accent border border-brand-ink'
                        }`}
                      />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => openModal({ title: p.title, price: `${t('ui.startingAt')} ${p.price.main}`, features: p.features })}
                  className={`w-full py-4 text-xs font-accent font-semibold uppercase tracking-[0.2em] text-center ${
                    p.highlight ? 'btn-lime-dark' : 'btn-invert'
                  }`}
                >
                  {t('pricing.startProject')}
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* One table with every price: easy to compare, and easy for search and AI tools to quote */}
        <section className="mb-24">
          <h2 className="text-3xl md:text-5xl font-display uppercase text-brand-ink mb-8">{t('pricing.tableTitle')}</h2>
          <div className="overflow-x-auto bg-brand-surface card-elevation-sm">
            <table className="w-full text-start font-sans text-sm md:text-base">
              <thead className="bg-brand-ink text-white font-accent text-xs uppercase tracking-[0.14em]">
                <tr>
                  {[t('ui.service'), t('pricing.tablePrice'), t('ui.timeline')].map((label) => (
                    <th key={label} scope="col" className="text-start p-4 md:px-6">{label}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-ink/15">
                {SERVICES.map((s) => (
                  <tr key={s.slug}>
                    <th scope="row" className="text-start p-4 md:px-6 font-bold">
                      <Link to={`/services/${s.slug}`} className="hover:underline">{t(`svc.${s.slug}.title`)}</Link>
                    </th>
                    <td className="p-4 md:px-6">
                      <span className="whitespace-nowrap font-bold">{priceOf(s.slug).main}</span>{' '}
                      <span className="whitespace-nowrap text-brand-secondary">({priceOf(s.slug).other})</span>
                    </td>
                    <td className="p-4 md:px-6 text-brand-secondary">{t(`svc.${s.slug}.time`)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="font-sans text-sm text-brand-secondary mt-4">{t('pricing.taxNote')}</p>
        </section>

        {/* Interactive Custom Plan with scroll-linked peeking mascot */}
        <section ref={customRef} className="mb-24 bg-brand-surface overflow-hidden relative card-elevation-md">
          <div className="relative z-10 flex flex-col lg:flex-row">
            <div className="flex-1 p-9 md:p-14 border-b-2 lg:border-b-0 lg:border-e-2 border-brand-ink">
              <span className="inline-block px-3 py-1 bg-brand-accent text-brand-ink border border-brand-ink font-accent text-[10px] font-bold uppercase tracking-[0.2em] mb-4">
                {t('pricing.custom.eyebrow')}
              </span>
              <h2 className="text-3xl md:text-5xl font-display uppercase text-brand-ink mb-4">
                {t('pricing.custom.title')}
              </h2>
              <p className="font-sans text-brand-secondary text-base mb-9">
                {t('pricing.custom.subtitle')}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {SERVICES.map(({ slug }) => {
                  const selected = selectedFeatures.includes(slug);
                  return (
                    <motion.button
                      type="button"
                      key={slug}
                      aria-pressed={selected}
                      onClick={() => toggleFeature(slug)}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                      className={`flex items-center justify-between p-5 border-2 text-start transition-all duration-200 group ${
                        selected
                          ? 'bg-brand-ink border-brand-ink text-white shadow-[3px_3px_0px_#F04422]'
                          : 'bg-brand-bg border-brand-ink/20 hover:border-brand-ink text-brand-ink'
                      }`}
                    >
                      <div>
                        <span className="font-accent text-xs font-bold uppercase tracking-wider block">
                          {t(`svc.${slug}.title`)}
                        </span>
                        <span className={`font-sans text-xs mt-1 block ${selected ? 'text-brand-accent font-semibold' : 'text-brand-secondary'}`}>
                          {priceOf(slug).main}
                        </span>
                      </div>
                      <div
                        className={`w-5 h-5 border border-brand-ink flex items-center justify-center shrink-0 transition-colors duration-200 ${
                          selected
                            ? 'bg-brand-accent text-brand-ink'
                            : 'bg-brand-surface'
                        }`}
                      >
                        {selected && (
                          <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-xs font-bold">
                            ✓
                          </motion.span>
                        )}
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <div className="lg:w-[390px] p-9 md:p-14 bg-brand-bg flex flex-col justify-between relative overflow-hidden">
              <motion.img
                src="/mascot-peek-top.png"
                alt=""
                aria-hidden="true"
                width={400}
                height={344}
                style={prefersReducedMotion ? undefined : { y: peekY }}
                className="absolute top-0 end-4 w-28 md:w-32 h-auto object-contain pointer-events-none select-none z-10 will-change-transform"
              />
              <div className="relative z-20">
                <span className="font-accent text-xs font-bold uppercase tracking-[0.2em] text-brand-secondary block mb-7 pe-28 max-w-[220px]">
                  {t('pricing.custom.total')}
                </span>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={total.main}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.2, ease: EASE_EXPO }}
                    className="text-5xl font-display tabular-nums text-brand-ink mb-4"
                  >
                    {total.main}
                    <span className="block font-sans text-base text-brand-secondary mt-2">{total.other}</span>
                  </motion.div>
                </AnimatePresence>
                <p className="font-sans text-brand-secondary text-sm mb-10">
                  {t('pricing.custom.disclaimer')}
                </p>
              </div>

              <button
                type="button"
                disabled={selectedFeatures.length === 0}
                onClick={() =>
                  openModal({
                    title: t('pricing.custom.title'),
                    price: `${total.main} (${total.other})`,
                    features: selectedFeatures.map((id) => t(`svc.${id}.title`)),
                  })
                }
                className={`btn-lime w-full py-5 text-xs font-accent font-semibold uppercase tracking-[0.18em] text-center relative z-20 ${
                  selectedFeatures.length === 0 ? 'opacity-45 pointer-events-none' : ''
                }`}
              >
                {t('pricing.custom.contact')}
              </button>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <div className="mb-24">
          <FaqSection items={faqItems} />
        </div>

        {/* Tailored Solution */}
        <section className="flex flex-col lg:flex-row bg-brand-surface overflow-hidden card-elevation-md">
          <div className="flex-[1.5] p-10 md:p-16 relative">
            <div className="relative z-10">
              <span className="inline-block px-3 py-1 bg-brand-accent text-brand-ink border border-brand-ink font-accent text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
                {t('pricing.tailored.label')}
              </span>
              <h2 className="text-4xl md:text-6xl mb-6 font-display uppercase text-brand-ink">
                {t('pricing.tailored.title')}
              </h2>
              <p className="font-sans text-brand-secondary text-lg mb-10 max-w-xl leading-relaxed">
                {t('pricing.tailored.desc')}
              </p>
              <Link
                to="/contact?service=full-package"
                className="btn-lime px-10 py-5 text-xs font-accent font-semibold uppercase tracking-[0.18em]"
              >
                {t('pricing.tailored.btn')}
              </Link>
            </div>
          </div>
          <div className="flex-1 p-10 md:p-16 bg-brand-ink text-white relative overflow-hidden paper-ink-grain">
            <div className="bg-grid-dark absolute inset-0 pointer-events-none" />
            <div className="relative z-10">
              <h3 className="text-sm mb-8 font-accent font-bold uppercase tracking-[0.2em] text-brand-accent border-b border-white/15 pb-4">
                {t('pricing.advanced.title')}
              </h3>
              <ul className="flex flex-col gap-5">
                {[
                  t('pricing.advanced.c1'),
                  t('pricing.advanced.c2'),
                  t('pricing.advanced.c3'),
                  t('pricing.advanced.c4')
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-4 font-sans font-semibold text-sm">
                    <span className="w-2 h-2 bg-brand-accent shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
