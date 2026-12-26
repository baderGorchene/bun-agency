import { useTranslation } from 'react-i18next';

/** Native <details>, so every answer is in the HTML that search engines and AI tools read. */
export default function FaqSection({ items, title }: { items: Array<{ q: string; a: string }>; title?: string }) {
  const { t } = useTranslation();

  return (
    <section className="faq">
      <div>
        <h2 className="faq-title">{title ?? t('faq.title')}</h2>
        <div className="faq-girl">
          <img src="/manga/reaction-1.webp" alt="" width={200} height={258} loading="lazy" />
          <p>{t('faq.bubble')}</p>
        </div>
      </div>

      <div className="self-start bg-white divide-y-3 divide-brand-ink border-3 border-brand-ink">
        {items.map(({ q, a }, i) => (
          <details key={q} open={i === 0} className="group">
            <summary className="px-6 md:px-8 py-5 md:py-6 flex items-center justify-between gap-6 cursor-pointer hover:bg-brand-bg transition-colors">
              <h3 className="font-sans text-lg md:text-xl font-bold text-brand-ink">{q}</h3>
              {/* A plus whose upright bar turns flat: an orange minus when open. */}
              <span
                aria-hidden="true"
                className="relative size-5 shrink-0 text-brand-accent before:absolute before:inset-x-0 before:top-1/2 before:h-[3px] before:-translate-y-1/2 before:bg-current after:absolute after:inset-x-0 after:top-1/2 after:h-[3px] after:-translate-y-1/2 after:rotate-90 after:bg-current after:transition-transform after:duration-300 group-open:after:rotate-0 motion-reduce:after:transition-none"
              />
            </summary>
            <p className="font-sans text-base md:text-lg leading-relaxed px-6 md:px-8 pb-7 max-w-3xl">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
