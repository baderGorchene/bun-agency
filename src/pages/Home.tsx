import { Link } from 'react-router-dom';
import { motion, useInView, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';
import React, { useRef, useEffect, useState } from 'react';

export default function Home() {
  const { t } = useTranslation();

  return (
    <div className="relative overflow-hidden min-h-screen">
      <div className="absolute top-0 right-0 w-full h-[150vh] bg-grid-subtle opacity-10 pointer-events-none z-0" />
      <HomeBackground />

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-32 md:py-48 md:px-12 text-center relative z-10 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-primary/40 block mb-8">
            {t('home.label')}
          </span>
          <h1 className="text-6xl md:text-[10rem] font-serif text-brand-primary mb-12 leading-[0.9] tracking-tighter">
            {t('home.title1')} <br />
            <span className="italic relative">
              {t('home.title2')}
            </span>
          </h1>
        </motion.div>

        <motion.p
          className="text-lg md:text-2xl text-brand-secondary max-w-2xl mx-auto mb-16 leading-relaxed font-medium"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          {t('home.desc')}
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row justify-center gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <Link to="/contact" className="btn-invert px-12 py-6 text-xs font-bold uppercase tracking-[0.2em] group relative overflow-hidden">
            <span className="relative z-10">{t('home.cta1')}</span>
            <motion.div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
          </Link>
          <Link to="/services" className="btn-outline px-12 py-6 text-xs font-bold uppercase tracking-[0.2em]">
            {t('home.cta2')}
          </Link>
        </motion.div>
      </section>

      {/* Infinite Marquee */}
      <MarqueeBanner text={t('home.marquee')} />

      {/* Stats Bar */}
      <section className="bg-brand-primary text-white relative overflow-hidden">
        <div className="bg-diagonal-stripe absolute inset-0 opacity-10" />
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
            <StatCounter value={120} suffix="+" label={t('home.stats.projects')} />
            <StatCounter value={85} suffix="+" label={t('home.stats.clients')} />
            <StatCounter value={12} suffix="" label={t('home.stats.countries')} />
            <StatCounter value={99.9} suffix="%" label={t('home.stats.uptime')} />
          </div>
        </div>
      </section>

      {/* Services Interactive Slider */}
      <ExpertiseSlider />

      {/* Process / How We Work */}
      <section className="py-32 relative bg-white border-y border-brand-primary/10">
        <div className="bg-grid-subtle absolute inset-0 opacity-10" />
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="text-center mb-24">
            <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-brand-primary/40 block mb-6">
              {t('home.process.label')}
            </span>
            <h2 className="text-5xl md:text-8xl">{t('home.process.title')}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-0">
            {[1, 2, 3, 4].map((i) => (
              <ProcessStep
                key={i}
                num={t(`home.process.s${i}.num`)}
                title={t(`home.process.s${i}.title`)}
                desc={t(`home.process.s${i}.desc`)}
                isLast={i === 4}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Work / Portfolio Preview */}
      <section className="max-w-7xl mx-auto px-6 py-32 md:px-12 relative">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-brand-primary/10 pb-12 mb-16">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-brand-primary/40 block mb-6">
              {t('home.featured.label')}
            </span>
            <h2 className="text-5xl md:text-7xl">{t('home.featured.title')}</h2>
          </div>
          <Link to="/services" className="text-[10px] font-bold uppercase tracking-[0.3em] hover:opacity-50 transition-opacity flex items-center gap-2 mt-8 md:mt-0">
            {t('home.featured.viewAll')} <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
          <FeaturedCard
            title={t('home.featured.p1.title')}
            category={t('home.featured.p1.cat')}
            color="bg-[#e8e4dc]"
            index={1}
          />
          <FeaturedCard
            title={t('home.featured.p2.title')}
            category={t('home.featured.p2.cat')}
            color="bg-brand-primary"
            dark
            index={2}
          />
          <FeaturedCard
            title={t('home.featured.p3.title')}
            category={t('home.featured.p3.cat')}
            color="bg-[#d4cfc4]"
            index={3}
          />
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 relative bg-brand-paper overflow-hidden">
        <div className="bg-diagonal-stripe absolute inset-0 opacity-20" />
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="text-center mb-24">
            <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-brand-primary/40 block mb-6">
              {t('home.testimonials.label')}
            </span>
            <h2 className="text-5xl md:text-8xl">{t('home.testimonials.title')}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
            {[1, 2, 3].map((i) => (
              <TestimonialCard
                key={i}
                quote={t(`home.testimonials.t${i}.quote`)}
                name={t(`home.testimonials.t${i}.name`)}
                role={t(`home.testimonials.t${i}.role`)}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-32 relative overflow-hidden bg-white">
        <div className="bg-grid-subtle absolute inset-0 opacity-20" />
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-16 relative z-10">
          <div className="md:col-span-12 mb-16">
            <h2 className="text-4xl md:text-8xl text-center">{t('home.advantage.title')}</h2>
          </div>
          <div className="md:col-span-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <WhyCard title={t('home.advantage.w1.title')} desc={t('home.advantage.w1.desc')} icon="bolt" />
            <WhyCard title={t('home.advantage.w2.title')} desc={t('home.advantage.w2.desc')} icon="hub" />
            <WhyCard title={t('home.advantage.w3.title')} desc={t('home.advantage.w3.desc')} icon="trending_up" />
            <WhyCard title={t('home.advantage.w4.title')} desc={t('home.advantage.w4.desc')} icon="public" />
          </div>
        </div>
      </section>

      {/* Full-Width CTA Banner */}
      <section className="relative overflow-hidden bg-brand-primary text-white">
        <div className="bg-diagonal-stripe absolute inset-0 opacity-10" />
        <div className="absolute inset-0 bg-grid-subtle opacity-5" />
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-32 md:py-48 relative z-10 text-center">
          <motion.h2
            className="text-6xl md:text-[8rem] font-serif leading-[0.9] tracking-tighter mb-8"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {t('home.ctaBanner.title1')} <br />
            <span className="italic">{t('home.ctaBanner.title2')}</span>
          </motion.h2>
          <motion.p
            className="text-xl md:text-2xl text-white/60 max-w-xl mx-auto mb-16 font-medium"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            {t('home.ctaBanner.desc')}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <Link
              to="/contact"
              className="inline-block bg-white text-brand-primary px-16 py-7 text-[10px] font-bold uppercase tracking-[0.4em] hover:bg-brand-paper transition-colors duration-500"
            >
              {t('home.ctaBanner.btn')}
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

/* ─── Sub-Components ─── */

function MarqueeBanner({ text }: { text: string }) {
  return (
    <div className="py-6 bg-brand-primary text-white overflow-hidden border-y border-brand-primary relative">
      <div className="flex animate-marquee whitespace-nowrap">
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={i} className="text-[11px] font-bold uppercase tracking-[0.4em] mx-4 opacity-60">
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}

function StatCounter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current * 10) / 10);
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <div ref={ref} className="py-16 md:py-20 px-6 md:px-12 text-center">
      <div className="text-5xl md:text-6xl font-serif mb-3">
        {Number.isInteger(value) ? Math.floor(count) : count.toFixed(1)}{suffix}
      </div>
      <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/50">
        {label}
      </div>
    </div>
  );
}

function ProcessStep({ num, title, desc, isLast }: { key?: React.Key; num: string; title: string; desc: string; isLast: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`p-10 md:p-12 relative group ${!isLast ? 'border-b md:border-b-0 md:border-r border-brand-primary/10' : ''}`}
    >
      <div className="absolute top-10 right-10 md:top-12 md:right-12">
        <span className="text-[10px] font-bold tracking-[0.2em] px-2 py-1 border border-brand-primary/20 text-brand-primary/30 group-hover:text-brand-primary group-hover:border-brand-primary transition-all duration-500">
          {num}
        </span>
      </div>
      <div className="w-12 h-[1px] bg-brand-primary/20 mb-8 group-hover:w-20 group-hover:bg-brand-primary transition-all duration-500" />
      <h3 className="text-2xl md:text-3xl font-serif mb-4">{title}</h3>
      <p className="text-sm text-brand-secondary leading-relaxed">{desc}</p>
    </motion.div>
  );
}

function FeaturedCard({ title, category, color, dark = false, index }: { key?: React.Key; title: string; category: string; color: string; dark?: boolean; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className={`${color} ${dark ? 'text-white' : 'text-brand-primary'} relative group cursor-pointer overflow-hidden`}
    >
      {/* Placeholder visual area */}
      <div className="h-[350px] md:h-[450px] relative overflow-hidden">
        <div className={`absolute inset-0 ${dark ? 'bg-diagonal-stripe opacity-10' : 'bg-grid-subtle opacity-20'}`} />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={`material-symbols-outlined text-[120px] ${dark ? 'text-white/10' : 'text-brand-primary/10'} group-hover:scale-110 group-hover:rotate-6 transition-all duration-700`}>
            {index === 1 ? 'design_services' : index === 2 ? 'code' : 'shopping_bag'}
          </span>
        </div>
        {/* Hover overlay */}
        <div className={`absolute inset-0 ${dark ? 'bg-white/5' : 'bg-brand-primary/5'} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
      </div>
      {/* Label */}
      <div className="p-8 border-t border-current/10 flex justify-between items-center">
        <div>
          <h3 className="text-xl font-serif mb-1">{title}</h3>
          <span className={`text-[9px] font-bold uppercase tracking-[0.3em] ${dark ? 'text-white/50' : 'text-brand-secondary'}`}>{category}</span>
        </div>
        <span className={`material-symbols-outlined text-lg ${dark ? 'text-white/40' : 'text-brand-primary/30'} group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300`}>
          arrow_outward
        </span>
      </div>
    </motion.div>
  );
}

function TestimonialCard({ quote, name, role, index }: { key?: React.Key; quote: string; name: string; role: string; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="bg-white p-12 border border-brand-primary/10 flex flex-col justify-between group hover:shadow-xl hover:shadow-brand-primary/5 transition-all duration-500"
    >
      <div>
        <span className="text-6xl font-serif text-brand-primary/10 leading-none block mb-6">"</span>
        <p className="text-base leading-relaxed text-brand-secondary mb-12 italic">
          {quote}
        </p>
      </div>
      <div className="border-t border-brand-primary/10 pt-8 flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-brand-primary/10 flex items-center justify-center">
          <span className="text-xs font-bold">{name.charAt(0)}</span>
        </div>
        <div>
          <p className="text-sm font-bold">{name}</p>
          <p className="text-[10px] text-brand-secondary uppercase tracking-widest">{role}</p>
        </div>
      </div>
    </motion.div>
  );
}

function ExpertiseSlider() {
  const { t } = useTranslation();
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const DURATION = 5000;
  const TOTAL = 6;

  const services = [
    { icon: 'smartphone', title: t('home.services.s1.title'), desc: t('home.services.s1.desc') },
    { icon: 'palette', title: t('home.services.s2.title'), desc: t('home.services.s2.desc') },
    { icon: 'web', title: t('home.services.s3.title'), desc: t('home.services.s3.desc') },
    { icon: 'trending_up', title: t('home.services.s4.title'), desc: t('home.services.s4.desc') },
    { icon: 'smart_toy', title: t('home.services.s5.title'), desc: t('home.services.s5.desc') },
    { icon: 'campaign', title: t('home.services.s6.title'), desc: t('home.services.s6.desc') },
  ];

  // Stable auto-play timer
  useEffect(() => {
    if (isPaused) return;
    const tick = 50;
    const id = setInterval(() => {
      setProgress(prev => {
        const next = prev + (tick / DURATION) * 100;
        if (next >= 100) {
          setActive(a => (a + 1) % TOTAL);
          return 0;
        }
        return next;
      });
    }, tick);
    return () => clearInterval(id);
  }, [isPaused]);

  const goTo = (i: number) => {
    setActive(i);
    setProgress(0);
  };

  const next = () => goTo((active + 1) % TOTAL);
  const prev = () => goTo((active - 1 + TOTAL) % TOTAL);

  return (
    <section
      className="relative py-32 md:py-48 overflow-hidden bg-brand-primary text-white"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background layers */}
      <div className="bg-diagonal-stripe absolute inset-0 opacity-5" />
      <div className="bg-grid-subtle absolute inset-0 opacity-5" />

      {/* Floating number watermark */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.03, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[40vw] font-serif text-white pointer-events-none select-none leading-none"
        >
          {String(active + 1).padStart(2, '0')}
        </motion.div>
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header row */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20">
          <div className="w-full md:w-auto">
            <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-white/30 block mb-6">
              {t('home.expertise.label')}
            </span>
            {/* Dynamic animated title — clipped container with proper sizing */}
            <div className="relative h-[60px] md:h-[90px] overflow-hidden w-full">
              <AnimatePresence mode="wait">
                <motion.h2
                  key={active}
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -50, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="text-4xl md:text-7xl font-serif leading-[1.1] tracking-tight whitespace-nowrap"
                >
                  {services[active].title}
                </motion.h2>
              </AnimatePresence>
            </div>
          </div>

          <div className="flex items-center gap-4 mt-8 md:mt-0 shrink-0">
            <button onClick={prev} className="w-12 h-12 border border-white/20 flex items-center justify-center hover:bg-white hover:text-brand-primary transition-all duration-300">
              <span className="material-symbols-outlined text-lg">arrow_back</span>
            </button>
            <button onClick={next} className="w-12 h-12 border border-white/20 flex items-center justify-center hover:bg-white hover:text-brand-primary transition-all duration-300">
              <span className="material-symbols-outlined text-lg">arrow_forward</span>
            </button>
            <Link to="/services" className="ml-4 text-[10px] font-bold uppercase tracking-[0.3em] text-white/50 hover:text-white transition-colors flex items-center gap-2">
              {t('home.expertise.viewAll')} <span className="material-symbols-outlined text-sm">arrow_outward</span>
            </Link>
          </div>
        </div>

        {/* Description area — fixed height to prevent layout shift */}
        <div className="mb-16 max-w-2xl h-[60px] md:h-[50px] relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.p
              key={active}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35 }}
              className="text-lg md:text-xl text-white/50 leading-relaxed absolute inset-0"
            >
              {services[active].desc}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Card strip — all cards same fixed height, no height animation */}
        <div className="flex gap-[2px] overflow-x-auto md:overflow-visible pb-4 md:pb-0 snap-x snap-mandatory scrollbar-hide">
          {services.map((s, i) => (
            <motion.button
              key={i}
              onClick={() => goTo(i)}
              layout
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className={`relative group snap-start min-w-[180px] h-[280px] flex flex-col justify-between overflow-hidden transition-colors duration-500 ${
                active === i
                  ? 'bg-white text-brand-primary flex-[2]'
                  : 'bg-white/5 text-white hover:bg-white/10 flex-[1]'
              }`}
            >
              {/* Progress bar for active */}
              {active === i && (
                <div className="absolute top-0 left-0 h-[3px] bg-brand-primary/20 w-full z-10">
                  <div
                    className="h-full bg-brand-primary transition-none"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              )}

              {/* Card content */}
              <div className="p-8 md:p-10 flex flex-col h-full text-left">
                <div className="flex justify-between items-start mb-auto">
                  <span
                    className={`material-symbols-outlined text-4xl md:text-5xl transition-all duration-500 ${
                      active === i ? 'text-brand-primary -rotate-12 scale-110' : 'text-white/30'
                    }`}
                  >
                    {s.icon}
                  </span>
                  <span className={`text-[10px] font-bold tracking-[0.2em] px-2 py-1 border transition-all duration-500 ${
                    active === i ? 'border-brand-primary/20 text-brand-primary' : 'border-white/10 text-white/30'
                  }`}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>

                <div className="mt-auto">
                  <h3 className={`text-lg md:text-xl font-medium transition-all duration-500 ${active === i ? 'text-brand-primary' : ''}`}>
                    {s.title}
                  </h3>
                </div>
              </div>

              {/* Bottom accent line */}
              <div className={`h-[3px] w-full transition-all duration-500 ${active === i ? 'bg-brand-primary' : 'bg-transparent'}`} />
            </motion.button>
          ))}
        </div>

        {/* Dot indicators (mobile) */}
        <div className="flex md:hidden justify-center gap-2 mt-8">
          {services.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`h-2 rounded-full transition-all duration-300 ${active === i ? 'bg-white w-6' : 'bg-white/30 w-2'}`}
            />
          ))}
        </div>

        {/* Counter */}
        <div className="flex justify-between items-center mt-12 pt-8 border-t border-white/10">
          <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/30">
            <span className="text-white text-sm font-serif">{String(active + 1).padStart(2, '0')}</span>
            <span className="mx-2">/</span>
            <span>{String(TOTAL).padStart(2, '0')}</span>
          </div>
          <div className="flex gap-1">
            {services.map((_, i) => (
              <div
                key={i}
                onClick={() => goTo(i)}
                className={`h-[2px] cursor-pointer transition-all duration-500 ${
                  active === i ? 'w-12 bg-white' : 'w-4 bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ icon, title, desc, number, dark = false }: { icon: string; title: string; desc: string; number: string; dark?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`p-12 border border-brand-primary/10 flex flex-col h-[400px] transition-all duration-700 relative group cursor-pointer ${dark ? 'bg-brand-primary text-white' : 'bg-white hover:bg-brand-paper'}`}
    >
      {dark && <div className="absolute inset-0 bg-diagonal-stripe opacity-10" />}
      <div className="flex justify-between items-start mb-auto relative z-10">
        <span className="material-symbols-outlined text-5xl group-hover:-rotate-12 transition-transform duration-500">{icon}</span>
        <span className={`text-[10px] font-bold tracking-[0.2em] px-2 py-1 border ${dark ? 'border-white/20' : 'border-brand-primary/20'}`}>{number}</span>
      </div>
      <div className="relative z-10">
        <h3 className="text-3xl mb-6 font-medium">{title}</h3>
        <p className={`text-sm leading-relaxed ${dark ? 'opacity-60' : 'text-brand-secondary'}`}>{desc}</p>
      </div>
    </motion.div>
  );
}

function WhyCard({ title, desc, icon }: { title: string; desc: string; icon: string }) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="p-8 border border-brand-primary/10 bg-brand-paper flex flex-col gap-6 group hover:shadow-lg hover:shadow-brand-primary/5 transition-all duration-500"
    >
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 border border-brand-primary/10 flex items-center justify-center group-hover:bg-brand-primary group-hover:text-white transition-all duration-500">
          <span className="material-symbols-outlined text-xl">{icon}</span>
        </div>
        <div className="flex-1 h-[1px] bg-brand-primary/10" />
      </div>
      <h3 className="text-2xl font-serif">{title}</h3>
      <p className="text-sm text-brand-secondary leading-relaxed">{desc}</p>
    </motion.div>
  );
}

function HomeBackground() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 flex items-center justify-center">
      <motion.div
        className="absolute w-[80vw] h-[80vw] max-w-[600px] max-h-[600px] border-[0.5px] border-brand-primary/5 rounded-full"
        animate={{ scale: [1, 1.02, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute top-[20%] left-[20%] text-brand-primary/20 font-serif text-xl"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      >
        +
      </motion.div>

      <motion.div
        className="absolute bottom-[30%] right-[20%] text-brand-primary/20 font-serif text-xl"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      >
        ○
      </motion.div>
    </div>
  );
}
