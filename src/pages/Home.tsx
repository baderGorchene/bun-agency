import { useTranslation } from 'react-i18next';
import SeoHead from '../components/SeoHead';
import MangaCover from '../components/MangaCover';
import FaqSection from '../components/FaqSection';
import { buildFaqSchema, buildOrganizationSchema, buildWebSiteSchema } from '../lib/schema';

export default function Home() {
  const { t } = useTranslation();
  const faqItems = [0, 1, 2, 3].map((i) => ({ q: t(`homeFaq.${i}.q`), a: t(`homeFaq.${i}.a`) }));

  return (
    <div className="relative overflow-x-clip">
      <SeoHead
        title={t('seo.home.title')}
        description={t('seo.home.desc')}
        path="/"
        schema={[buildOrganizationSchema(), buildWebSiteSchema(), buildFaqSchema(faqItems)]}
      />

      {/* The chapter: cover, then eight pages that slide sideways */}
      <MangaCover />

      {/* Direct answers for visitors, search engines and AI assistants */}
      <section className="manga py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <FaqSection items={faqItems} />
        </div>
      </section>
    </div>
  );
}
