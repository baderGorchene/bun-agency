import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useReducedMotion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import { buildBreadcrumbSchema } from '../lib/schema';
import { trackEvent } from '../lib/analytics';
import { EASE_EXPO, SPRING_PARALLAX } from '../lib/motion';

const SERVICE_KEYS = [
  'websites',
  'graphic-design',
  'video',
  'printing',
  'seo',
  'aeo',
  'full-package'
] as const;

type ServiceKey = typeof SERVICE_KEYS[number];

function isValidServiceKey(val: string | null): val is ServiceKey {
  return !!val && (SERVICE_KEYS as readonly string[]).includes(val);
}

interface InputFieldProps {
  label: string;
  placeholder: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  index?: number;
}

interface ContactInfoProps {
  icon: string;
  label: string;
  value: string;
  href?: string;
  index: number;
}

export default function Contact() {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const serviceParam = searchParams.get('service');
  const prefersReducedMotion = useReducedMotion();

  const { scrollY } = useScroll();
  const badgeRotate = useSpring(useTransform(scrollY, [0, 600], [0, 75]), SPRING_PARALLAX);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState<ServiceKey>(
    isValidServiceKey(serviceParam) ? serviceParam : 'websites'
  );
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isValidServiceKey(serviceParam)) {
      setService(serviceParam);
    }
  }, [serviceParam]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    trackEvent('form_submit', { form: 'contact', service });
  };

  const handleReset = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setDetails('');
  };

  const selectedServiceLabel = t(`contact.options.${service}`);
  const mailtoHref = `mailto:hello@aapit.com?subject=${encodeURIComponent(
    `[Aapit Brief] ${selectedServiceLabel}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nService: ${selectedServiceLabel}\n\nProject Details:\n${details}`
  )}`;

  return (
    <div className="relative min-h-screen overflow-hidden bg-brand-bg">
      <SeoHead
        title="Contact & Start a Project | Aapit"
        description="Start your small business website, brand design, video, print, SEO, or AI search project with Aapit. Reply within 24 hours."
        canonicalPath="/contact"
        schema={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ])}
      />
      <div className="max-w-7xl mx-auto px-6 py-20 md:py-28 md:px-12 relative z-10">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 items-start relative">

          {/* Left Column - Typography & Info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: EASE_EXPO }}
            className="lg:col-span-5 relative"
          >
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-7">
                <span className="w-5 h-1.5 bg-brand-accent border border-brand-ink block" />
                <span className="font-accent text-xs font-bold uppercase tracking-[0.22em] text-brand-ink">
                  {t('contact.label')}
                </span>
              </div>

              <h1 className="text-5xl md:text-[6.2rem] font-display uppercase text-brand-ink mb-8 leading-[0.9] tracking-tight relative">
                <span className="block">{t('contact.title1')}</span>
                <span className="inline-flex items-baseline flex-wrap mt-2">
                  <span className="bg-brand-accent text-brand-ink px-4 py-0.5 border-2 border-brand-ink inline-block">
                    {t('contact.title2')}
                  </span>
                  <span
                    aria-hidden="true"
                    className="w-4 h-4 md:w-5 md:h-5 bg-brand-ink inline-block ms-2.5 shrink-0"
                  />
                </span>
              </h1>

              <p className="font-sans text-lg md:text-xl text-brand-secondary max-w-md leading-relaxed mb-12 border-s-4 border-brand-ink ps-6 py-1">
                {t('contact.desc')}
              </p>

              <div className="space-y-5 relative">
                <ContactInfo
                  icon="mail"
                  label={t('contact.info.emailLabel')}
                  value={t('contact.info.emailValue')}
                  href="mailto:hello@aapit.com"
                  index={0}
                />
                <ContactInfo
                  icon="location_on"
                  label={t('contact.info.studioLabel')}
                  value={t('contact.info.studioValue')}
                  index={1}
                />
                <ContactInfo
                  icon="schedule"
                  label={t('contact.info.responseLabel')}
                  value={t('contact.info.responseValue')}
                  index={2}
                />
              </div>
            </div>
          </motion.div>

          {/* Right Column - Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.6, ease: EASE_EXPO }}
            className="lg:col-span-7 relative lg:ps-8"
          >
            <div className="bg-brand-surface p-8 md:p-12 card-elevation-md relative z-10">
              {/* Scroll-linked rotating Rabbit Emblem Badge */}
              <motion.div
                style={prefersReducedMotion ? undefined : { rotate: badgeRotate }}
                className="hidden md:flex absolute -top-7 -end-7 w-20 h-20 bg-brand-accent border-2 border-brand-ink rounded-full items-center justify-center p-2 shadow-[4px_4px_0px_#0E0E11] z-20 will-change-transform"
              >
                <img
                  src="/logo-lapainit.png"
                  alt="Aapit rabbit emblem"
                  width={512}
                  height={512}
                  className="w-full h-full object-contain"
                />
              </motion.div>

              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="form"
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.25 }}
                    onSubmit={handleSubmit}
                    className="space-y-8 relative z-10"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <InputField
                        label={t('contact.form.nameLabel')}
                        placeholder={t('contact.form.namePlaceholder')}
                        value={name}
                        onChange={setName}
                        index={0}
                      />
                      <InputField
                        label={t('contact.form.emailLabel')}
                        placeholder={t('contact.form.emailPlaceholder')}
                        type="email"
                        value={email}
                        onChange={setEmail}
                        index={1}
                      />
                    </div>

                    <div className="relative group">
                      <label className="font-accent text-[11px] font-bold uppercase tracking-[0.18em] text-brand-secondary block mb-2 group-focus-within:text-brand-ink transition-colors">
                        {t('contact.form.serviceLabel')}
                      </label>
                      <select
                        value={service}
                        onChange={(e) => setService(e.target.value as ServiceKey)}
                        className="w-full input-editorial bg-transparent appearance-none cursor-pointer text-brand-ink pe-8"
                      >
                        {SERVICE_KEYS.map((key) => (
                          <option key={key} value={key}>
                            {t(`contact.options.${key}`)}
                          </option>
                        ))}
                      </select>
                      <span className="material-symbols-outlined absolute end-0 bottom-3 text-lg pointer-events-none text-brand-secondary group-hover:text-brand-ink transition-colors">
                        expand_more
                      </span>
                    </div>

                    <div>
                      <label className="font-accent text-[11px] font-bold uppercase tracking-[0.18em] text-brand-secondary block mb-3">
                        {t('contact.form.detailsLabel')}
                      </label>
                      <textarea
                        rows={5}
                        value={details}
                        onChange={(e) => setDetails(e.target.value)}
                        className="w-full font-sans resize-none bg-brand-bg p-4 border-2 border-brand-ink/20 focus:outline-none focus:border-brand-ink transition-colors focus:bg-brand-surface text-brand-ink placeholder:text-brand-secondary/60"
                        placeholder={t('contact.form.detailsPlaceholder')}
                        required
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="btn-lime w-full py-5 text-xs font-accent font-semibold uppercase tracking-[0.2em] group"
                    >
                      <span className="flex items-center justify-center gap-3">
                        {t('contact.form.submit')}
                        <span className="material-symbols-outlined text-base transition-transform duration-300 group-hover:translate-x-1.5">
                          trending_flat
                        </span>
                      </span>
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-16 relative z-10 flex flex-col items-center"
                  >
                    <motion.div
                      className="relative mb-6 flex items-end justify-center"
                      initial={{ scale: 0.9, y: 12, opacity: 0 }}
                      animate={{ scale: 1, y: 0, opacity: 1 }}
                      transition={{ type: "spring", damping: 18 }}
                    >
                      <div
                        aria-hidden="true"
                        className="absolute bottom-2 w-32 h-32 rounded-full bg-brand-accent border-2 border-brand-ink"
                      />
                      <img
                        src="/mascot-paperplane.png"
                        alt="Aapit rabbit mascot holding a paper airplane to confirm your inquiry"
                        width={520}
                        height={576}
                        className="relative z-10 w-40 md:w-48 h-auto object-contain mx-auto block select-none pointer-events-none"
                      />
                    </motion.div>
                    <h2 className="text-4xl font-display uppercase mb-4 text-brand-ink">
                      {t('contact.success.title')}
                    </h2>
                    <p className="font-sans text-brand-secondary mb-10 max-w-md leading-relaxed">
                      {t('contact.success.desc', { name, service: selectedServiceLabel })}
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-4">
                      <a
                        href={mailtoHref}
                        className="btn-lime px-8 py-3.5 font-accent text-xs font-semibold uppercase tracking-[0.16em]"
                      >
                        {t('contact.success.openEmail')}
                      </a>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="btn-outline px-8 py-3.5 font-accent text-xs font-semibold uppercase tracking-[0.16em]"
                      >
                        {t('contact.success.sendAnother')}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </section>
      </div>
    </div>
  );
}

