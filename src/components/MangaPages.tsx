import React from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { CASE_STUDIES, SERVICES, type ServiceDefinition } from '../data/site';
import { MONTHLY, PRICES, formatPrice } from '../data/prices';
import { trackEvent } from '../lib/analytics';

type Point = [x: number, y: number];
/** Panel corners in % of the page, for desktop and (when different) phones. Arabic mirrors them, so it reads right to left. */
type Layout = { wide: Point[][]; tall?: Point[][] };

const STORY: Layout = {
  wide: [
    [[0, 0], [56.5, 0], [50.2, 41.9], [0, 46]],
    [[57.7, 0], [100, 0], [100, 38], [51.4, 41.8]],
    [[0, 48.2], [47.8, 44.2], [45.6, 72], [0, 76]],
    [[0, 78.2], [45.4, 74.2], [43.4, 100], [0, 100]],
    [[49, 44.1], [100, 40.2], [100, 100], [44.6, 100]],
  ],
  tall: [
    [[0, 0], [100, 0], [100, 18], [0, 21]],
    [[0, 22.5], [58, 20.8], [51, 43], [0, 44.5]],
    [[60.5, 20.7], [100, 19.5], [100, 41.5], [53.5, 42.9]],
    [[0, 46], [100, 43], [100, 56], [0, 58.5]],
    [[0, 60], [100, 57.5], [100, 100], [0, 100]],
  ],
};
const DUO: Layout = {
  wide: [[[0, 0], [60, 0], [54, 100], [0, 100]], [[61.2, 0], [100, 0], [100, 100], [55.2, 100]]],
  tall: [[[0, 0], [100, 0], [100, 47], [0, 52]], [[0, 54], [100, 49], [100, 100], [0, 100]]],
};
const FOUR: Layout = {
  wide: [
    [[0, 0], [52, 0], [48, 47], [0, 50.5]],
    [[53.4, 0], [100, 0], [100, 43.4], [49.4, 46.9]],
    [[0, 52.6], [47.8, 49.1], [44, 100], [0, 100]],
    [[49.2, 49], [100, 45.5], [100, 100], [45.4, 100]],
  ],
};
const THREE: Layout = {
  wide: [
    [[0, 0], [100, 0], [100, 41], [0, 47]],
    [[0, 49.2], [52, 46.1], [47, 100], [0, 100]],
    [[53.4, 46], [100, 43.2], [100, 100], [48.4, 100]],
  ],
};
const PRICE: Layout = {
  wide: THREE.wide,
  tall: [
    [[0, 0], [100, 0], [100, 33], [0, 38]],
    [[0, 39.8], [52, 37.2], [47, 100], [0, 100]],
    [[54, 37.1], [100, 34.8], [100, 100], [49, 100]],
  ],
};
const FULL: Layout = { wide: [[[0, 0], [100, 0], [100, 100], [0, 100]]] };

/** Box and clip shape of one panel, as CSS variables starting with `p` (w = wide, t = tall). */
function shape(p: 'w' | 't', points: Point[]) {
  const xs = points.map(([x]) => x);
  const ys = points.map(([, y]) => y);
  const [x, y] = [Math.min(...xs), Math.min(...ys)];
  const [w, h] = [Math.max(...xs) - x, Math.max(...ys) - y];
  return {
    [`--${p}x`]: `${x}%`, [`--${p}y`]: `${y}%`, [`--${p}w`]: `${w}%`, [`--${p}h`]: `${h}%`,
    [`--${p}c`]: `polygon(${points.map(([a, b]) => `${(((a - x) / w) * 100).toFixed(2)}% ${(((b - y) / h) * 100).toFixed(2)}%`).join(',')})`,
  };
}

/** One paper sheet: child number i goes into panel number i; `over` is drawn on top, across the panels. */
function Sheet({ layout, title, over, children }: { layout: Layout; title?: string; over?: React.ReactNode; children: React.ReactNode }) {
  const { i18n } = useTranslation();
  const mirror = (points: Point[]) => (i18n.dir() === 'rtl' ? points.map(([x, y]): Point => [100 - x, y]) : points);
  const tall = layout.tall ?? layout.wide;
  return (
    <div className="sheet">
      <div aria-hidden="true" className="sheet-paper" />
      <div className="sheet-panels">
        {title && <h2 className="sheet-title">{title}</h2>}
        {React.Children.map(children, (child, i) => (
          <div className="panel" style={{ ...shape('w', mirror(layout.wide[i])), ...shape('t', mirror(tall[i])) } as React.CSSProperties}>
            {child}
          </div>
        ))}
        {([['wide', layout.wide], ['tall', tall]] as const).map(([name, polygons]) => (
          <svg key={name} aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className={`panel-frames panel-frames-${name}`}>
            {polygons.map((points, i) => (
              <polygon key={i} points={mirror(points).join(' ')} fill="none" stroke="#0E0E11" strokeWidth="4" vectorEffect="non-scaling-stroke" />
            ))}
          </svg>
        ))}
        {over}
      </div>
    </div>
  );
}

