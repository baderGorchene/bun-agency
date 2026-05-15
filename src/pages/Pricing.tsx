import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import QuoteModal from '../components/QuoteModal';

export default function Pricing() {
  const { t } = useTranslation();
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activePlan, setActivePlan] = useState<{title: string, price?: number, features?: string[]}>({ title: '' });

  const customFeatures = [
    { id: 'branding', price: 1500, label: t('pricing.custom.features.branding') },
    { id: 'design', price: 2500, label: t('pricing.custom.features.design') },
    { id: 'dev', price: 5000, label: t('pricing.custom.features.dev') },
    { id: 'seo', price: 1200, label: t('pricing.custom.features.seo') },
    { id: 'ai', price: 3500, label: t('pricing.custom.features.ai') },
    { id: 'content', price: 1800, label: t('pricing.custom.features.content') }
  ];

  const totalPrice = useMemo(() => {
    return selectedFeatures.reduce((acc, id) => {
      const feature = customFeatures.find(f => f.id === id);
      return acc + (feature?.price || 0);
    }, 0);
  }, [selectedFeatures]);

  const openModal = (plan: {title: string, price?: number, features?: string[]}) => {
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
      <div className="absolute top-0 left-0 w-full h-[100vh] bg-diagonal-stripe opacity-10 pointer-events-none z-0" />
      <PricingBackground />
      
      <QuoteModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        planDetails={activePlan} 
      />
      
      <div className="max-w-7xl mx-auto px-6 py-32 md:py-48 md:px-12 relative z-10">
        <section className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-32">
          <div className="md:col-span-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-brand-primary/40 block mb-6">{t('pricing.label')}</span>
              <h1 className="text-6xl md:text-[9rem] font-serif text-brand-primary mb-6 leading-[0.8] tracking-tighter">
                {t('pricing.title1')} <br /> {t('pricing.title2')}
              </h1>
            </motion.div>
          </div>
          <div className="md:col-span-4 flex flex-col justify-end">
            <p className="text-xl text-brand-secondary border-l-2 border-brand-primary pl-8 py-2 font-medium">
              {t('pricing.desc')}
            </p>
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-1 bg-brand-primary/10 border border-brand-primary/10 mb-48">
          {pricing.map((p, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`p-12 flex flex-col group transition-all duration-700 relative cursor-pointer ${p.highlight ? 'bg-brand-primary text-white' : 'bg-white hover:bg-brand-paper'}`}
            >
              {p.highlight && <div className="absolute inset-0 bg-diagonal-stripe opacity-10" />}
              <div className="relative z-10 h-full flex flex-col">
                <div className={`mb-12 border-b pb-12 ${p.highlight ? 'border-white/20' : 'border-brand-primary/10'}`}>
                  <div className="flex justify-between items-center mb-8">
                    <span className={`text-[9px] uppercase tracking-[0.3em] font-bold border px-3 py-1.5 inline-block ${p.highlight ? 'border-white bg-white text-brand-primary' : 'border-brand-primary/20'}`}>
                      {p.tier}
                    </span>
                    <span className="text-[10px] font-bold tracking-[0.1em] opacity-40">ITEM_0{i + 1}</span>
                  </div>
                  <h2 className="text-4xl mb-4 font-medium tracking-tight">{p.title}</h2>
                  <p className={`text-sm italic ${p.highlight ? 'opacity-60' : 'text-brand-secondary'}`}>{p.subtitle}</p>
                </div>
                
                <ul className="flex-grow flex flex-col gap-6 mb-16">
                  {p.features.map((f, fi) => (
                    <li key={fi} className="flex items-start gap-4 text-[11px] font-bold uppercase tracking-widest leading-relaxed">
                      <span className={`w-1.5 h-1.5 rotate-45 mt-1 transition-transform group-hover:rotate-90 duration-500 ${p.highlight ? 'bg-white' : 'bg-brand-primary/10'}`} />
                      {f}
                    </li>
                  ))}
                </ul>

                <button 
                  onClick={() => openModal({ title: p.title, features: p.features })}
                  className={`w-full py-6 text-[10px] font-bold uppercase tracking-[0.4em] text-center transition-all duration-500 relative overflow-hidden group/btn ${p.highlight ? 'bg-white text-brand-primary hover:bg-[#f4f2e5]' : 'bg-brand-primary text-white hover:bg-black'}`}
                >
                  <span className="relative z-10">{t('pricing.startProject')}</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Interactive Custom Plan */}
        <section className="mb-48 border border-brand-primary/10 bg-white overflow-hidden relative">
          <div className="bg-grid-subtle absolute inset-0 opacity-10" />
          <div className="relative z-10 flex flex-col lg:flex-row">
            <div className="flex-1 p-12 md:p-20 border-b lg:border-b-0 lg:border-r border-brand-primary/10">
              <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-brand-primary/40 block mb-8">
                {t('pricing.custom.title')}
              </span>
              <h2 className="text-5xl font-serif mb-6">{t('pricing.custom.title')}</h2>
              <p className="text-brand-secondary text-lg mb-12">
                {t('pricing.custom.subtitle')}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {customFeatures.map((feature) => (
                  <button
                    key={feature.id}
                    onClick={() => toggleFeature(feature.id)}
                    className={`flex items-center justify-between p-6 border transition-all duration-500 group ${
                      selectedFeatures.includes(feature.id)
                        ? 'bg-brand-primary border-brand-primary text-white'
                        : 'bg-transparent border-brand-primary/10 hover:border-brand-primary text-brand-primary'
                    }`}
                  >
                    <span className="text-[11px] font-bold uppercase tracking-widest">{feature.label}</span>
                    <div className={`w-4 h-4 border flex items-center justify-center transition-all duration-500 ${
                      selectedFeatures.includes(feature.id) ? 'border-white bg-white text-brand-primary' : 'border-brand-primary/20'
                    }`}>
                      {selectedFeatures.includes(feature.id) && (
                        <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-[10px]">✓</motion.span>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:w-[400px] p-12 md:p-20 bg-brand-paper flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-brand-primary/40 block mb-12">
                  {t('pricing.custom.total')}
                </span>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={totalPrice}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="text-6xl md:text-7xl font-serif mb-4"
                  >
                    ${totalPrice.toLocaleString()}
                  </motion.div>
                </AnimatePresence>
                <p className="text-brand-secondary text-sm italic mb-12">
                  *This is an automated estimate for discussion purposes.
                </p>
              </div>

              <button 
                onClick={() => openModal({ 
                  title: t('pricing.custom.title'), 
                  price: totalPrice, 
                  features: selectedFeatures.map(id => customFeatures.find(f => f.id === id)?.label || '') 
                })}
                className={`btn-invert w-full py-8 text-[10px] font-bold uppercase tracking-[0.4em] text-center ${totalPrice === 0 ? 'opacity-50 pointer-events-none' : ''}`}
              >
                {t('pricing.custom.contact')}
              </button>
            </div>
          </div>
        </section>

        {/* Tailored Solution */}
        <section className="border border-brand-primary/10 flex flex-col lg:flex-row bg-white overflow-hidden shadow-2xl shadow-brand-primary/5">
          <div className="flex-[1.5] p-12 md:p-24 relative overflow-hidden">
            <div className="bg-grid-subtle absolute inset-0 opacity-10" />
            <div className="relative z-10">
              <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-brand-primary/40 block mb-8">{t('pricing.tailored.label')}</span>
              <h2 className="text-5xl md:text-7xl mb-8 font-serif">{t('pricing.tailored.title')}</h2>
              <p className="text-brand-secondary text-xl mb-12 max-w-xl leading-relaxed">
                {t('pricing.tailored.desc')}
              </p>
              <Link to="/contact" className="btn-invert px-16 py-6 text-[10px] font-bold uppercase tracking-[0.3em] inline-block">
                {t('pricing.tailored.btn')}
              </Link>
            </div>
          </div>
          <div className="flex-1 p-12 md:p-24 bg-brand-primary text-white relative">
            <div className="absolute inset-0 bg-diagonal-stripe opacity-20" />
            <div className="relative z-10">
              <h3 className="text-2xl mb-12 font-bold uppercase tracking-widest border-b border-white/20 pb-6">{t('pricing.advanced.title')}</h3>
              <ul className="flex flex-col gap-8">
                <li className="flex items-center gap-6 font-bold uppercase tracking-widest text-xs group">
                  <span className="w-2 h-2 bg-white rotate-45 transition-transform group-hover:rotate-180 duration-500" />
                  {t('pricing.advanced.c1')}
                </li>
                <li className="flex items-center gap-6 font-bold uppercase tracking-widest text-xs group">
                  <span className="w-2 h-2 bg-white rotate-45 transition-transform group-hover:rotate-180 duration-500" />
                  {t('pricing.advanced.c2')}
                </li>
                <li className="flex items-center gap-6 font-bold uppercase tracking-widest text-xs group">
                  <span className="w-2 h-2 bg-white rotate-45 transition-transform group-hover:rotate-180 duration-500" />
                  {t('pricing.advanced.c3')}
                </li>
                <li className="flex items-center gap-6 font-bold uppercase tracking-widest text-xs group">
                  <span className="w-2 h-2 bg-white rotate-45 transition-transform group-hover:rotate-180 duration-500" />
                  {t('pricing.advanced.c4')}
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function PricingBackground() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 flex items-center justify-center">
      {/* Vertical Data Streams */}
      <motion.div 
        className="absolute top-0 left-[20%] w-[1px] h-[150vh] bg-brand-primary/10"
        animate={{ opacity: [0.1, 0.4, 0.1] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      
      <motion.div 
        className="absolute top-[20%] left-[50%] w-[50vw] h-[50vw] max-w-[400px] max-h-[400px] border-[0.5px] border-brand-primary/5"
        animate={{ scale: [1, 1.05, 1], rotate: [0, 90] }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
      />
      
      <motion.div
        className="absolute bottom-[20%] right-[20%] w-2 h-2 bg-brand-primary/20 rounded-full"
        animate={{ y: [0, -10, 0], opacity: [0.2, 0.6, 0.2] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
