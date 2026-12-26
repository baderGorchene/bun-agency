import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import SeoHead from '../components/SeoHead';
import { withPhone } from '../lib/images';

export default function NotFound() {
  const { t } = useTranslation();
  const button = 'px-7 py-4 text-xs font-accent font-semibold uppercase tracking-[0.16em]';

  return (
    <div className="manga max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
      <SeoHead title={t('seo.notfound.title')} description={t('seo.notfound.desc')} path="/" noindex />
      <img {...withPhone('/manga/owner-worried.webp')} alt="" width={720} height={854} className="h-64 w-auto mx-auto mb-8" />
      <span className="inline-block px-3.5 py-1.5 bg-brand-accent text-brand-ink border border-brand-ink font-accent text-xs font-bold uppercase tracking-[0.2em] mb-6">
        {t('notfound.label')}
      </span>
      <h1 className="text-5xl md:text-7xl font-display uppercase text-brand-ink mb-6">{t('notfound.title')}</h1>
      <p className="font-sans text-lg text-brand-secondary max-w-xl mx-auto mb-10">{t('notfound.desc')}</p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link to="/" className={`btn-lime ${button}`}>{t('notfound.home')}</Link>
        <Link to="/services" className={`btn-outline ${button}`}>{t('nav.services')}</Link>
        <Link to="/pricing" className={`btn-outline ${button}`}>{t('nav.pricing')}</Link>
      </div>
    </div>
  );
}
