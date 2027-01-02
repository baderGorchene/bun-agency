import React, { useEffect, useId, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import * as m from 'motion/react-m';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router';
import SeoHead from '../components/SeoHead';
import SendStep from '../components/SendStep';
import { SERVICES, SITE_EMAIL, WHATSAPP_NUMBER } from '../data/site';
import { buildBreadcrumbSchema, buildContactPageSchema } from '../lib/schema';
import { trackEvent } from '../lib/analytics';
import { ArtPanel, MangaHead, PanelArt } from '../components/MangaParts';

const SERVICE_KEYS: string[] = [...SERVICES.map((s) => s.slug), 'full-package'];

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
  const { state, hash, search } = useLocation();
  // Our own links use #service=, which search engines do not crawl as extra pages. Older outside links use ?service=.
  const wanted = state?.service ?? new URLSearchParams(hash.slice(1)).get('service') ?? new URLSearchParams(search).get('service');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('websites');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // After load, not as the first value: the prerendered page cannot know the service in the address.
  useEffect(() => {
    if (SERVICE_KEYS.includes(wanted)) setService(wanted);
  }, [wanted]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    trackEvent('form_submit', { form: 'contact', service });
  };

  const serviceLabel = (key: string) => t(key === 'full-package' ? 'contact.options.full-package' : `svc.${key}.title`);

  return (
    <div className="manga relative overflow-hidden">
      <SeoHead
        title={t('seo.contact.title')}
        description={t('seo.contact.desc')}
        path="/contact"
        schema={[
          buildContactPageSchema(t('seo.contact.title'), t('seo.contact.desc')),
          buildBreadcrumbSchema([
            { name: t('nav.home'), path: '/' },
            { name: t('nav.contact'), path: '/contact' },
          ]),
        ]}
      />
      <MangaHead
        lines={[t('contact.title1'), t('contact.title2')]}
        desc={t('contact.desc')}
        label={t('contact.label')}
        under={
              <div className="manga-infos">
                <ContactInfo
                  icon="mail"
                  label={t('contact.info.emailLabel')}
                  value={SITE_EMAIL}
                  href={`mailto:${SITE_EMAIL}`}
                  index={0}
                />
                {WHATSAPP_NUMBER && (
                  <ContactInfo
                    icon="chat"
                    label={t('contact.info.whatsappLabel')}
                    value={`+${WHATSAPP_NUMBER}`.replace(/^(\+216)(\d{2})(\d{3})(\d{3})$/, '$1 $2 $3 $4')}
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    index={1}
                  />
                )}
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
        }
      >
            <div className="manga-form">
              <ArtPanel caption={t('home.method.1')} className="form-art"><PanelArt name="method-1" focus="50% 30%" loading="eager" /></ArtPanel>
              <AnimatePresence mode="wait" initial={false}>
                {!submitted ? (
                  <m.form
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
                      <label htmlFor="contact-service" className="font-accent text-xs font-bold uppercase tracking-[0.18em] text-brand-secondary block mb-2 group-focus-within:text-brand-ink transition-colors">
                        {t('contact.form.serviceLabel')}
                      </label>
                      <select
                        id="contact-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full input-editorial bg-transparent appearance-none cursor-pointer text-brand-ink pe-8"
                      >
                        {SERVICE_KEYS.map((key) => (
                          <option key={key} value={key}>
                            {serviceLabel(key)}
                          </option>
                        ))}
                      </select>
                      <span className="material-symbols-outlined absolute end-0 rtl:right-auto rtl:left-0 bottom-3 text-lg pointer-events-none text-brand-secondary group-hover:text-brand-ink transition-colors">
                        expand_more
                      </span>
                    </div>

                    <div>
                      <label htmlFor="contact-details" className="font-accent text-xs font-bold uppercase tracking-[0.18em] text-brand-secondary block mb-3">
                        {t('contact.form.detailsLabel')}
                      </label>
                      <textarea
                        id="contact-details"
                        rows={5}
                        value={details}
                        onChange={(e) => setDetails(e.target.value)}
                        className="w-full font-sans resize-none bg-brand-bg p-4 border-2 border-brand-ink/20 focus:border-brand-ink transition-colors focus:bg-brand-surface text-brand-ink placeholder:text-brand-secondary/60"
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
                        <span className="material-symbols-outlined rtl:-scale-x-100 text-base transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true">
                          trending_flat
                        </span>
                      </span>
                    </button>
                  </m.form>
                ) : (
                  <m.div key="send" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <SendStep
                      name={name}
                      subject={`Aapit: ${serviceLabel(service)}`}
                      fields={[
                        [t('lead.name'), name],
                        [t('lead.email'), email],
                        [t('lead.service'), serviceLabel(service)],
                        [t('lead.message'), details],
                      ]}
                      onEdit={() => setSubmitted(false)}
                    />
                  </m.div>
                )}
              </AnimatePresence>
            </div>
      </MangaHead>
    </div>
  );
}

function InputField({ label, placeholder, type = "text", value, onChange, index = 0 }: InputFieldProps) {
  const id = useId();
  return (
    <m.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 + index * 0.06, duration: 0.4 }}
      className="relative group"
    >
      <label htmlFor={id} className="font-accent text-xs font-bold uppercase tracking-[0.18em] text-brand-secondary block mb-1.5 group-focus-within:text-brand-ink transition-colors">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full input-editorial text-brand-ink placeholder:text-brand-secondary/50"
        placeholder={placeholder}
        required
      />
    </m.div>
  );
}

function ContactInfo({ icon, label, value, href, index }: ContactInfoProps) {
  const content = (
    <>
      <div className="w-12 h-12 border-2 border-brand-ink bg-brand-surface flex items-center justify-center group-hover:bg-brand-accent group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-hover:shadow-[3px_3px_0px_#111111] transition-all duration-200 shrink-0">
        <span className="material-symbols-outlined text-xl text-brand-ink">{icon}</span>
      </div>
      <div>
        <span className="font-accent text-xs font-bold uppercase tracking-[0.18em] text-brand-secondary block mb-1">
          {label}
        </span>
        <span className="font-sans text-base font-medium text-brand-ink group-hover:underline">
          <bdi>{value}</bdi>
        </span>
      </div>
    </>
  );

  return (
    <m.div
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
    </m.div>
  );
}
