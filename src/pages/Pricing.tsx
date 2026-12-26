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
import { MangaHead, PanelArt } from '../components/MangaParts';
import { EASE_EXPO, SPRING_PARALLAX } from '../lib/motion';

/** Drawing on each pack. */
const PLAN_ART = { launch: 'method-4', growth: 'video-creation', autopilot: 'automation' } as const;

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
    <div className="manga relative min-h-screen overflow-hidden">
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

      <MangaHead lines={[t('pricing.title1'), t('pricing.title2')]} desc={t('pricing.desc')} />

      <div className="max-w-7xl mx-auto px-6 pb-16 md:pb-24 md:px-12 relative z-10">
        <div className="plans mb-24">
          {plans.map((p) => (
            <article key={p.id} className={`plan ${p.highlight ? 'plan-hot' : ''}`}>
              <div className="plan-art"><PanelArt name={PLAN_ART[p.id]} loading="eager" /></div>
              <div className="plan-copy">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <h2>{p.title}</h2>
                  <span className="font-accent text-base font-bold">{t(`plan.${p.id}.time`)}</span>
                </div>
                <p className="plan-sub">{t(`plan.${p.id}.subtitle`)}</p>
                <p>
                  <span className="block">{t('ui.startingAt')}</span>
                  <span className="big-price">{formatPrice(PRICES[p.id], i18n.language).main}</span>
                  {MONTHLY.includes(p.id) && <span className="font-bold"> {t('ui.perMonth')}</span>}
                  <span className="block font-medium">{p.price.other}</span>
                </p>
                <button
                  type="button"
                  onClick={() => openModal({ title: p.title, price: `${t('ui.startingAt')} ${p.price.main}`, features: p.features })}
                  className={`w-full py-3.5 text-base font-bold ${p.highlight ? 'btn-lime-dark' : 'btn-invert'}`}
                >
                  {t('pricing.startProject')}
                </button>
                <ul className="ticks mt-2">
                  {p.features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>

        {/* One table with every price: easy to compare, and easy for search and AI tools to quote */}
        <section className="mb-24">
          <h2 className="text-3xl md:text-5xl font-display text-brand-ink mb-8">{t('pricing.tableTitle')}</h2>
          <div className="overflow-x-auto bg-white border-4 border-brand-ink">
            <table className="w-full text-start font-sans text-sm md:text-base">
              <thead className="bg-brand-ink text-white font-accent text-base">
                <tr>
                  {[t('ui.service'), t('pricing.tablePrice'), t('ui.timeline')].map((label) => (
                    <th key={label} scope="col" className="text-start p-4 md:px-6">{label}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-brand-ink">
                {SERVICES.map((s) => (
                  <tr key={s.slug}>
                    <th scope="row" className="text-start p-4 md:px-6 font-bold">
                      <Link to={`/services/${s.slug}`} className="hover:underline">{t(`svc.${s.slug}.title`)}</Link>
                    </th>
                    <td className="p-4 md:px-6">
                      <span className="whitespace-nowrap font-display text-2xl me-1">{priceOf(s.slug).main}</span>{' '}
                      <span className="whitespace-nowrap text-brand-secondary">{priceOf(s.slug).other}</span>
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
              <span className="inline-block px-3 py-1 bg-brand-accent text-brand-ink border border-brand-ink font-accent text-sm font-bold mb-4">
                {t('pricing.custom.eyebrow')}
              </span>
              <h2 className="text-3xl md:text-5xl font-display text-brand-ink mb-4">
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
                        <span className="font-accent text-sm font-bold block">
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
                src="/manga/mascot-peek-top.webp"
                alt=""
                aria-hidden="true"
                width={400}
                height={344}
                style={prefersReducedMotion ? undefined : { y: peekY }}
                className="absolute top-0 end-4 w-28 md:w-32 h-auto object-contain pointer-events-none select-none z-10 will-change-transform"
              />
              <div className="relative z-20">
                <span className="font-accent text-sm font-bold text-brand-secondary block mb-7 pe-28 max-w-[220px]">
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
                className={`btn-lime w-full py-5 text-sm font-accent font-semibold text-center relative z-20 ${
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
              <span className="inline-block px-3 py-1 bg-brand-accent text-brand-ink border border-brand-ink font-accent text-sm font-bold mb-6">
                {t('pricing.tailored.label')}
              </span>
              <h2 className="text-4xl md:text-6xl mb-6 font-display text-brand-ink">
                {t('pricing.tailored.title')}
              </h2>
              <p className="font-sans text-brand-secondary text-lg mb-10 max-w-xl leading-relaxed">
                {t('pricing.tailored.desc')}
              </p>
              <Link
                to="/contact?service=full-package"
                className="btn-lime px-10 py-5 text-sm font-accent font-semibold"
              >
                {t('pricing.tailored.btn')}
              </Link>
            </div>
          </div>
          <div className="flex-1 p-10 md:p-16 bg-brand-ink text-white relative overflow-hidden paper-ink-grain">
            <div className="bg-grid-dark absolute inset-0 pointer-events-none" />
            <div className="relative z-10">
              <h3 className="text-sm mb-8 font-accent font-bold text-brand-accent border-b border-white/15 pb-4">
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
