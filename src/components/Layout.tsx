import { Link, Outlet, useLocation } from 'react-router';
import { AnimatePresence, useScroll } from 'motion/react';
import * as m from 'motion/react-m';
import React, { Suspense, lazy, useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { EASE_EXPO } from '../lib/motion';
import { trackEvent } from '../lib/analytics';
import { MARKETS, SOCIAL_URLS, SITE_EMAIL, WHATSAPP_NUMBER } from '../data/site';
import { LANGS, localePath } from '../i18n';

const BunChatWidget = lazy(() => import('./BunChatWidget'));

const LOGO_URL = "/manga/logo-small.webp";

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const { t } = useTranslation();

  useEffect(() => {
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <div className="min-h-screen flex flex-col relative bg-brand-bg text-brand-ink selection:bg-brand-accent selection:text-brand-ink">
      {/* Global tactile cotton/risograph paper tooth */}
      <div aria-hidden="true" className="paper-texture-overlay" />

      {/* Subtle architectural background grid */}
      <div className="fixed inset-0 bg-grid-subtle pointer-events-none z-0 opacity-65" />

      {/* Fixed height (--bar in index.css): the homepage cover and sliding pages are sized around it. */}
      <header className="bar">
        <Link to="/" className="bar-logo">
          <img src={LOGO_URL} alt="" width={288} height={288} />
          <span>AAPIT</span>
        </Link>

        <nav aria-label={t('nav.main')} className="bar-links">
          {NAV.map(([to, key]) => <NavLink key={to} to={to} label={t(key)} />)}
        </nav>

        <LanguageMenu />
        <Link to="/contact" onClick={() => trackEvent('booking_click', { source: 'header' })} className="bar-cta">
          {t('nav.contact')}
        </Link>

        <button
          type="button"
          aria-label={t('nav.toggle')}
          aria-expanded={isMenuOpen}
          className="bar-menu"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span aria-hidden="true"><i /><i /></span>
        </button>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <m.div
              initial={{ height: 0 }}
              animate={{ height: 'auto' }}
              exit={{ height: 0 }}
              transition={{ duration: 0.25, ease: EASE_EXPO }}
              className="bar-sheet"
            >
              <nav aria-label={t('nav.main')}>
                {NAV.map(([to, key]) => <NavLink key={to} to={to} label={t(key)} />)}
              </nav>
              <Link to="/contact" className="bar-cta">{t('nav.startProject')}</Link>
            </m.div>
          )}
        </AnimatePresence>

        {/* Reading progress, drawn on the bar's bottom edge */}
        <m.div
          className="bar-progress"
          style={{ scaleX: scrollYProgress }}
        />
      </header>

      <main className="flex-grow flex flex-col relative z-10">
        {/* initial={false}: built pages show their content at once, without waiting for JavaScript */}
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={location.pathname}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE_EXPO }}
          >
            {/* Keeps the footer out of view while the next page's code loads. */}
            <Suspense fallback={<div className="min-h-screen" />}><Outlet /></Suspense>
          </m.div>
        </AnimatePresence>
      </main>

      {/* Poster-Inspired Dark CTA / Contact Footer */}
      <footer className="manga manga-foot w-full bg-brand-ink text-white border-t-2 border-brand-ink relative overflow-hidden paper-ink-grain">
        <img src="/manga/footer-girl.webp" alt="" width={588} height={1098} loading="lazy" className="manga-foot-girl" />
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-20 md:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pb-14 border-b border-white/15">
            {/* Left Vertical Rail */}
            <div className="lg:col-span-1 flex lg:flex-col items-center lg:items-start justify-between lg:justify-start gap-4">
              <div className="lg:hidden flex items-center gap-2.5 font-accent text-xs font-semibold uppercase tracking-[0.2em] text-white">
                <span className="w-2.5 h-2.5 bg-brand-accent inline-block shrink-0" />
                <span>{t('footer.verticalLine1')} {t('footer.verticalLine2')}</span>
              </div>
              <div className="hidden lg:flex items-center gap-3 writing-vertical font-accent text-xs font-semibold uppercase tracking-[0.22em] text-white/90 select-none">
                <span className="w-2.5 h-2.5 bg-brand-accent inline-block shrink-0" />
                <span>{t('footer.verticalLine1')} {t('footer.verticalLine2')}</span>
              </div>
            </div>

            {/* Center-Left CTA Headline + Brush Stroke */}
            <div className="lg:col-span-5 space-y-6">
              <p className="cover-logo">
                <span>{t('footer.ctaHeadline')}</span>
              </p>

              <p className="manga-head-desc text-brand-ink">
                {t('footer.ctaSub')}
              </p>

              <div className="pt-2">
                <Link
                  to="/contact"
                  className="btn-lime-dark px-8 py-3.5 text-xs font-accent font-semibold uppercase tracking-[0.18em]"
                >
                  {t('nav.startProject')}
                </Link>
              </div>
            </div>

            {/* Contact & Links Stack */}
            <div className="lg:col-span-3 space-y-4">
              <span className="font-accent text-xs font-semibold uppercase tracking-[0.22em] text-white block mb-4">
                {t('footer.contactTitle')}
              </span>
              <div className="flex flex-col gap-3">
                <FooterBadgeRow icon="mail" label={SITE_EMAIL.toUpperCase()} href={`mailto:${SITE_EMAIL}`} />
                {WHATSAPP_NUMBER && (
                  <FooterBadgeRow icon="chat" label="WHATSAPP" href={`https://wa.me/${WHATSAPP_NUMBER}`} external />
                )}
                <FooterRouteBadgeRow icon="layers" label={t('nav.services').toUpperCase()} to="/services" />
                <FooterRouteBadgeRow icon="sell" label={t('nav.pricing').toUpperCase()} to="/pricing" />
                <FooterRouteBadgeRow icon="location_on" label={t('market.france.nav').toUpperCase()} to={MARKETS.france.path} />
                <FooterRouteBadgeRow icon="location_on" label={t('market.tunisie.nav').toUpperCase()} to={MARKETS.tunisie.path} />
                <FooterBadgeRow icon="photo_camera" label="INSTAGRAM" href={SOCIAL_URLS.instagram} external />
              </div>
            </div>
          </div>

          <div className="pt-7 max-sm:pe-[45%] flex flex-col xl:flex-row items-start xl:items-center gap-4 xl:gap-10 text-xs font-accent uppercase tracking-[0.14em] text-white/80">
            <p>{t('footer.copyright')}</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="hover:text-brand-accent transition-colors uppercase"
              >
                {t('footer.privacy')}
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('terms')}
                className="hover:text-brand-accent transition-colors uppercase"
              >
                {t('footer.terms')}
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Inline Legal Modal */}
      <AnimatePresence>
        {legalModal && (
          <>
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLegalModal(null)}
              className="fixed inset-0 bg-brand-ink/45 backdrop-blur-sm z-[120] cursor-pointer"
            />
            <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-[121] p-6">
              <m.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="legal-modal-title"
                initial={{ opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 12 }}
                transition={{ duration: 0.22, ease: EASE_EXPO }}
                className="manga bg-brand-bg w-full max-w-lg card-elevation-lg p-8 md:p-10 pointer-events-auto relative"
              >
                <span className="inline-block px-3 py-1 bg-brand-accent text-brand-ink border border-brand-ink font-accent text-xs font-bold uppercase tracking-[0.2em] mb-4">
                  AAPIT
                </span>
                <h2 id="legal-modal-title" className="text-xl sm:text-3xl font-display uppercase text-brand-ink mb-4">
                  {legalModal === 'privacy' ? t('legal.privacyTitle') : t('legal.termsTitle')}
                </h2>
                <p className="font-sans text-sm text-brand-secondary leading-relaxed mb-8">
                  {legalModal === 'privacy' ? t('legal.privacyBody') : t('legal.termsBody')}
                </p>
                <button
                  type="button"
                  onClick={() => setLegalModal(null)}
                  className="btn-lime px-6 py-3 text-xs font-accent font-semibold uppercase tracking-[0.16em]"
                >
                  {t('legal.close')}
                </button>
              </m.div>
            </div>
          </>
        )}
      </AnimatePresence>

      <Suspense><BunChatWidget /></Suspense>
    </div>
  );
}

