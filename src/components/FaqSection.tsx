import { useTranslation } from 'react-i18next';

/** Native <details>, so every answer is in the HTML that search engines and AI tools read. */
export default function FaqSection({ items, title }: { items: Array<{ q: string; a: string; img?: { src: string; height: number } }>; title?: string }) {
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
              {/* A plus whose upright bar turns flat: an orange minus when open. */}
              <span
                aria-hidden="true"
                className="relative size-5 shrink-0 text-brand-ink group-open:text-brand-accent transition-colors before:absolute before:inset-x-0 before:top-1/2 before:h-[3px] before:-translate-y-1/2 before:bg-current after:absolute after:inset-x-0 after:top-1/2 after:h-[3px] after:-translate-y-1/2 after:rotate-90 after:bg-current after:transition-transform after:duration-300 group-open:after:rotate-0 motion-reduce:after:transition-none"
              />
            </summary>
            <div className="flex items-end justify-between gap-4 px-6 md:px-8">
              <p className="font-sans text-sm md:text-base text-brand-secondary leading-relaxed pb-7 max-w-3xl">{a}</p>
              {img && <img {...img} alt="" width={200} loading="lazy" className="w-20 md:w-28 h-auto shrink-0" />}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