function InputField({ label, placeholder, type = "text", value, onChange, index = 0 }: InputFieldProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 + index * 0.06, duration: 0.4 }}
      className="relative group"
    >
      <label className="font-accent text-[11px] font-bold uppercase tracking-[0.18em] text-brand-secondary block mb-1.5 group-focus-within:text-brand-ink transition-colors">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full input-editorial text-brand-ink placeholder:text-brand-secondary/50"
        placeholder={placeholder}
        required
      />
    </motion.div>
  );
}

function ContactInfo({ icon, label, value, href, index }: ContactInfoProps) {
  const content = (
    <>
      <div className="w-12 h-12 border-2 border-brand-ink bg-brand-surface flex items-center justify-center group-hover:bg-brand-accent group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-hover:shadow-[3px_3px_0px_#0E0E11] transition-all duration-200 shrink-0">
        <span className="material-symbols-outlined text-xl text-brand-ink">{icon}</span>
      </div>
      <div>
        <span className="font-accent text-[10px] font-bold uppercase tracking-[0.18em] text-brand-secondary block mb-1">
          {label}
        </span>
        <span className="font-sans text-base font-medium text-brand-ink group-hover:underline">
          {value}
        </span>
      </div>
    </>
  );

  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.2 + index * 0.06, duration: 0.45 }}
    >
      {href ? (
        <a href={href} className="flex items-center gap-5 group w-fit">
          {content}
        </a>
      ) : (
        <div className="flex items-center gap-5 group">
          {content}
        </div>
      )}
    </motion.div>
  );
}
