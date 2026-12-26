import { Link, Outlet, useLocation } from 'react-router';
import { motion, AnimatePresence, useScroll } from 'motion/react';
import React, { useState, useEffect, useRef } from 'react';
import BunChatWidget from './BunChatWidget';
import { useTranslation } from 'react-i18next';
import { EASE_EXPO } from '../lib/motion';
import { trackEvent } from '../lib/analytics';
import { MARKETS, SOCIAL_URLS, SITE_EMAIL, WHATSAPP_NUMBER } from '../data/site';
import { LANGS, localePath } from '../i18n';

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
    <div className="min-h-screen flex flex-col relative text-brand-ink selection:bg-brand-accent selection:text-brand-ink">
      {/* Global tactile cotton/risograph paper tooth */}
      <div aria-hidden="true" className="paper-texture-overlay" />

      {/* Fixed height (--bar in index.css): the homepage cover and sliding pages are sized around it. */}
      <header className="bar">
        <Link to="/" className="bar-logo">
          <img src={LOGO_URL} alt="" width={512} height={512} />
          <span>AAPIT</span>
        </Link>

        <nav aria-label={t('nav.main')} className="bar-links">
          {NAV.map(([to, key]) => <NavLink key={to} to={to} label={t(key)} />)}
        </nav>

        <LanguageMenu />
        <Link to="/contact" onClick={() => trackEvent('booking_click', { source: 'header' })} className="bar-cta">
          {t('nav.startProject')}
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
            <motion.div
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
            </motion.div>
          )}
        </AnimatePresence>

        {/* Reading progress, drawn on the bar's bottom edge */}
        <motion.div
          className="bar-progress"
          style={{ scaleX: scrollYProgress }}
        />
      </header>

      <main className="flex-grow flex flex-col relative z-10">
        {/* initial={false}: built pages show their content at once, without waiting for JavaScript */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE_EXPO }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="manga manga-foot w-full bg-brand-ink text-white relative overflow-hidden">
        <div className="foot-copy">
          <div className="foot-main">
            <h2 className="cover-logo"><span>{t('footer.ctaHeadline')}</span></h2>
            <p className="max-w-xl mt-7 mb-6 text-lg leading-relaxed">{t('footer.ctaSub')}</p>
            <Link to="/contact" onClick={() => trackEvent('booking_click', { source: 'footer' })} className="btn-lime-dark gap-2.5 px-7 py-3.5 font-bold">
              {t('nav.startProject')}
              <span className="material-symbols-outlined rtl:-scale-x-100 text-xl" aria-hidden="true">arrow_forward</span>
            </Link>

            <div className="foot-links">
              <div>
                <h3>{t('footer.explore')}</h3>
                <Link to="/services">{t('nav.services')}</Link>
                <Link to="/pricing">{t('nav.pricing')}</Link>
                <Link to="/contact">{t('nav.contact')}</Link>
              </div>
              <div>
                <h3>{t('footer.markets')}</h3>
                <Link to={MARKETS.france.path}>{t('market.france.nav')}</Link>
                <Link to={MARKETS.tunisie.path}>{t('market.tunisie.nav')}</Link>
              </div>
              <div>
                <h3>{t('footer.contactTitle')}</h3>
                <OutLink label={SITE_EMAIL} href={`mailto:${SITE_EMAIL}`} />
                {WHATSAPP_NUMBER && <OutLink label="WhatsApp" href={`https://wa.me/${WHATSAPP_NUMBER}`} external />}
                <OutLink label="Instagram" href={SOCIAL_URLS.instagram} external />
              </div>
            </div>

            <div className="foot-legal">
              <p>{t('footer.copyright')}</p>
              <button type="button" onClick={() => setLegalModal('privacy')}>{t('footer.privacy')}</button>
              <button type="button" onClick={() => setLegalModal('terms')}>{t('footer.terms')}</button>
            </div>
          </div>
        </div>
        <div aria-hidden="true" className="foot-art">
          <img src="/manga/footer-girl.webp" alt="" width={588} height={1098} loading="lazy" className="manga-foot-girl" />
        </div>
      </footer>

      {/* Inline Legal Modal */}
      <AnimatePresence>
        {legalModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLegalModal(null)}
              className="fixed inset-0 bg-brand-ink/45 backdrop-blur-sm z-[120] cursor-pointer"
            />
            <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-[121] p-6">
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="legal-modal-title"
                initial={{ opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 12 }}
                transition={{ duration: 0.22, ease: EASE_EXPO }}
                className="manga bg-brand-bg w-full max-w-lg card-elevation-lg p-8 md:p-10 pointer-events-auto relative"
              >
                <span className="inline-block px-3 py-1 bg-brand-accent text-brand-ink border border-brand-ink font-accent text-sm font-bold mb-4">
                  AAPIT
                </span>
                <h2 id="legal-modal-title" className="text-xl sm:text-3xl font-display text-brand-ink mb-4">
                  {legalModal === 'privacy' ? t('legal.privacyTitle') : t('legal.termsTitle')}
                </h2>
                <p className="font-sans text-sm text-brand-secondary leading-relaxed mb-8">
                  {legalModal === 'privacy' ? t('legal.privacyBody') : t('legal.termsBody')}
                </p>
                <button
                  type="button"
                  onClick={() => setLegalModal(null)}
                  className="btn-lime px-6 py-3 text-sm font-accent font-semibold"
                >
                  {t('legal.close')}
                </button>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>

      <BunChatWidget />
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

function OutLink({ label, href, external = false }: { label: string; href: string; external?: boolean }) {
  return (
    <a
      href={href}
      dir="ltr"
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      onClick={() => trackEvent('outbound_click', { destination: href, label })}
    >
      {label}
    </a>
  );
}