/** Real links, not buttons: each language is a separate page that search engines can follow. */
const LANG_NAMES = { fr: 'Français', en: 'English', ar: 'العربية' };

/** Drop-down list of real links, so search engines can still follow every language. */
function LanguageMenu() {
  const { t, i18n } = useTranslation();
  const { pathname } = useLocation();
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const close = (e: Event) => {
      const menu = ref.current!;
      if (!menu.open) return;
      if (e instanceof KeyboardEvent) {
        if (e.key !== 'Escape') return;
        menu.querySelector('summary')!.focus();
      } else if (menu.contains(e.target as Node)) return;
      menu.open = false;
    };
    const events = ['pointerdown', 'focusin', 'keydown'];
    events.forEach((name) => document.addEventListener(name, close));
    return () => events.forEach((name) => document.removeEventListener(name, close));
  }, []);

  return (
    <details ref={ref} className="bar-lang">
      <summary aria-label={`${t('nav.language')}: ${LANG_NAMES[i18n.language as keyof typeof LANG_NAMES]}`}>
        {{ fr: 'FR', en: 'EN', ar: 'عربي' }[i18n.language]}
      </summary>
      <nav aria-label={t('nav.language')}>
        {LANGS.map((l) => (
          <a
            key={l}
            href={localePath(l, pathname)}
            hrefLang={l}
            lang={l}
            aria-current={l === i18n.language ? 'true' : undefined}
            onClick={() => trackEvent('language_change', { language: l })}
          >
            {LANG_NAMES[l]}
          </a>
        ))}
      </nav>
    </details>
  );
}

