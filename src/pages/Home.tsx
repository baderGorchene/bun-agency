import { useTranslation } from 'react-i18next';
import SeoHead from '../components/SeoHead';
import MangaCover from '../components/MangaCover';
import FaqSection from '../components/FaqSection';
import { buildFaqSchema, buildOrganizationSchema } from '../lib/schema';

/** The heroine's face beside each answer: drawing number and height; all are 200px wide. */
const REACTIONS = [[1, 260], [2, 200], [4, 186], [3, 258]];

export default function Home() {
  const { t } = useTranslation();
  const faqItems = REACTIONS.map(([reaction, height], i) => ({
    q: t(`homeFaq.${i}.q`),
    a: t(`homeFaq.${i}.a`),
    img: { src: `/manga/reaction-${reaction}.webp`, height },
  }));

  return (
    <div className="relative overflow-x-clip">
      <SeoHead
        title={t('seo.home.title')}
        description={t('seo.home.desc')}
        path="/"
        schema={[buildOrganizationSchema(), buildFaqSchema(faqItems)]}
      />

      {/* The chapter: cover, then eight pages that slide sideways */}
      <MangaCover />

      {/* Direct answers for visitors, search engines and AI assistants */}
      <section className="manga py-20 md:py-28 bg-brand-bg">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <FaqSection items={faqItems} />
        </div>
      </section>
    </div>
  );
}
