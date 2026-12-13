import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';

export default function FaqSection() {
  const { t } = useTranslation();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const items = [0, 1, 2, 3, 4].map((i) => ({
    num: `0${i + 1}`,
    q: t(`faq.items.${i}.q`),
    a: t(`faq.items.${i}.a`)
  }));

  return (
    <section className="mb-24">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
        <div>
          <span className="inline-block px-3 py-1 bg-brand-accent text-brand-ink border border-brand-ink font-accent text-[11px] font-bold uppercase tracking-[0.2em] mb-4">
            {t('faq.label')}
          </span>
          <h2 className="text-4xl md:text-5xl font-display uppercase text-brand-ink">
            {t('faq.title')}
          </h2>
        </div>
      </div>

      <div className="border-2 border-brand-ink bg-brand-surface divide-y-2 divide-brand-ink">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.num}>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="w-full p-6 md:p-8 flex items-center justify-between gap-6 text-start group hover:bg-brand-bg transition-colors"
              >
                <div className="flex items-start md:items-center gap-4 md:gap-6">
                  <span className="font-accent text-xs font-bold tracking-[0.16em] text-brand-secondary pt-1 md:pt-0 shrink-0">
                    {item.num}
                  </span>
                  <span className="font-sans text-base md:text-lg font-bold text-brand-ink">
                    {item.q}
                  </span>
                </div>
                <span
                  className={`w-8 h-8 border border-brand-ink flex items-center justify-center font-accent text-base font-bold shrink-0 transition-colors ${
                    isOpen
                      ? 'bg-brand-accent text-brand-ink'
                      : 'bg-brand-bg text-brand-ink group-hover:bg-brand-accent'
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
                    <p className="font-sans text-sm md:text-base text-brand-secondary leading-relaxed px-6 md:px-8 pb-7 ps-14 md:ps-18 max-w-3xl">
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