const CAFE = { src: '/manga/cover-back.webp', alt: '', width: 864, height: 616, loading: 'lazy' as const };
const GIRL = { src: '/manga/cover-heroine.webp', alt: '', width: 580, height: 1112, loading: 'lazy' as const };
const FILLS = ['fill-black', 'fill-white', 'fill-white', 'fill-red'];

function StoryPage() {
  const { t } = useTranslation();
  return (
    <Sheet
      layout={STORY}
      // "Ka!", the manga sound of a sudden light. Decoration, so it is the same in every language.
      over={<span aria-hidden="true" className="sfx">カッ</span>}
    >
      <div className="fill-black">
        <img {...CAFE} className="panel-art panel-street" />
        <h2 className="narration top-0 start-0">{t('home.story.caption')}</h2>
      </div>
      <div className="fill-white">
        <img src="/manga/cafe-empty.webp" alt="" width={1344} height={756} loading="lazy" className="panel-art panel-passers" />
        <p className="bubble bubble-low">{t('home.story.passer')}</p>
      </div>
      <div className="fill-dots">
        <img src="/manga/owner-worried.webp" alt="" width={720} height={854} loading="lazy" className="panel-art panel-owner" />
        <p className="bubble bubble-small">{t('home.story.owner')}</p>
      </div>
      <div className="bg-white"><img {...GIRL} className="panel-art panel-eyes" /></div>
      <div className="fill-burst">
        <img src="/manga/heroine-arrives.webp" alt={t('ui.mascotAlt')} width={760} height={932} loading="lazy" className="panel-girl" />
        <p className="bubble bubble-shout">{t('home.story.found')}</p>
        <p className="narration narration-small bottom-0 start-0">{t('home.desc')}</p>
      </div>
    </Sheet>
  );
}

function WebsitePage() {
  const { t } = useTranslation();
  return (
    <Sheet layout={DUO} title={t('svc.websites.title')}>
      <div className="fill-burst">
        <div aria-hidden="true" className="board">
          <img src="/manga/build-website.webp" alt="" width={900} height={900} loading="lazy" />
          <div className="browser">
            <span className="browser-bar"><i /><i /><i /></span>
            <img {...CAFE} className="browser-photo" />
            <span className="browser-lines"><b /><b /><em /></span>
          </div>
        </div>
      </div>
      <div className="fill-white panel-text">
        <h3 className="panel-heading">{t('home.site.title')}</h3>
        <p>{t('home.site.text')}</p>
        <Link to="/services/websites" className="btn-invert px-4 py-2.5 text-sm font-bold self-start">{t('ui.exploreService')}</Link>
      </div>
    </Sheet>
  );
}

/** Which part of each drawing to keep when a panel crops it, as CSS object-position. */
const FOCUS: Record<string, string> = {
  'video-creation': '48% 0%', 'marketing-strategy': '48% 40%', automation: '30% 0%', seo: '45% 0%',
  'ai-search-aeo': '50% 13%', 'graphic-design': '62% 0%', printing: '46% 8%',
  'method-1': '4% 55%', 'method-2': '14% 40%', 'method-3': '55% 65%', 'method-4': '8% 15%',
};

function PanelArt({ name }: { name: string }) {
  return <img src={`/manga/${name}.webp`} alt="" width={1152} height={864} loading="lazy" className="panel-art" style={{ objectPosition: FOCUS[name] }} />;
}

function Technique({ service, fill }: { key?: React.Key; service: ServiceDefinition; fill: string }) {
  const { t, i18n } = useTranslation();
  const price = formatPrice(PRICES[service.slug], i18n.language).main + (MONTHLY.includes(service.slug) ? t('ui.perMonth') : '');
  return (
    <Link to={`/services/${service.slug}`} className="technique">
      <PanelArt name={service.slug} />
      <div className={`technique-box ${fill}`}>
        <span className="technique-name">{t(`svc.${service.slug}.title`)}</span>
        <h3 className="panel-heading">{t(`home.tech.${service.slug}`)}</h3>
        <span className="technique-desc">{t(`svc.${service.slug}.desc`)}</span>
        <span className="technique-price">{t('ui.startingAt')} {price}</span>
      </div>
    </Link>
  );
}

