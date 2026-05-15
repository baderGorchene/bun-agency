import { Link, Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll } from 'motion/react';
import { useState, useEffect } from 'react';
import BunChatWidget from './BunChatWidget';
import { useTranslation } from 'react-i18next';
import { Dropdown } from './Dropdown';

const LOGO_URL = "/logo-bun.png";

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  useEffect(() => {
    document.documentElement.dir = 'ltr';
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  return (
    <div className="min-h-screen flex flex-col relative noise-overlay selection:bg-brand-primary selection:text-white">
      {/* Decorative Grid Lines */}
      <div className="fixed inset-0 bg-grid-subtle pointer-events-none z-0 opacity-40" />

      <header
        className={`w-full sticky top-0 z-50 transition-all duration-500 border-b ${isScrolled ? 'bg-[#f4f2e5]/90 backdrop-blur-md border-brand-primary py-2' : 'bg-transparent border-transparent py-4'
          }`}
      >
        <div className="flex justify-between items-center max-w-7xl mx-auto px-6 md:px-12 relative">
          <Link to="/" className="hover:opacity-80 transition-all duration-500 relative group flex items-center gap-4">
            <img src={LOGO_URL} alt="Bun Agency" className="h-9 md:h-11 w-auto relative z-10 transition-transform duration-500 group-hover:scale-105" />
            <span className="brand-font-lock text-[11px] font-bold uppercase tracking-[0.2em] text-brand-primary relative z-10">
              Bun Agency
            </span>
            <motion.div
              className="absolute -inset-3 bg-brand-primary/5 rounded-xl scale-0 group-hover:scale-100 transition-transform duration-500 blur-sm"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-12 font-sans text-xs font-bold uppercase tracking-[0.2em] ml-auto">
            <NavLink to="/services" label={t('nav.services')} active={location.pathname === '/services'} />
            <NavLink to="/pricing" label={t('nav.pricing')} active={location.pathname === '/pricing'} />
            <NavLink to="/contact" label={t('nav.contact')} active={location.pathname === '/contact'} />
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-6 ml-12">
            <Dropdown
              options={[
                { value: 'en', label: 'English' },
                { value: 'fr', label: 'Français' },
                { value: 'ar', label: 'العربية' }
              ]}
              value={i18n.language}
              onChange={(val) => i18n.changeLanguage(val)}
              align="right"
            />
            <Link
              to="/contact"
              className="btn-invert px-8 py-3 text-[10px] font-bold uppercase tracking-[0.25em]"
            >
              {t('nav.contact')}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-brand-primary w-10 h-10 flex items-center justify-center border border-brand-primary/20 rounded-full"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <motion.div
              animate={isMenuOpen ? "open" : "closed"}
              className="w-5 h-4 flex flex-col justify-between"
            >
              <motion.span variants={{ closed: { rotate: 0, y: 0 }, open: { rotate: 45, y: 7 } }} className="w-full h-0.5 bg-brand-primary origin-center" />
              <motion.span variants={{ closed: { opacity: 1 }, open: { opacity: 0 } }} className="w-full h-0.5 bg-brand-primary" />
              <motion.span variants={{ closed: { rotate: 0, y: 0 }, open: { rotate: -45, y: -7 } }} className="w-full h-0.5 bg-brand-primary origin-center" />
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
              className="absolute top-full left-0 w-full bg-[#f4f2e5] border-b border-brand-primary overflow-hidden md:hidden z-40 bg-diagonal-stripe"
            >
              <div className="p-8 flex flex-col gap-8">
                {['Services', 'Pricing', 'Contact'].map((item, i) => (
                  <motion.div
                    key={item}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <Link
                      to={`/${item.toLowerCase()}`}
                      className="text-4xl font-serif text-brand-primary hover:pl-4 transition-all duration-300"
                    >
                      {item}
                    </Link>
                  </motion.div>
                ))}
                <Link to="/contact" className="btn-invert text-center py-5 text-sm font-bold uppercase tracking-widest mt-4">
                  {t('nav.startProject')}
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scroll Progress Bar underneath Navbar */}
        <motion.div
          className="absolute bottom-[-1px] left-0 h-[2px] bg-brand-primary origin-left z-50 w-full"
          style={{ scaleX: scrollYProgress }}
        />
      </header>

      <main className="flex-grow flex flex-col relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="w-full border-t border-brand-primary/20 mt-24 relative bg-brand-paper">
        <div className="bg-diagonal-stripe absolute inset-0 opacity-30" />
        <div className="max-w-7xl mx-auto px-6 py-6 md:px-12 relative">
          <div className="flex flex-col items-center gap-6">
            <div className="flex flex-col items-center gap-4 w-full">
              <div className="flex flex-col items-center group w-full text-center">
                <img
                  src={LOGO_URL}
                  alt="Bun Agency"
                  className="h-32 md:h-48 w-auto grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 cursor-pointer object-contain"
                />
                <span className="brand-font-lock text-[30px] md:text-[50px] font-bold uppercase tracking-[0.5em] text-brand-primary/60 group-hover:text-brand-primary transition-colors duration-700">
                  Bun Agency
                </span>
              </div>
              <div className="max-w-2xl space-y-8 text-center">
                <p className="text-brand-secondary leading-relaxed text-lg md:text-xl font-medium italic">
                  {t('footer.desc')}
                </p>
                <div className="flex justify-center gap-8">
                  <SocialIcon icon="alternate_email" />
                  <SocialIcon icon="public" />
                  <SocialIcon icon="language" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-16 md:gap-32 w-full pt-20 border-t border-brand-primary/10">
              <div className="flex flex-col gap-6">
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-primary/40">{t('footer.connect')}</span>
                <div className="flex flex-col gap-3 font-medium">
                  <FooterLink label="Instagram" href="#" />
                  <FooterLink label="LinkedIn" href="#" />
                  <FooterLink label="Behance" href="#" />
                </div>
              </div>
              <div className="flex flex-col gap-6">
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-primary/40">{t('footer.company')}</span>
                <div className="flex flex-col gap-3 font-medium">
                  <FooterLink label={t('footer.journal')} href="#" />
                  <FooterLink label={t('footer.privacy')} href="#" />
                  <FooterLink label={t('footer.terms')} href="#" />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-20 pt-8 border-t border-brand-primary/10 flex flex-col sm:flex-row justify-between gap-4 text-[10px] font-bold uppercase tracking-widest text-brand-secondary/60">
            <p>{t('footer.copyright')}</p>
            <p>{t('footer.builtWith')}</p>
          </div>
        </div>
      </footer>

      <BunChatWidget />
    </div>
  );
}

