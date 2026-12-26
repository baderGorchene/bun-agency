import { useTranslation } from 'react-i18next';

/** Native <details>, so every answer is in the HTML that search engines and AI tools read. */
export default function FaqSection({ items, title }: { items: Array<{ q: string; a: string; img?: string }>; title?: string }) {
  const { t } = useTranslation();

  return (
    <section>
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-5 h-1.5 bg-brand-accent border border-brand-ink block" />
          <span className="font-accent text-xs font-bold uppercase tracking-[0.22em] text-brand-ink">
            {t('faq.label')}
          </span>
        </div>
        <h2 className="text-4xl md:text-5xl font-display uppercase text-brand-ink">{title ?? t('faq.title')}</h2>
      </div>

      <div className="bg-brand-surface divide-y-2 divide-brand-ink card-elevation-sm">
        {items.map(({ q, a, img }, i) => (
          <details key={q} open={i === 0} className="group">
            <summary className="p-6 md:p-8 flex items-center justify-between gap-6 cursor-pointer hover:bg-brand-bg transition-colors">
              <h3 className="font-sans text-base md:text-lg font-bold text-brand-ink">{q}</h3>
              <span
                aria-hidden="true"
                className="w-8 h-8 border border-brand-ink bg-brand-bg group-open:bg-brand-accent group-open:rotate-45 flex items-center justify-center font-accent text-base font-bold shrink-0 transition-all"
              >
                +
              </span>
            </summary>
            <div className="flex items-end justify-between gap-4 px-6 md:px-8">
              <p className="font-sans text-sm md:text-base text-brand-secondary leading-relaxed pb-7 max-w-3xl">{a}</p>
              {img && <img src={img} alt="" width={200} height={258} loading="lazy" className="w-20 md:w-28 h-auto shrink-0" />}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
