import { SERVICES } from '../data/site';
import { ServiceCard } from './MangaParts';

export function RelatedServices({ slugs, heading }: { slugs: string[]; heading: string }) {
  const items = SERVICES.filter((s) => slugs.includes(s.slug));
  if (items.length === 0) return null;

  return (
    <section className="pt-14 border-t-2 border-brand-ink">
      <div className="flex items-center gap-3 mb-7">
        <span className="w-5 h-1.5 bg-brand-accent border border-brand-ink block" />
        <h2 className="text-2xl md:text-3xl font-display text-brand-ink">{heading}</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map((s) => <ServiceCard key={s.slug} slug={s.slug} heading="h3" />)}
      </div>
    </section>
  );
}