function ServicesPage({ from, to, layout, title }: { from: number; to: number; layout: Layout; title: string }) {
  return (
    <Sheet layout={layout} title={title}>
      {SERVICES.slice(from, to).map((s, i) => <Technique key={s.slug} service={s} fill={FILLS[(i + from - 1) % 4]} />)}
    </Sheet>
  );
}

function ConceptsPage() {
  const { t } = useTranslation();
  return (
    <Sheet layout={THREE} title={t('home.side.title')}>
      {CASE_STUDIES.map((c) => (
        <Link
          key={c.slug}
          to={`/work/${c.slug}`}
          onClick={() => trackEvent('case_study_view', { case_study_slug: c.slug, source: 'home' })}
          className="concept"
        >
          <img src={c.image} alt={t(`home.featured.${c.i18nKey}.alt`)} width={c.width} height={c.height} loading="lazy" className="panel-art" />
          <span className="concept-label">
            <small>{t('work.concept')}</small>
            <h3>{t(`home.featured.${c.i18nKey}.title`)}</h3>
          </span>
        </Link>
      ))}
    </Sheet>
  );
}

function MethodPage() {
  const { t } = useTranslation();
  return (
    <Sheet layout={FOUR} title={t('home.process.label')}>
      {[1, 2, 3, 4].map((n) => (
        <div key={n} className="technique">
          <PanelArt name={`method-${n}`} />
          <span aria-hidden="true" className="step-number">{n}</span>
          <div className={`technique-box ${FILLS[n % 4]}`}>
            <span className="technique-name">{t(`home.process.s${n}.title`)}</span>
            <h3 className="panel-heading">{t(`home.method.${n}`)}</h3>
            <span className="technique-desc">{t(`home.process.s${n}.desc`)}</span>
          </div>
        </div>
      ))}
    </Sheet>
  );
}

function PricePage() {
  const { t } = useTranslation();
  return (
    <Sheet layout={PRICE} title={t('nav.pricing')}>
      <div className="fill-red panel-text">
        <h3 className="panel-heading panel-heading-big">{t('home.price.title')}</h3>
        <Link to="/pricing" className="btn-invert px-4 py-2.5 text-sm font-bold self-start">{t('home.cta2')}</Link>
      </div>
      <dl className="fill-white facts">
        {[0, 1, 2, 3].map((i) => (
          <div key={i}><dt>{t(`home.facts.${i}.v`)}</dt><dd>{t(`home.facts.${i}.l`)}</dd></div>
        ))}
      </dl>
      <div className="fill-black who">
        <h3>{t('home.bento.whoTitle')}</h3>
        <ul>{[0, 1, 2, 3, 4, 5, 6].map((i) => <li key={i}>{t(`home.bento.who.${i}`)}</li>)}</ul>
      </div>
    </Sheet>
  );
}

function LastPage() {
  const { t } = useTranslation();
  return (
    <Sheet layout={FULL}>
      <div className="fill-burst last-page">
        <img src="/mascot-paperplane.png" alt="" width={520} height={576} loading="lazy" className="last-girl" />
        <div className="last-copy">
          <h2 className="panel-heading panel-heading-big">{t('home.end.title')}</h2>
          <p>{t('home.end.text')}</p>
          <Link to="/contact" onClick={() => trackEvent('booking_click', { source: 'last_page' })} className="btn-lime px-6 py-3 text-sm font-bold self-start">
            {t('home.cover.cta')}
          </Link>
        </div>
      </div>
    </Sheet>
  );
}

/** Reading order. `name` is the label shown in the progress bar. */
export const PAGES: { name: string; Page: () => React.ReactElement }[] = [
  { name: 'home.reader.problem', Page: StoryPage },
  { name: 'svc.websites.title', Page: WebsitePage },
  { name: 'home.bento.servicesTitle', Page: () => <ServicesPage from={1} to={5} layout={FOUR} title={useTranslation().t('home.bento.servicesTitle')} /> },
  { name: 'home.bento.servicesTitle', Page: () => <ServicesPage from={5} to={8} layout={THREE} title={useTranslation().t('home.bento.servicesTitle')} /> },
  { name: 'home.side.title', Page: ConceptsPage },
  { name: 'home.process.label', Page: MethodPage },
  { name: 'nav.pricing', Page: PricePage },
  { name: 'home.end.title', Page: LastPage },
];
