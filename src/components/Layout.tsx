import { Link, Outlet, useLocation } from 'react-router';
import { motion, AnimatePresence, useScroll } from 'motion/react';
import { useState, useEffect } from 'react';
import BunChatWidget from './BunChatWidget';
import { useTranslation } from 'react-i18next';
import { EASE_EXPO, SPRING_TACTILE } from '../lib/motion';
import { trackEvent } from '../lib/analytics';
import { MARKETS, SOCIAL_URLS, SITE_EMAIL, WHATSAPP_NUMBER } from '../data/site';
import { LANGS, localePath } from '../i18n';

const LOGO_URL = "/logo-lapainit.png";

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const { t } = useTranslation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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

      <header
        className={`w-full sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-brand-bg/95 backdrop-blur-md border-b-2 border-brand-ink py-3'
            : 'bg-brand-bg/85 backdrop-blur-sm border-b border-brand-ink/15 py-4'
        }`}
      >
        <div className="flex justify-between items-center max-w-7xl mx-auto px-6 md:px-12 relative z-30">
          <Link to="/" className="group flex items-center gap-3">
            <motion.img
              src={LOGO_URL}
              alt=""
              width={512}
              height={512}
              whileHover={{ rotate: -6, scale: 1.06 }}
              transition={SPRING_TACTILE}
              className="w-10 h-10 md:w-11 md:h-11 block object-contain shrink-0"
            />
            <span className="brand-font-lock text-sm md:text-base font-bold uppercase tracking-[0.22em] text-brand-ink">
              Aapit
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav aria-label={t('nav.main')} className="hidden lg:flex items-center gap-8 font-accent text-xs font-semibold uppercase tracking-[0.16em] ms-auto">
            <NavLink to="/" label={t('nav.home')} active={location.pathname === '/'} />
            <NavLink to="/services" label={t('nav.services')} active={location.pathname.startsWith('/services')} />
            <NavLink to="/work" label={t('nav.work')} active={location.pathname.startsWith('/work')} />
            <NavLink to="/pricing" label={t('nav.pricing')} active={location.pathname === '/pricing'} />
          </nav>

          {/* Actions */}
          <div className="hidden lg:flex items-center gap-6 ms-10">
            <LanguageLinks />
            <Link
              to="/contact"
              onClick={() => trackEvent('booking_click', { source: 'header' })}
              className="btn-lime px-6 py-2.5 text-xs font-accent font-semibold uppercase tracking-[0.14em]"
            >
              {t('nav.contact')}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={t('nav.toggle')}
            aria-expanded={isMenuOpen}
            className="lg:hidden text-brand-ink w-10 h-10 flex items-center justify-center border-2 border-brand-ink bg-brand-surface shadow-[2px_2px_0px_#0E0E11]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <motion.div
              animate={isMenuOpen ? "open" : "closed"}
              className="w-5 h-4 flex flex-col justify-between"
            >
              <motion.span variants={{ closed: { rotate: 0, y: 0 }, open: { rotate: 45, y: 7 } }} className="w-full h-0.5 bg-brand-ink origin-center" />
              <motion.span variants={{ closed: { opacity: 1 }, open: { opacity: 0 } }} className="w-full h-0.5 bg-brand-ink" />
              <motion.span variants={{ closed: { rotate: 0, y: 0 }, open: { rotate: -45, y: -7 } }} className="w-full h-0.5 bg-brand-ink origin-center" />
            </motion.div>
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: EASE_EXPO }}
              className="absolute top-full start-0 w-full bg-brand-bg border-b-2 border-brand-ink overflow-hidden lg:hidden z-40 shadow-[0px_8px_0px_rgba(14,14,17,0.12)]"
            >
              <div className="p-8 flex flex-col gap-5">
                {[
                  { to: '/', label: t('nav.home') },
                  { to: '/services', label: t('nav.services') },
                  { to: '/work', label: t('nav.work') },
                  { to: '/pricing', label: t('nav.pricing') },
                  { to: '/contact', label: t('nav.contact') }
                ].map((item, i) => (
                  <motion.div
                    key={item.to}
                    initial={{ x: -16, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.05, ease: EASE_EXPO }}
                  >
                    <Link
                      to={item.to}
                      className="text-3xl font-display text-brand-ink hover:ps-3 transition-all duration-300 inline-block"
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}

                <div className="pt-4 border-t border-brand-ink/10 flex items-center justify-between">
                  <LanguageLinks />
                </div>

                <Link
                  to="/contact"
                  className="btn-lime text-center py-4 text-xs font-accent font-semibold uppercase tracking-[0.16em] mt-2"
                >
                  {t('nav.startProject')}
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scroll Progress Bar underneath Navbar */}
        <motion.div
          className="absolute bottom-[-2px] start-0 h-[3px] bg-brand-accent origin-left z-10 pointer-events-none w-full"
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

      {/* Poster-Inspired Dark CTA / Contact Footer */}
      <footer className="w-full bg-brand-ink text-white border-t-2 border-brand-ink relative overflow-hidden paper-ink-grain">
        <div className="bg-grid-dark absolute inset-0 pointer-events-none" />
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
              <h2 className="text-4xl md:text-5xl xl:text-[3.4rem] font-display uppercase leading-[0.95] text-brand-accent tracking-tight">
                {t('footer.ctaHeadline')}
              </h2>

              {/* Crisp organic white brush underline */}
              <svg
                viewBox="0 0 340 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-64 md:w-80 h-3 text-white"
                aria-hidden="true"
              >
                <motion.path
                  d="M2 10.5C74 4.5 198 2.5 338 8.5"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.75, ease: EASE_EXPO }}
                />
              </svg>

              <p className="font-sans text-sm md:text-base text-white/75 max-w-md leading-relaxed">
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

            {/* Center-Right Contact & Links Stack */}
            <div className="lg:col-span-4 space-y-4">
              <span className="font-accent text-xs font-semibold uppercase tracking-[0.22em] text-white block mb-4">
                {t('footer.contactTitle')}
              </span>
              <div className="flex flex-col gap-3">
                <FooterBadgeRow icon="mail" label={SITE_EMAIL.toUpperCase()} href={`mailto:${SITE_EMAIL}`} />
                {WHATSAPP_NUMBER && (
                  <FooterBadgeRow icon="chat" label="WHATSAPP" href={`https://wa.me/${WHATSAPP_NUMBER}`} external />
                )}
                <FooterRouteBadgeRow icon="layers" label={t('nav.services').toUpperCase()} to="/services" />
                <FooterRouteBadgeRow icon="grid_view" label={t('nav.work').toUpperCase()} to="/work" />
                <FooterRouteBadgeRow icon="sell" label={t('nav.pricing').toUpperCase()} to="/pricing" />
                <FooterRouteBadgeRow icon="location_on" label={t('market.france.nav').toUpperCase()} to={MARKETS.france.path} />
                <FooterRouteBadgeRow icon="location_on" label={t('market.tunisie.nav').toUpperCase()} to={MARKETS.tunisie.path} />
                <FooterBadgeRow icon="photo_camera" label="INSTAGRAM" href={SOCIAL_URLS.instagram} external />
                <FooterBadgeRow icon="work" label="LINKEDIN" href={SOCIAL_URLS.linkedin} external />
                <FooterBadgeRow icon="palette" label="BEHANCE" href={SOCIAL_URLS.behance} external />
              </div>
            </div>

            {/* Far-Right Circular Rotating Seal + Barcode */}
            <div className="lg:col-span-2 flex flex-col items-start lg:items-end justify-between gap-6">
              <div className="relative w-28 h-28 flex items-center justify-center">
                <motion.svg
                  viewBox="0 0 120 120"
                  className="w-full h-full text-white"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
                  aria-hidden="true"
                >
                  <defs>
                    <path
                      id="aapit-seal-path"
                      d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                    />
                  </defs>
                  <circle cx="60" cy="60" r="56" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
                  <text
                    fill="currentColor"
                    fontSize="8.2"
                    fontWeight="600"
                    letterSpacing="2.4"
                    className="font-accent uppercase"
                  >
                    <textPath href="#aapit-seal-path" startOffset="0%">
                      {t('footer.seal')}
                    </textPath>
                  </text>
                </motion.svg>
                <div className="absolute w-14 h-14 bg-brand-accent rounded-full p-1.5 flex items-center justify-center border border-brand-ink">
                  <img
                    src={LOGO_URL}
                    alt=""
                    width={512}
                    height={512}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              {/* Crisp White Barcode Graphic */}
              <svg
                viewBox="0 0 120 34"
                className="w-28 h-8 text-white/90"
                fill="currentColor"
                aria-hidden="true"
              >
                <rect x="0" y="0" width="3" height="34" />
                <rect x="6" y="0" width="2" height="34" />
                <rect x="11" y="0" width="5" height="34" />
                <rect x="19" y="0" width="2" height="34" />
                <rect x="24" y="0" width="4" height="34" />
                <rect x="31" y="0" width="1.5" height="34" />
                <rect x="36" y="0" width="6" height="34" />
                <rect x="45" y="0" width="2" height="34" />
                <rect x="50" y="0" width="3.5" height="34" />
                <rect x="57" y="0" width="2" height="34" />
                <rect x="62" y="0" width="5" height="34" />
                <rect x="70" y="0" width="1.5" height="34" />
                <rect x="74" y="0" width="4" height="34" />
                <rect x="81" y="0" width="2" height="34" />
                <rect x="86" y="0" width="6" height="34" />
                <rect x="95" y="0" width="2" height="34" />
                <rect x="100" y="0" width="4" height="34" />
                <rect x="107" y="0" width="2" height="34" />
                <rect x="112" y="0" width="4" height="34" />
                <rect x="118" y="0" width="2" height="34" />
              </svg>
            </div>
          </div>

          <div className="pt-7 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-[11px] font-accent uppercase tracking-[0.14em] text-white/55">
            <p>{t('footer.copyright')}</p>
            <div className="flex items-center gap-6">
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
                className="bg-brand-bg w-full max-w-lg card-elevation-lg p-8 md:p-10 pointer-events-auto relative"
              >
                <span className="inline-block px-3 py-1 bg-brand-accent text-brand-ink border border-brand-ink font-accent text-[10px] font-bold uppercase tracking-[0.2em] mb-4">
                  AAPIT
                </span>
                <h2 id="legal-modal-title" className="text-3xl font-display uppercase text-brand-ink mb-4">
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
function LanguageLinks() {
  const { t, i18n } = useTranslation();
  const { pathname } = useLocation();
  return (
    <nav aria-label={t('nav.language')} className="flex items-center gap-3 font-accent text-xs font-semibold tracking-[0.1em]">
      {LANGS.map((l) => (
        <a
          key={l}
          href={localePath(l, pathname)}
          hrefLang={l}
          lang={l}
          aria-label={{ fr: 'Français', en: 'English', ar: 'العربية' }[l]}
          aria-current={l === i18n.language ? 'true' : undefined}
          onClick={() => trackEvent('language_change', { language: l })}
          className="py-2 text-brand-secondary hover:text-brand-ink aria-[current]:text-brand-ink aria-[current]:border-b-2 border-brand-accent transition-colors"
        >
          {{ fr: 'FR', en: 'EN', ar: 'عربي' }[l]}
        </a>
      ))}
    </nav>
  );
}

