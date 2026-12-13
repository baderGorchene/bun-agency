import { Link } from 'react-router-dom';
import { motion, useInView, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';
import React, { useRef, useEffect, useState } from 'react';
import CaseStudyModal, { CaseStudyData } from '../components/CaseStudyModal';

export default function Home() {
  const { t } = useTranslation();
  const [openServiceIndex, setOpenServiceIndex] = useState<number | null>(0);
  const [activeCaseStudy, setActiveCaseStudy] = useState<CaseStudyData | null>(null);

  const bentoServices = [
    { num: '01', slug: 'websites', title: t('home.services.s1.title'), desc: t('home.services.s1.desc') },
    { num: '02', slug: 'graphic-design', title: t('home.services.s2.title'), desc: t('home.services.s2.desc') },
    { num: '03', slug: 'video', title: t('home.services.s3.title'), desc: t('home.services.s3.desc') },
    { num: '04', slug: 'printing', title: t('home.services.s4.title'), desc: t('home.services.s4.desc') },
    { num: '05', slug: 'seo', title: t('home.services.s5.title'), desc: t('home.services.s5.desc') },
    { num: '06', slug: 'aeo', title: t('home.services.s6.title'), desc: t('home.services.s6.desc') },
  ];

  const whoWeHelpItems = [0, 1, 2, 3, 4, 5, 6].map((i) => t(`home.bento.who.${i}`));

  const caseStudies: CaseStudyData[] = [
    {
      num: '01/',
      title: t('home.featured.p1.title'),
      category: t('home.featured.p1.cat'),
      metric: t('home.featured.p1.metric'),
      summary: t('home.featured.p1.summary'),
      deliverables: [t('home.featured.p1.d0'), t('home.featured.p1.d1'), t('home.featured.p1.d2')],
      service: 'printing',
      image: '/work-atelier.jpg',
    },
    {
      num: '02/',
      title: t('home.featured.p2.title'),
      category: t('home.featured.p2.cat'),
      metric: t('home.featured.p2.metric'),
      summary: t('home.featured.p2.summary'),
      deliverables: [t('home.featured.p2.d0'), t('home.featured.p2.d1'), t('home.featured.p2.d2')],
      service: 'websites',
      image: '/work-novagoods.jpg',
    },
    {
      num: '03/',
      title: t('home.featured.p3.title'),
      category: t('home.featured.p3.cat'),
      metric: t('home.featured.p3.metric'),
      summary: t('home.featured.p3.summary'),
      deliverables: [t('home.featured.p3.d0'), t('home.featured.p3.d1'), t('home.featured.p3.d2')],
      service: 'video',
      image: '/work-opal.jpg',
    },
  ];

  return (
    <div className="relative overflow-hidden">
      <CaseStudyModal
        study={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
      />

      {/* ─── 1. Poster Hero Section ─── */}
      <section className="border-b-2 border-brand-ink bg-brand-bg relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 md:pt-12">
          {/* Top 3-Column Editorial Meta Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-8 md:pb-10 font-accent text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-ink">
            <div className="flex flex-col items-start gap-2">
              <span className="w-5 h-1 bg-brand-accent border border-brand-ink/30 block" />
              <div>
                <span className="block">{t('home.meta.left1')}</span>
                <span className="text-brand-secondary block">{t('home.meta.left2')}</span>
              </div>
            </div>
            <div className="sm:text-center flex flex-col sm:items-center justify-end">
              <span className="text-brand-secondary block">{t('home.meta.center1')}</span>
              <span className="block">{t('home.meta.center2')}</span>
            </div>
            <div className="sm:text-end flex flex-col sm:items-end gap-2">
              <span className="w-5 h-1 bg-brand-accent border border-brand-ink/30 block" />
              <div>
                <span className="block">{t('home.meta.right1')}</span>
                <span className="text-brand-secondary block">{t('home.meta.right2')}</span>
              </div>
            </div>
          </div>

          {/* Asymmetric Poster Hero Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-end">
            {/* Left Column: 3-Line Stacked Typography + Value Prop + About & Globe */}
            <div className="lg:col-span-7 pb-12 md:pb-16">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              >
                <h1 className="font-display uppercase text-6xl sm:text-8xl lg:text-[6.8rem] xl:text-[7.6rem] leading-[0.88] tracking-tight text-brand-ink mb-6">
                  <span className="block">{t('home.hero.line1')}</span>
                  <span className="block">{t('home.hero.line2')}</span>
                  <span className="inline-flex items-baseline flex-wrap mt-1">
                    <span className="bg-brand-accent text-brand-ink px-3 md:px-5 py-0.5 inline-block border-2 border-brand-ink">
                      {t('home.hero.line3')}
                    </span>
                    <span
                      aria-hidden="true"
                      className="w-4 h-4 md:w-6 md:h-6 bg-brand-ink inline-block ms-2.5 shrink-0"
                    />
                  </span>
                </h1>

                <p className="font-sans text-base md:text-lg font-medium text-brand-ink max-w-xl mb-8 leading-snug">
                  {t('home.hero.valueProp')}
                </p>
              </motion.div>

              {/* Editorial About + Wireframe Globe Row */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-5 border-t border-brand-ink/15 items-start"
              >
                <div className="md:col-span-6 space-y-3">
                  <div className="flex items-center gap-3 font-accent text-xs font-bold uppercase tracking-[0.2em] text-brand-ink">
                    <span>{t('home.about.label')}</span>
                    <span className="w-6 h-[2px] bg-brand-ink inline-block" />
                  </div>
                  <p className="font-sans text-sm text-brand-secondary leading-relaxed">
                    {t('home.desc')}
                  </p>
                  <p className="font-sans text-sm font-bold text-brand-ink">
                    {t('home.about.tagline')}
                  </p>
                </div>

                <div className="md:col-span-6 space-y-5">
                  <div className="flex items-center gap-4">
                    {/* Wireframe Globe SVG */}
                    <svg
                      viewBox="0 0 48 48"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-11 h-11 text-brand-ink shrink-0"
                      aria-hidden="true"
                    >
                      <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="1.5" />
                      <ellipse cx="24" cy="24" rx="9.5" ry="20" stroke="currentColor" strokeWidth="1.5" />
                      <line x1="4" y1="24" x2="44" y2="24" stroke="currentColor" strokeWidth="1.5" />
                      <path d="M7.5 14.5H40.5" stroke="currentColor" strokeWidth="1.5" />
                      <path d="M7.5 33.5H40.5" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                    <p className="font-accent text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-ink leading-snug">
                      {t('home.about.worldwide')}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <Link
                      to="/contact"
                      className="btn-lime px-6 py-3 text-xs font-accent font-semibold uppercase tracking-[0.16em]"
                    >
                      {t('home.cta1')}
                    </Link>
                    <Link
                      to="/services"
                      className="btn-outline px-6 py-3 text-xs font-accent font-semibold uppercase tracking-[0.16em]"
                    >
                      {t('home.cta2')}
                    </Link>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right Column: Hero Character Stage anchored to bottom edge */}
            <div className="lg:col-span-5 flex items-end justify-center relative min-h-[380px] lg:min-h-[540px]">
              {/* Crosshair Registration Reticle (top-right) */}
              <svg
                viewBox="0 0 56 56"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-12 h-12 text-brand-ink/45 absolute top-2 end-2 z-0 pointer-events-none"
                aria-hidden="true"
              >
                <circle cx="28" cy="28" r="14" stroke="currentColor" strokeWidth="1.2" />
                <circle cx="28" cy="28" r="6" stroke="currentColor" strokeWidth="1.2" />
                <line x1="28" y1="2" x2="28" y2="54" stroke="currentColor" strokeWidth="1.2" />
                <line x1="2" y1="28" x2="54" y2="28" stroke="currentColor" strokeWidth="1.2" />
              </svg>

              {/* Stepped Geometric Electric Lime Poster Backdrop */}
              <div
                aria-hidden="true"
                className="absolute inset-x-4 bottom-0 top-10 md:top-12 bg-brand-accent poster-backdrop-shape z-0"
              />

              {/* Hero Character Image */}
              <motion.img
                src="/hero-lapainit.png"
                alt="Lapainit Creative Mascot"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 w-full max-w-[440px] h-auto object-contain block select-none pointer-events-none"
              />

              {/* Overlapping Ink Black Poster Nameplate */}
              <div className="absolute bottom-6 end-0 md:end-2 bg-brand-ink text-white px-5 py-3.5 border border-white/15 z-20 shadow-[4px_4px_0px_#F04422]">
                <span className="font-display text-lg md:text-xl uppercase tracking-wide block leading-none">
                  LAPAINIT
                </span>
                <span className="font-accent text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-accent block mt-1.5">
                  CREATIVE & DIGITAL
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. SELECTED WORK Dark Poster Strip ─── */}
      <section className="bg-brand-ink text-white border-b-2 border-brand-ink relative">
        <div className="flex flex-col md:flex-row">
          {/* Electric Lime Vertical Spine Tab (desktop) */}
          <div className="hidden md:flex bg-brand-accent text-brand-ink px-3.5 py-8 items-center justify-center border-e-2 border-brand-ink shrink-0">
            <span className="writing-vertical font-accent text-xs font-bold uppercase tracking-[0.26em] whitespace-nowrap">
              {t('home.featured.spine')}
            </span>
          </div>

          {/* Mobile Horizontal Electric Lime Header Bar */}
          <div className="md:hidden bg-brand-accent text-brand-ink px-6 py-3 border-b border-brand-ink flex items-center justify-between">
            <span className="font-accent text-xs font-bold uppercase tracking-[0.22em]">
              {t('home.featured.spine')}
            </span>
            <span className="w-2 h-2 bg-brand-ink" />
          </div>

          {/* 3-Column Work Mockup Cards */}
          <div className="flex-1 max-w-7xl mx-auto px-6 md:px-10 py-10 md:py-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {caseStudies.map((cs) => (
                <SelectedWorkCard
                  key={cs.num}
                  study={cs}
                  onOpen={() => setActiveCaseStudy(cs)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── 3. 3-Column Bento Poster Row (SERVICES | DESIGN MANIFESTO | WHO WE HELP) ─── */}
      <section className="border-b-2 border-brand-ink bg-brand-bg">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 divide-y-2 lg:divide-y-0 lg:divide-x-2 divide-brand-ink">
          {/* Col 1: Interactive SERVICES Accordion (first item open by default) */}
          <div className="p-8 md:p-11 bg-brand-bg">
            <div className="flex items-center gap-3 mb-8">
              <h2 className="text-3xl md:text-4xl font-display uppercase text-brand-ink">
                {t('home.bento.servicesTitle')}
              </h2>
              <span className="w-7 h-[3px] bg-brand-ink inline-block" />
            </div>

            <div className="divide-y divide-brand-ink/20 border-y border-brand-ink/20">
              {bentoServices.map((s, idx) => {
                const isOpen = openServiceIndex === idx;
                return (
                  <div key={s.num}>
                    <button
                      type="button"
                      onClick={() => setOpenServiceIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-3.5 flex items-center justify-between text-start group transition-colors"
                    >
                      <span className="flex items-center gap-4">
                        <span className="font-accent text-xs font-bold text-brand-ink w-5">
                          {s.num}
                        </span>
                        <span className="font-accent text-xs font-semibold uppercase tracking-[0.14em] text-brand-ink group-hover:translate-x-1 transition-transform">
                          {s.title}
                        </span>
                      </span>
                      <span
                        className={`w-6 h-6 flex items-center justify-center font-accent text-sm font-bold transition-colors shrink-0 ${
                          isOpen
                            ? 'bg-brand-accent text-brand-ink border border-brand-ink'
                            : 'text-brand-ink group-hover:bg-brand-accent'
                        }`}
                      >
                        {isOpen ? '×' : '+'}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <div className="pb-4 ps-9 pe-2 space-y-2.5">
                            <p className="font-sans text-sm text-brand-secondary leading-relaxed">
                              {s.desc}
                            </p>
                            <Link
                              to={`/contact?service=${s.slug}`}
                              className="inline-flex items-center gap-1.5 font-accent text-[11px] font-bold uppercase tracking-[0.14em] text-brand-ink hover:underline"
                            >
                              {t('home.bento.exploreService')}
                              <span className="material-symbols-outlined text-xs">arrow_forward</span>
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            <div className="mt-7">
              <Link
                to="/services"
                className="font-accent text-xs font-semibold uppercase tracking-[0.18em] text-brand-ink inline-flex items-center gap-2 hover:underline"
              >
                {t('home.expertise.viewAll')}
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>
          </div>

          {/* Col 2: Solid Electric Lime DESIGN MANIFESTO (sentence-case body for legibility) */}
          <div className="p-8 md:p-11 bg-brand-accent text-brand-ink relative flex flex-col justify-between overflow-hidden">
            <div>
              <h2 className="text-2xl md:text-3xl font-display uppercase leading-tight mb-2">
                {t('home.bento.manifestoTitle1')}
              </h2>
              <div className="flex items-center gap-3 mb-8">
                <h2 className="text-2xl md:text-3xl font-display uppercase leading-tight">
                  {t('home.bento.manifestoTitle2')}
                </h2>
                <span className="w-7 h-[3px] bg-brand-ink inline-block" />
              </div>

              <div className="space-y-4 font-sans text-sm md:text-base font-medium leading-relaxed text-brand-ink">
                <p>{t('home.bento.manifestoP1')}</p>
                <p>{t('home.bento.manifestoP2')}</p>
              </div>
            </div>

            <p className="font-accent text-[11px] font-bold uppercase tracking-[0.16em] mt-10 pt-6 border-t border-brand-ink/20 pe-12">
              {t('home.bento.manifestoFoot')}
            </p>

            {/* Bottom-right solid Ink Black corner triangle */}
            <div
              aria-hidden="true"
              className="absolute bottom-0 end-0 w-14 h-14 bg-brand-ink"
              style={{ clipPath: 'polygon(100% 0, 0 100%, 100% 100%)' }}
            />
          </div>

          {/* Col 3: WHO WE HELP (distinct small-business verticals) */}
          <div className="p-8 md:p-11 bg-brand-bg flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-8">
                <h2 className="text-3xl md:text-4xl font-display uppercase text-brand-ink">
                  {t('home.bento.whoTitle')}
                </h2>
                <span className="w-7 h-[3px] bg-brand-ink inline-block" />
              </div>

              <ul className="divide-y divide-brand-ink/15 border-y border-brand-ink/15">
                {whoWeHelpItems.map((item, idx) => (
                  <li
                    key={idx}
                    className="py-3.5 flex items-center justify-between font-sans text-sm font-semibold text-brand-ink"
                  >
                    <span>{item}</span>
                    <span className="w-2 h-2 bg-brand-ink shrink-0" />
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex items-center justify-between gap-4">
              <span className="font-accent text-[11px] uppercase tracking-[0.16em] text-brand-secondary">
                {t('home.advantage.title')}
              </span>
              <Link
                to="/pricing"
                className="btn-invert px-5 py-2.5 text-[11px] font-accent font-semibold uppercase tracking-[0.16em] shrink-0"
              >
                {t('nav.pricing')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 4. High-Contrast Stats Bar ─── */}
      <section className="bg-brand-ink text-white border-b-2 border-brand-ink relative overflow-hidden">
        <div className="bg-grid-dark absolute inset-0 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/15">
            <StatCounter value={120} suffix="+" label={t('home.stats.projects')} />
            <StatCounter value={85} suffix="+" label={t('home.stats.clients')} />
            <StatCounter value={12} suffix="" label={t('home.stats.countries')} />
            <StatCounter value={98} suffix="%" label={t('home.stats.uptime')} />
          </div>
        </div>
      </section>

      {/* ─── 5. Process / How We Work ─── */}
      <section className="py-20 md:py-28 bg-brand-surface border-b-2 border-brand-ink">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-14 gap-4">
            <div>
              <span className="inline-block px-3 py-1 bg-brand-accent text-brand-ink border border-brand-ink font-accent text-[11px] font-semibold uppercase tracking-[0.2em] mb-4">
                {t('home.process.label')}
              </span>
              <h2 className="text-4xl md:text-6xl font-display uppercase text-brand-ink">
                {t('home.process.title')}
              </h2>
            </div>
            <Link
              to="/contact"
              className="btn-outline px-6 py-3 text-xs font-accent font-semibold uppercase tracking-[0.16em]"
            >
              {t('home.cta1')}
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 border-2 border-brand-ink">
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

      {/* ─── 6. Client Voices ─── */}
      <section className="py-20 md:py-28 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-14 gap-4">
            <div>
              <span className="font-accent text-xs font-semibold uppercase tracking-[0.22em] text-brand-secondary block mb-3">
                {t('home.testimonials.label')}
              </span>
              <h2 className="text-4xl md:text-6xl font-display uppercase text-brand-ink">
                {t('home.testimonials.title')}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
    </div>
  );
}

/* ─── Sub-Components ─── */

function SelectedWorkCard({
  study,
  onOpen,
}: {
  key?: React.Key;
  study: CaseStudyData;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group block text-start w-full focus-visible:outline-brand-accent"
    >
      <div className="flex items-center justify-between mb-2.5">
        <span className="font-accent text-xs font-bold tracking-[0.2em] text-brand-accent">
          {study.num}
        </span>
        <span className="font-accent text-[10px] font-bold uppercase tracking-[0.14em] px-2 py-0.5 bg-white/10 text-white border border-white/20">
          {study.metric}
        </span>
      </div>

      <div className="relative aspect-[16/10] border border-white/20 bg-[#16161B] overflow-hidden transition-transform duration-300 group-hover:-translate-y-1">
        <img
          src={study.image}
          alt={study.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 block"
        />

        {/* Vermilion corner arrow badge */}
        <span className="absolute bottom-2.5 end-2.5 w-8 h-8 bg-brand-accent text-brand-ink border border-brand-ink flex items-center justify-center z-20 transition-transform duration-300 group-hover:scale-105">
          <span className="material-symbols-outlined text-base">arrow_outward</span>
        </span>
      </div>

      <div className="mt-3.5">
        <h3 className="font-accent text-xs font-bold uppercase tracking-[0.14em] text-white group-hover:text-brand-accent transition-colors">
          {study.title}
        </h3>
        <p className="font-accent text-[11px] uppercase tracking-[0.14em] text-white/55 mt-0.5">
          {study.category}
        </p>
      </div>
    </button>
  );
}

function StatCounter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 1400;
    const steps = 40;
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
    <div ref={ref} className="py-12 md:py-14 px-4 md:px-8 text-center">
      <div className="text-4xl md:text-5xl font-display mb-2">
        {Number.isInteger(value) ? Math.floor(count) : count.toFixed(1)}
        {suffix && <span className="text-brand-accent">{suffix}</span>}
      </div>
      <div className="font-accent text-[11px] font-semibold uppercase tracking-[0.18em] text-white/65">
        {label}
      </div>
    </div>
  );
}

function ProcessStep({ num, title, desc, isLast }: { key?: React.Key; num: string; title: string; desc: string; isLast: boolean }) {
  return (
    <div className={`p-8 md:p-9 relative group bg-brand-surface ${!isLast ? 'border-b-2 md:border-b-0 md:border-e-2 border-brand-ink' : ''}`}>
      <div className="flex items-center justify-between mb-6">
        <div className="w-10 h-[3px] bg-brand-ink group-hover:w-16 group-hover:bg-brand-accent transition-all duration-300" />
        <span className="font-accent text-xs font-bold tracking-[0.16em] px-2.5 py-1 border border-brand-ink text-brand-ink bg-brand-bg group-hover:bg-brand-accent transition-colors duration-300">
          {num}
        </span>
      </div>
      <h3 className="text-2xl font-display uppercase text-brand-ink mb-3">{title}</h3>
      <p className="font-sans text-sm text-brand-secondary leading-relaxed">{desc}</p>
    </div>
  );
}

function TestimonialCard({ quote, name, role, index }: { key?: React.Key; quote: string; name: string; role: string; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06, duration: 0.4 }}
      className="bg-brand-surface p-9 border-2 border-brand-ink flex flex-col justify-between group shadow-[4px_4px_0px_#0E0E11]"
    >
      <div>
        <span className="text-4xl font-display text-brand-ink leading-none block mb-4">“</span>
        <p className="font-sans text-sm leading-relaxed text-brand-secondary mb-8">
          {quote}
        </p>
      </div>
      <div className="border-t border-brand-ink/15 pt-5 flex items-center gap-3.5">
        <div className="w-10 h-10 border border-brand-ink bg-brand-accent text-brand-ink flex items-center justify-center shrink-0">
          <span className="font-accent text-xs font-bold">{name.charAt(0)}</span>
        </div>
        <div>
          <p className="font-sans text-sm font-bold text-brand-ink">{name}</p>
          <p className="font-accent text-[10px] font-semibold text-brand-secondary uppercase tracking-wider">{role}</p>
        </div>
      </div>
    </motion.div>
  );
}