function NavLink({ to, label, active }: { to: string, label: string, active: boolean }) {
  return (
    <Link
      to={to}
      className={`relative py-2 transition-all duration-300 group ${active ? 'text-brand-primary' : 'text-brand-secondary hover:text-brand-primary'}`}
    >
      <span className="relative z-10">{label}</span>
      <motion.div
        className={`absolute -bottom-1 left-0 h-[2px] bg-brand-primary transition-all duration-300 ${active ? 'w-full' : 'w-0 group-hover:w-full'}`}
      />
    </Link>
  );
}

function FooterLink({ label, href }: { label: string, href: string }) {
  return (
    <a
      href={href}
      className="text-brand-secondary hover:text-brand-primary transition-all duration-300 relative inline-block group"
    >
      {label}
      <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-brand-primary transition-all duration-300 group-hover:w-full" />
    </a>
  );
}

function SocialIcon({ icon }: { icon: string }) {
  return (
    <div className="w-10 h-10 rounded-xl border border-brand-primary/10 flex items-center justify-center hover:bg-brand-primary hover:text-white hover:border-brand-primary transition-all duration-500 cursor-pointer group hover:shadow-lg hover:shadow-brand-primary/10">
      <span className="material-symbols-outlined text-base transition-transform duration-500 group-hover:rotate-12">{icon}</span>
    </div>
  );
}
