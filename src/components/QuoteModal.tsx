import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { trackEvent } from '../lib/analytics';
import SendStep from './SendStep';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  planDetails: {
    title: string;
    price?: string;
    features?: string[];
  };
}

export default function QuoteModal({ isOpen, onClose, planDetails }: QuoteModalProps) {
  const { t } = useTranslation();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [brief, setBrief] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setPhone('');
    setBrief('');
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    trackEvent('quote_request', { plan: planDetails.title, price: planDetails.price });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-brand-ink/40 backdrop-blur-sm z-[100] cursor-pointer"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-[101] p-6">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="quote-modal-title"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="bg-brand-bg w-full max-w-4xl max-h-[90vh] overflow-y-auto pointer-events-auto card-elevation-lg relative"
            >
              {/* Close Button */}
              <button
                type="button"
                aria-label={t('quoteModal.closeLabel')}
                onClick={handleClose}
                className="absolute top-6 end-6 w-10 h-10 border border-brand-ink/20 bg-brand-surface flex items-center justify-center hover:bg-brand-ink hover:text-white transition-all duration-200 z-10"
              >
                <span className="material-symbols-outlined text-sm">close</span>
              </button>

              <div className="flex flex-col md:flex-row">
                {/* Left Side: Summary */}
                <div className="flex-1 p-10 md:p-12 bg-brand-surface border-b md:border-b-0 md:border-e border-brand-ink/12">
                  <span className="inline-block px-3 py-1 bg-brand-accent text-brand-ink border border-brand-ink/20 font-accent text-[10px] font-semibold uppercase tracking-[0.2em] mb-6">
                    {t('quoteModal.summaryBadge')}
                  </span>
                  <h2 id="quote-modal-title" className="text-3xl md:text-4xl font-display mb-8 text-brand-ink">
                    {planDetails.title}
                  </h2>

                  {planDetails.price && (
                    <div className="mb-10 pb-8 border-b border-brand-ink/10">
                      <span className="font-accent text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-secondary block mb-2">
                        {t('quoteModal.estimatedInvestment')}
                      </span>
                      <div className="text-4xl md:text-5xl font-display text-brand-ink">
                        {planDetails.price}
                      </div>
                    </div>
                  )}

                  {planDetails.features && planDetails.features.length > 0 && (
                    <div>
                      <span className="font-accent text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-secondary block mb-5">
                        {t('quoteModal.includedServices')}
                      </span>
                      <ul className="space-y-3.5">
                        {planDetails.features.map((f, i) => (
                          <li key={i} className="flex items-center gap-3 font-sans text-sm font-medium text-brand-ink">
                            <span className="w-2 h-2 bg-brand-accent border border-brand-ink rotate-45 shrink-0" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Right Side: Form or Confirmation */}
                <div className="flex-[1.2] p-10 md:p-12 bg-brand-bg">
                  <AnimatePresence mode="wait">
                    {!submitted ? (
                      <motion.div
                        key="quote-form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <h3 className="text-2xl font-display mb-8 text-brand-ink">
                          {t('quoteModal.yourDetails')}
                        </h3>
                        <form onSubmit={handleSubmit} className="space-y-6">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-1.5">
                              <label htmlFor="quote-name" className="font-accent text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-secondary block">
                                {t('quoteModal.nameLabel')}
                              </label>
                              <input
                                required
                                type="text"
                                id="quote-name"
                              value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full input-editorial text-sm text-brand-ink placeholder:text-brand-secondary/50"
                                placeholder={t('quoteModal.namePlaceholder')}
                              />
                            </div>
                            <div className="space-y-1.5">
                              <label htmlFor="quote-email" className="font-accent text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-secondary block">
                                {t('quoteModal.emailLabel')}
                              </label>
                              <input
                                required
                                type="email"
                                id="quote-email"
                              value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full input-editorial text-sm text-brand-ink placeholder:text-brand-secondary/50"
                                placeholder={t('quoteModal.emailPlaceholder')}
                              />
                            </div>
                          </div>

                          <div className="space-y-1.5">
                            <label htmlFor="quote-phone" className="font-accent text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-secondary block">
                              {t('quoteModal.phoneLabel')}
                            </label>
                            <input
                              required
                              type="tel"
                              id="quote-phone"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              className="w-full input-editorial text-sm text-brand-ink placeholder:text-brand-secondary/50"
                              placeholder={t('quoteModal.phonePlaceholder')}
                            />
                          </div>

                          <div className="space-y-2">
                            <label htmlFor="quote-brief" className="font-accent text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-secondary block">
                              {t('quoteModal.briefLabel')}
                            </label>
                            <textarea
                              id="quote-brief"
                              value={brief}
                              onChange={(e) => setBrief(e.target.value)}
                              className="w-full bg-brand-surface border border-brand-ink/20 p-4 min-h-[110px] font-sans focus:outline-none focus:border-brand-ink transition-colors text-sm text-brand-ink placeholder:text-brand-secondary/50"
                              placeholder={t('quoteModal.briefPlaceholder')}
                            />
                          </div>

                          <button
                            type="submit"
                            className="btn-lime w-full py-5 text-xs font-accent font-semibold uppercase tracking-[0.2em]"
                          >
                            {t('quoteModal.submit')}
                          </button>
                        </form>
                      </motion.div>
                    ) : (
                      <motion.div key="quote-send" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <SendStep
                          name={name}
                          subject={`Aapit: ${planDetails.title}`}
                          fields={[
                            [t('lead.name'), name],
                            [t('lead.email'), email],
                            [t('lead.phone'), phone],
                            [t('lead.plan'), [planDetails.title, planDetails.price].filter(Boolean).join(', ')],
                            [t('lead.service'), (planDetails.features ?? []).join(', ')],
                            [t('lead.message'), brief],
                          ]}
                          onEdit={() => setSubmitted(false)}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
