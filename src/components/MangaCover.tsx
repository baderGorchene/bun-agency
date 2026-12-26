import React, { useRef, useState } from 'react';
import { Link } from 'react-router';
import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { trackEvent } from '../lib/analytics';
import { PAGES } from './MangaPages';
import { withPhone } from '../lib/images';

const BARS = [3, 1, 2, 1, 4, 2, 1, 3, 1, 1, 4, 2, 2, 1, 3, 1, 2, 4, 1, 2];

const LAST = PAGES.length - 1;
/** Scroll distances in % of the screen height: turning the cover, then sliding one page. Also used by --scroll below. */
const TURN = 90;
const SLIDE = 85;
const TURN_SHARE = TURN / (TURN + SLIDE * LAST);

/** Scroll progress to page number. Each page rests in the middle for a while before the next one slides in. */
function pageAt(progress: number) {
  const raw = Math.min(LAST, Math.max(0, ((progress - TURN_SHARE) / (1 - TURN_SHARE)) * LAST));
  const page = Math.floor(raw);
  const f = Math.min(1, Math.max(0, (raw - page - 0.2) / 0.6));
  return page + f * f * (3 - 2 * f);
}

/**
 * The homepage as one manga chapter: a volume cover that turns, then pages that slide sideways as you scroll or swipe.
 * This runs from the `reader` media query in index.css. On very short screens or with reduced motion,
 * the cover and the pages are simply stacked.
 */