function NavLink({ to, label, active }: { to: string; label: string; active: boolean }) {
  return (
    <Link
      to={to}
      className={`relative py-2 transition-colors duration-200 group ${
        active ? 'text-brand-ink' : 'text-brand-secondary hover:text-brand-ink'
      }`}
    >
      <span className="relative z-10">{label}</span>
      {active ? (
        <motion.span
          layoutId="nav-active-bar"
          transition={SPRING_TACTILE}
          className="absolute -bottom-1 start-0 h-[3px] w-full bg-brand-accent"
        />
      ) : (
        <span className="absolute -bottom-1 start-0 h-[3px] w-0 bg-brand-ink/30 transition-all duration-200 group-hover:w-full" />
      )}
    </Link>
  );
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
      <span className="w-7 h-7 rounded-full border border-white/30 flex items-center justify-center text-white/80 group-hover:bg-brand-accent group-hover:text-brand-ink group-hover:border-brand-accent transition-all duration-200 group-hover:scale-105">
        <span className="material-symbols-outlined text-[14px]">{icon}</span>
      </span>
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
      <span className="w-7 h-7 rounded-full border border-white/30 flex items-center justify-center text-white/80 group-hover:bg-brand-accent group-hover:text-brand-ink group-hover:border-brand-accent transition-all duration-200 group-hover:scale-105">
        <span className="material-symbols-outlined text-[14px]">{icon}</span>
      </span>
      <span className="font-accent text-xs font-medium tracking-[0.12em] text-white/80 group-hover:text-brand-accent group-hover:translate-x-0.5 transition-all duration-200">
        {label}
      </span>
    </Link>
  );
}
