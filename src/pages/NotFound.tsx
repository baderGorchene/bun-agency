import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';

export default function NotFound() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-28 md:py-36 text-center">
      <SeoHead
        title="Page Not Found | Aapit"
        description="The page you requested could not be found. Explore Aapit services, case studies, pricing, or contact our team."
        canonicalPath="/404"
        noindex
      />
      <span className="inline-block px-3.5 py-1.5 bg-brand-accent text-brand-ink border border-brand-ink font-accent text-xs font-bold uppercase tracking-[0.2em] mb-6">
        404 Error
      </span>
      <h1 className="text-5xl md:text-7xl font-display uppercase text-brand-ink mb-6">
        Page Not Found
      </h1>
      <p className="font-sans text-lg text-brand-secondary max-w-xl mx-auto mb-10">
        That link may have moved. Head back home or jump straight to our services, case studies, or pricing.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link to="/" className="btn-lime px-8 py-4 text-xs font-accent font-semibold uppercase tracking-[0.16em]">
          Back Home
        </Link>
        <Link to="/services" className="btn-outline px-7 py-4 text-xs font-accent font-semibold uppercase tracking-[0.16em]">
          Services
        </Link>
        <Link to="/work" className="btn-outline px-7 py-4 text-xs font-accent font-semibold uppercase tracking-[0.16em]">
          Work
        </Link>
        <Link to="/pricing" className="btn-outline px-7 py-4 text-xs font-accent font-semibold uppercase tracking-[0.16em]">
          Pricing
        </Link>
      </div>
    </div>
  );
}
