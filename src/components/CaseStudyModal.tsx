import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export interface CaseStudyData {
  num: string;
  title: string;
  category: string;
  metric: string;
  summary: string;
  deliverables: string[];
  service: string;
  image: string;
}

interface CaseStudyModalProps {
  study: CaseStudyData | null;
  onClose: () => void;
}

export default function CaseStudyModal({ study, onClose }: CaseStudyModalProps) {
  const { t } = useTranslation();

  return (
    <AnimatePresence>
      {study && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-brand-ink/45 backdrop-blur-sm z-[100] cursor-pointer"
          />

          <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-[101] p-6">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-study-title"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="bg-brand-bg w-full max-w-2xl max-h-[90vh] overflow-y-auto pointer-events-auto border-2 border-brand-ink shadow-[10px_10px_0px_#0E0E11] relative"
            >
              {/* Dark Poster Header */}
              <div className="bg-brand-ink text-white p-8 md:p-10 relative border-b-2 border-brand-ink overflow-hidden paper-ink-grain">
                <div className="bg-grid-dark absolute inset-0 pointer-events-none" />
                <button
                  type="button"
                  aria-label={t('caseStudy.close')}
                  onClick={onClose}
                  className="absolute top-6 end-6 w-10 h-10 border border-white/25 bg-brand-ink text-white flex items-center justify-center hover:bg-brand-accent hover:text-brand-ink hover:border-brand-accent transition-colors z-10 focus-visible:outline-brand-accent"
                >
                  <span className="material-symbols-outlined text-base">close</span>
                </button>

                <div className="relative z-10 pe-12">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="font-accent text-xs font-bold tracking-[0.2em] text-brand-accent">
                      {study.num}
                    </span>
                    <span className="font-accent text-[11px] font-semibold uppercase tracking-[0.18em] text-white/65">
                      {t('caseStudy.label')} · {study.category}
                    </span>
                  </div>

                  <h2 id="case-study-title" className="text-3xl md:text-5xl font-display uppercase leading-[0.95] text-white mb-6">
                    {study.title}
                  </h2>

                  <div className="inline-flex items-center gap-2.5 bg-brand-accent text-brand-ink px-3.5 py-1.5 border border-brand-ink">
                    <span className="font-accent text-[10px] font-bold uppercase tracking-[0.16em]">
                      {t('caseStudy.outcome')}:
                    </span>
                    <span className="font-accent text-xs font-bold uppercase tracking-[0.12em]">
                      {study.metric}
                    </span>
                  </div>
                </div>
              </div>

              {/* Project Image */}
              <div className="w-full aspect-[16/10] bg-brand-ink border-b-2 border-brand-ink overflow-hidden">
                <img
                  src={study.image}
                  alt={study.title}
                  className="w-full h-full object-cover block"
                />
              </div>

              {/* Body */}
              <div className="p-8 md:p-10 space-y-8">
                <p className="font-sans text-base text-brand-ink leading-relaxed">
                  {study.summary}
                </p>

                <div className="bg-brand-surface border-2 border-brand-ink p-6">
                  <span className="font-accent text-[11px] font-bold uppercase tracking-[0.18em] text-brand-secondary block mb-4">
                    {t('caseStudy.deliverables')}
                  </span>
                  <ul className="space-y-3">
                    {study.deliverables.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 font-sans text-sm font-medium text-brand-ink">
                        <span className="w-2 h-2 bg-brand-accent border border-brand-ink mt-1.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <Link
                    to={`/contact?service=${study.service}`}
                    onClick={onClose}
                    className="btn-lime px-8 py-4 text-xs font-accent font-semibold uppercase tracking-[0.18em]"
                  >
                    {t('caseStudy.cta')}
                  </Link>
                  <button
                    type="button"
                    onClick={onClose}
                    className="btn-outline px-6 py-4 text-xs font-accent font-semibold uppercase tracking-[0.18em]"
                  >
                    {t('caseStudy.close')}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
