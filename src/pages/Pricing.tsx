import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import QuoteModal from '../components/QuoteModal';
import FaqSection from '../components/FaqSection';

const CUSTOM_FEATURE_DEFS = [
  { id: 'websites', price: 2400, key: 'pricing.custom.features.websites' },
  { id: 'graphicDesign', price: 1200, key: 'pricing.custom.features.graphicDesign' },
  { id: 'video', price: 1500, key: 'pricing.custom.features.video' },
  { id: 'printing', price: 850, key: 'pricing.custom.features.printing' },
  { id: 'seo', price: 950, key: 'pricing.custom.features.seo' },
  { id: 'aeo', price: 1100, key: 'pricing.custom.features.aeo' }
] as const;

export default function Pricing() {
  const { t } = useTranslation();
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activePlan, setActivePlan] = useState<{ title: string; price?: number; priceLabel?: string; features?: string[] }>({ title: '' });

  const customFeatures = useMemo(
    () => CUSTOM_FEATURE_DEFS.map(f => ({ id: f.id, price: f.price, label: t(f.key) })),
    [t]
  );

  const totalPrice = useMemo(() => {
    return selectedFeatures.reduce((acc, id) => {
      const feature = CUSTOM_FEATURE_DEFS.find(f => f.id === id);
      return acc + (feature?.price || 0);
    }, 0);
  }, [selectedFeatures]);

  const openModal = (plan: { title: string; price?: number; priceLabel?: string; features?: string[] }) => {
    setActivePlan(plan);
    setIsModalOpen(true);
  };

  const toggleFeature = (id: string) => {
    setSelectedFeatures(prev =>
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  const pricing = [
    {
      tier: t('pricing.arr.0.tier'),
      title: t('pricing.arr.0.title'),
      subtitle: t('pricing.arr.0.subtitle'),
      startingLabel: t('pricing.arr.0.startingLabel'),
      price: t('pricing.arr.0.price'),
      timeline: t('pricing.arr.0.timeline'),
      features: [
        t('pricing.arr.0.f0'),
        t('pricing.arr.0.f1'),
        t('pricing.arr.0.f2'),
        t('pricing.arr.0.f3')
      ]
    },
    {
      tier: t('pricing.arr.1.tier'),
      title: t('pricing.arr.1.title'),
      subtitle: t('pricing.arr.1.subtitle'),
      startingLabel: t('pricing.arr.1.startingLabel'),
      price: t('pricing.arr.1.price'),
      timeline: t('pricing.arr.1.timeline'),
      features: [
        t('pricing.arr.1.f0'),
        t('pricing.arr.1.f1'),
        t('pricing.arr.1.f2'),
        t('pricing.arr.1.f3')
      ]
    },
    {
      tier: t('pricing.arr.2.tier'),
      title: t('pricing.arr.2.title'),
      subtitle: t('pricing.arr.2.subtitle'),
      startingLabel: t('pricing.arr.2.startingLabel'),
      price: t('pricing.arr.2.price'),
      timeline: t('pricing.arr.2.timeline'),
      features: [
        t('pricing.arr.2.f0'),
        t('pricing.arr.2.f1'),
        t('pricing.arr.2.f2'),
        t('pricing.arr.2.f3')
      ],
      highlight: true
    }
  ];

  return (
    <div className="relative min-h-screen overflow-hidden">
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
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center gap-3 mb-7">
                <span className="w-5 h-1.5 bg-brand-accent border border-brand-ink block" />
                <span className="font-accent text-xs font-bold uppercase tracking-[0.22em] text-brand-ink">
                  {t('pricing.label')}
                </span>
              </div>
              <h1 className="text-5xl md:text-[7rem] font-display uppercase text-brand-ink leading-[0.9] tracking-tight">
                <span className="block">{t('pricing.title1')}</span>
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
          {pricing.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
              className={`p-9 md:p-10 flex flex-col group transition-all duration-300 relative border-2 ${
                p.highlight
                  ? 'bg-brand-ink text-white border-brand-ink shadow-[8px_8px_0px_#F04422]'
                  : 'bg-brand-surface text-brand-ink border-brand-ink shadow-[6px_6px_0px_#0E0E11]'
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
                      {p.tier}
                    </span>
                    <span className={`font-accent text-[11px] font-bold uppercase tracking-[0.12em] px-2.5 py-1 border ${
                      p.highlight ? 'border-white/25 text-brand-accent' : 'border-brand-ink/25 text-brand-ink bg-brand-bg'
                    }`}>
                      {p.timeline}
                    </span>
                  </div>

                  <h2 className="text-3xl md:text-4xl mb-4 font-display uppercase tracking-tight">{p.title}</h2>

                  <div className="mb-4">
                    <span className={`font-accent text-[10px] uppercase tracking-[0.16em] block mb-1 ${p.highlight ? 'text-white/60' : 'text-brand-secondary'}`}>
                      {p.startingLabel}
                    </span>
                    <div className={`text-3xl md:text-4xl font-display ${p.highlight ? 'text-brand-accent' : 'text-brand-ink'}`}>
                      {p.price}
                    </div>
                  </div>

                  <p className={`font-sans text-sm ${p.highlight ? 'text-white/75' : 'text-brand-secondary'}`}>
                    {p.subtitle}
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
                  onClick={() => openModal({ title: p.title, priceLabel: `${p.startingLabel} ${p.price}`, features: p.features })}
                  className={`w-full py-4 text-xs font-accent font-semibold uppercase tracking-[0.2em] text-center ${
                    p.highlight ? 'btn-lime-dark' : 'btn-invert'
                  }`}
                >
                  {t('pricing.startProject')}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Interactive Custom Plan */}
        <section className="mb-24 border-2 border-brand-ink bg-brand-surface overflow-hidden relative shadow-[8px_8px_0px_#0E0E11]">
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
                {customFeatures.map((feature) => {
                  const selected = selectedFeatures.includes(feature.id);
                  return (
                    <button
                      type="button"
                      key={feature.id}
                      onClick={() => toggleFeature(feature.id)}
                      className={`flex items-center justify-between p-5 border-2 text-start transition-all duration-200 group ${
                        selected
                          ? 'bg-brand-ink border-brand-ink text-white'
                          : 'bg-brand-bg border-brand-ink/20 hover:border-brand-ink text-brand-ink'
                      }`}
                    >
                      <div>
                        <span className="font-accent text-xs font-bold uppercase tracking-wider block">
                          {feature.label}
                        </span>
                        <span className={`font-sans text-xs mt-1 block ${selected ? 'text-brand-accent font-semibold' : 'text-brand-secondary'}`}>
                          ${feature.price.toLocaleString()}
                        </span>
                      </div>
                      <div
                        className={`w-5 h-5 border border-brand-ink flex items-center justify-center shrink-0 transition-colors duration-200 ${
                          selected
                            ? 'bg-brand-accent text-brand-ink'
                            : 'bg-white'
                        }`}
                      >
                        {selected && (
                          <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-xs font-bold">
                            ✓
                          </motion.span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:w-[390px] p-9 md:p-14 bg-brand-bg flex flex-col justify-between relative overflow-hidden">
              <motion.img
                src="/mascot-peek-top.png"
                alt=""
                aria-hidden="true"
                initial={{ y: -24, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="absolute top-0 end-4 w-28 md:w-32 h-auto object-contain pointer-events-none select-none z-10"
              />
              <div className="relative z-20">
                <span className="font-accent text-xs font-bold uppercase tracking-[0.2em] text-brand-secondary block mb-7 pe-28 max-w-[220px]">
                  {t('pricing.custom.total')}
                </span>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={totalPrice}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.2 }}
                    className="text-6xl font-display text-brand-ink mb-4"
                  >
                    ${totalPrice.toLocaleString()}
                  </motion.div>
                </AnimatePresence>
                <p className="font-sans text-brand-secondary text-sm mb-10">
                  {t('pricing.custom.disclaimer')}
                </p>
              </div>

              <button
                type="button"
                disabled={totalPrice === 0}
                onClick={() =>
                  openModal({
                    title: t('pricing.custom.title'),
                    price: totalPrice,
                    features: selectedFeatures.map(id => customFeatures.find(f => f.id === id)?.label || '')
                  })
                }
                className={`btn-lime w-full py-5 text-xs font-accent font-semibold uppercase tracking-[0.18em] text-center ${
                  totalPrice === 0 ? 'opacity-45 pointer-events-none' : ''
                }`}
              >
                {t('pricing.custom.contact')}
              </button>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <FaqSection />

        {/* Tailored Solution */}
        <section className="border-2 border-brand-ink flex flex-col lg:flex-row bg-brand-surface overflow-hidden">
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
          <div className="flex-1 p-10 md:p-16 bg-brand-ink text-white relative">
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