const NAV = [['/', 'nav.home'], ['/services', 'nav.services'], ['/pricing', 'nav.pricing']] as const;

function NavLink({ to, label }: { key?: React.Key; to: string; label: string }) {
  const { pathname } = useLocation();
  const active = to === '/' ? pathname === '/' : pathname.startsWith(to);
  return <Link to={to} aria-current={active ? 'page' : undefined} className="bar-link">{label}</Link>;
}

function FooterBadgeRow({
  icon,
  label,
  href,
  external = false
}: {
  icon: string;
  label: string;
  href: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      onClick={() => trackEvent('outbound_click', { destination: href, label })}
      className="flex items-center gap-3 group w-fit focus-visible:outline-brand-accent"
    >
      <span className="material-symbols-outlined text-[18px] text-white/80 group-hover:text-brand-accent transition-colors duration-200">{icon}</span>
      <span className="font-accent text-xs font-medium tracking-[0.12em] text-white/80 group-hover:text-brand-accent group-hover:translate-x-0.5 transition-all duration-200">
        {label}
      </span>
    </a>
  );
}

function FooterRouteBadgeRow({ icon, label, to }: { icon: string; label: string; to: string }) {
  return (
    <Link
      to={to}
      className="flex items-center gap-3 group w-fit focus-visible:outline-brand-accent"
    >
      <span className="material-symbols-outlined text-[18px] text-white/80 group-hover:text-brand-accent transition-colors duration-200">{icon}</span>
      <span className="font-accent text-xs font-medium tracking-[0.12em] text-white/80 group-hover:text-brand-accent group-hover:translate-x-0.5 transition-all duration-200">
        {label}
      </span>
    </Link>
  );
}