export default function MangaCover() {
  const { t, i18n } = useTranslation();
  const reduced = useReducedMotion();
  const trackRef = useRef<HTMLElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [current, setCurrent] = useState(0);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });
  const turn = useTransform(scrollYProgress, [TURN_SHARE * 0.08, TURN_SHARE * 0.95], [0, 1], { clamp: true });
  const visibility = useTransform(turn, (v) => (v > 0.8 ? 'hidden' : 'visible'));
  const barVisibility = useTransform(turn, (v) => (v > 0.7 ? 'visible' : 'hidden'));
  const slide = useTransform(scrollYProgress, pageAt);
  const progress = useTransform(slide, (v) => (v + 1) / PAGES.length);
  useMotionValueEvent(slide, 'change', (v) => setCurrent(Math.round(v)));

  const goTo = (page: number, behavior: ScrollBehavior = 'smooth') => {
    const strip = stripRef.current!;
    if (getComputedStyle(strip).display !== 'flex') return strip.children[page].scrollIntoView();
    const track = trackRef.current!;
    const share = TURN_SHARE + (Math.min(LAST, Math.max(0, page)) / LAST) * (1 - TURN_SHARE);
    const top = track.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + share * (track.offsetHeight - window.innerHeight), behavior });
  };

  const swipeEnd = (e: React.TouchEvent) => {
    const start = touch.current;
    touch.current = null;
    if (!start || turn.get() < 0.9) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    goTo(current + (dx < 0 ? 1 : -1) * (i18n.dir() === 'rtl' ? -1 : 1));
  };

  // Mouse depth: ink, heroine and title slide by different amounts (index.css reads --px and --py).
  const px = useSpring(useMotionValue(0), { stiffness: 120, damping: 20 });
  const py = useSpring(useMotionValue(0), { stiffness: 120, damping: 20 });
  const move = (e: React.PointerEvent<HTMLElement>) => {
    if (reduced || e.pointerType !== 'mouse') return;
    const box = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - box.left) / box.width - 0.5);
    py.set((e.clientY - box.top) / box.height - 0.5);
  };

  const readChapter = (e: React.MouseEvent) => {
    // The layout scrolls to the top on every URL change, so the hash must not reach the router.
    e.preventDefault();
    goTo(0);
  };

  return (
    <section ref={trackRef} className="cover-track" style={{ '--scroll': TURN + SLIDE * LAST } as React.CSSProperties}>
      <motion.div
        className="cover-stage"
        style={{ '--turn': turn, '--slide': slide } as React.CSSProperties}
        onTouchStart={(e) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
        onTouchEnd={swipeEnd}
      >
        <motion.div
          className="cover-page"
          style={{ '--cover-visibility': visibility, '--px': px, '--py': py } as React.CSSProperties}
          onPointerMove={move}
          onPointerLeave={() => { px.set(0); py.set(0); }}
        >
          <div aria-hidden="true" className="absolute inset-0 rtl:-scale-x-100 pointer-events-none">
            <img src="/manga/ink-swirl.svg" alt="" fetchPriority="high" className="cover-swirl" />
            <img {...withPhone('/manga/cover-owner.webp')} alt="" width={780} height={1090} fetchPriority="high" className="cover-figure cover-owner" />
            <img {...withPhone('/manga/cover-girl.webp')} alt="" width={820} height={1050} fetchPriority="high" className="cover-figure cover-girl" />
          </div>

          <p className="cover-badge">
            <img src="/manga/logo-small.webp" alt="" width={512} height={512} />
            <strong>AAPIT COMICS</strong>
            <span>{t('home.cover.chapter')}</span>
          </p>

          <div className="cover-copy">
            <h1 className="cover-logo">
              <span className="cover-logo-top">
                <span className="block md:inline">{t('home.hero.line1')}</span>{' '}
                <span className="block md:inline">{t('home.hero.line2')}</span>
              </span>{' '}
              <span className="cover-logo-main">{t('home.hero.line3')}</span>
            </h1>
            <p className="cover-sub">{t('home.hero.valueProp')}</p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/contact"
                onClick={() => trackEvent('booking_click', { source: 'hero' })}
                className="btn-lime px-5 md:px-7 py-3 text-sm font-bold"
              >
                {t('home.cover.cta')}
              </Link>
              <a href="#chapter-1" onClick={readChapter} className="btn-invert px-5 md:px-7 py-3 text-sm font-bold">
                {t('home.cover.read')}
              </a>
            </div>
          </div>

          <Link to="/pricing" className="cover-price">
            <span aria-hidden="true" className="flex h-8 mb-1 gap-[2px]">
              {BARS.map((w, i) => <span key={i} className="bg-brand-ink" style={{ width: w * 1.5 }} />)}
            </span>
            {t('home.cover.price')}
          </Link>
          <p className="cover-credit">
            <span>{t('home.cover.credit')}</span>
            AAPIT
          </p>
        </motion.div>

        <div className="reader">
          <img src="/manga/ink-swirl.svg" alt="" className="reader-ink" />
          <div ref={stripRef} id="chapter-1" className="strip">
            {PAGES.map(({ Page }, i) => (
              <div
                key={i}
                className="strip-page"
                // Keyboard users tabbing into a page that is off screen: bring it in.
                onFocus={(e) => { if (i !== current && e.target.matches(':focus-visible')) goTo(i, 'instant'); }}
              >
                <Page />
              </div>
            ))}
          </div>
        </div>

        <motion.nav aria-label={t('home.cover.chapter')} className="reader-bar" style={{ visibility: barVisibility }}>
          <button type="button" aria-label={t('home.reader.previous')} disabled={current === 0} onClick={() => goTo(current - 1)}>
            <span aria-hidden="true" className="material-symbols-outlined -scale-x-100 rtl:scale-x-100">arrow_forward</span>
          </button>
          <div className="reader-progress">
            <p><b>{t(PAGES[current].name)}</b> <span dir="ltr">{current + 1}/{PAGES.length}</span></p>
            <span aria-hidden="true"><motion.i style={{ scaleX: progress }} /></span>
          </div>
          <button type="button" aria-label={t('home.reader.next')} disabled={current === LAST} onClick={() => goTo(current + 1)}>
            <span aria-hidden="true" className="material-symbols-outlined rtl:-scale-x-100">arrow_forward</span>
          </button>
          <Link to="/contact" onClick={() => trackEvent('booking_click', { source: 'reader_bar' })} className="reader-cta">
            {t('home.cover.cta')}
          </Link>
        </motion.nav>
      </motion.div>
    </section>
  );
}
