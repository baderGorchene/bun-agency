import React, { useRef, useState } from 'react';
import { Link } from 'react-router';
import { useInView, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import * as m from 'motion/react-m';
import { useTranslation } from 'react-i18next';
import { trackEvent } from '../lib/analytics';
import { PAGES } from './MangaPages';
import { withPhone } from '../lib/images';

const BARS = [3, 1, 2, 1, 4, 2, 1, 3, 1, 1, 4, 2, 2, 1, 3, 1, 2, 4, 1, 2];

const LAST = PAGES.length - 1;
/** Scroll distance for sliding one page, in % of the screen height. */
const SLIDE = 85;
/** Height of the sticky site header; the pages pin just below it. Same value as --bar in index.css. */
const HEADER = 56;

/** Built once, so changing the page number in the bar does not render every page again. */
const SHEETS = PAGES.map(({ Page }, i) => <Page key={i} />);

/** Scroll progress to page number. The strip slows down around each page but never stops dead. */
function pageAt(progress: number) {
  const raw = Math.min(LAST, Math.max(0, progress * LAST));
  const page = Math.floor(raw);
  const f = raw - page;
  return page + f * f * (3 - 2 * f);
}

/**
 * The homepage as one manga chapter: a volume cover that scrolls up like any page, then pages that stay
 * pinned and slide sideways as you scroll or swipe, then normal scrolling again.
 * The sliding runs from the `reader` media query in index.css. On very short screens or with reduced motion,
 * the pages are simply stacked.
 */
export default function MangaCover() {
  const { t, i18n } = useTranslation();
  const reduced = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const arts = useRef<HTMLElement[][] | null>(null);
  const [current, setCurrent] = useState(0);
  /** Furthest page reached: its bubbles and boxes pop in once, then stay. */
  const [seen, setSeen] = useState(0);
  const started = useInView(stripRef, { once: true, margin: '0px 0px -40% 0px' });
  const { scrollYProgress } = useScroll({ target: trackRef, offset: [`start ${HEADER}px`, 'end end'] });
  const target = useTransform(scrollYProgress, pageAt);
  // The strip glides after the scroll position, so wheel steps do not show. Critically damped: no bounce.
  const slide = useSpring(target, { stiffness: 140, damping: 24, restDelta: 0.0005, restSpeed: 0.001 });
  const progress = useTransform(slide, (v) => (v + 1) / PAGES.length);
  useMotionValueEvent(target, 'change', (v) => setCurrent(Math.round(v)));
  // Drawings lag a little behind their frames while a page slides (index.css reads --drift).
  useMotionValueEvent(slide, 'change', (v) => {
    // Pop a page's boxes once it is nearly in place: during the fast part of the slide it would stutter.
    if (v + 0.12 >= seen + 1) setSeen(Math.floor(v + 0.12));
    // Too small to notice on phones, and they have less power to spare.
    if (window.innerWidth < 768) return;
    const dir = i18n.dir() === 'rtl' ? 1 : -1;
    arts.current ??= [...stripRef.current!.children].map((page) => [...page.querySelectorAll<HTMLElement>('.drift')]);
    // Only the one or two pages on screen.
    arts.current.forEach((list, i) => {
      if (Math.abs(i - v) < 1.1) list.forEach((art) => art.style.setProperty('--drift', `${((i - v) * dir * 4).toFixed(2)}%`));
    });
  });

  const goTo = (page: number, behavior: ScrollBehavior = 'smooth') => {
    const strip = stripRef.current!;
    if (getComputedStyle(strip).display !== 'flex') return strip.children[page].scrollIntoView();
    const track = trackRef.current!;
    const share = Math.min(LAST, Math.max(0, page)) / LAST;
    const top = track.getBoundingClientRect().top + window.scrollY - HEADER;
    window.scrollTo({ top: top + share * (track.offsetHeight - (window.innerHeight - HEADER)), behavior });
  };

  const swipeEnd = (e: React.TouchEvent) => {
    const start = touch.current;
    touch.current = null;
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    goTo(current + (dx < 0 ? 1 : -1) * (i18n.dir() === 'rtl' ? -1 : 1));
  };

  // Mouse depth: heroine and title slide by different amounts (index.css reads --px and --py).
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
    <section>
      <m.div
        className="cover-page"
        style={{ '--px': px, '--py': py } as React.CSSProperties}
        onPointerMove={move}
        onPointerLeave={() => { px.set(0); py.set(0); }}
      >
        <div aria-hidden="true" className="absolute inset-0 rtl:-scale-x-100 pointer-events-none">
          <span className="spotlight" />
          <img {...withPhone('cover-girl')} alt="" fetchPriority="high" className="cover-figure cover-girl" />
        </div>

        <p className="cover-badge">
          <img src="/manga/logo-small.webp" alt="" width={288} height={288} />
          <strong>AAPIT COMICS</strong>
          <span>{t('home.cover.chapter')}</span>
        </p>

        <div className="cover-copy">
          <p className="cover-logo">
            <span className="cover-logo-top">
              <span className="block md:inline">{t('home.hero.line1')}</span>{' '}
              <span className="block md:inline">{t('home.hero.line2')}</span>
            </span>{' '}
            <span className="cover-logo-main">{t('home.hero.line3')}</span>
          </p>
          <div className="cover-sub">
            <h1>{t('home.h1')}</h1>
            <p>{t('home.hero.valueProp')}</p>
          </div>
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
      </m.div>

      <p className="cover-answer"><span>{t('home.answer')}</span></p>

      <div ref={trackRef} className="reader-track" style={{ '--scroll': SLIDE * LAST } as React.CSSProperties}>
        <div
          className="reader-stage"
          onTouchStart={(e) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
          onTouchEnd={swipeEnd}
        >
          <div className="reader">
            <m.div ref={stripRef} id="chapter-1" className="strip" style={{ '--slide': slide } as React.CSSProperties}>
              {SHEETS.map((sheet, i) => (
                <div
                  key={i}
                  className={`strip-page ${started && i <= seen ? 'is-on' : ''}`}
                  // Keyboard users tabbing into a page that is off screen: bring it in.
                  onFocus={(e) => { if (i !== current && e.target.matches(':focus-visible')) goTo(i, 'instant'); }}
                >
                  {sheet}
                </div>
              ))}
            </m.div>
          </div>

          <nav aria-label={t('home.cover.chapter')} className="reader-bar">
            <button type="button" aria-label={t('home.reader.previous')} disabled={current === 0} onClick={() => goTo(current - 1)}>
              <span aria-hidden="true" className="material-symbols-outlined -scale-x-100 rtl:scale-x-100">arrow_forward</span>
            </button>
            <div className="reader-progress">
              <p><b>{t(PAGES[current].name)}</b> <span dir="ltr">{current + 1}/{PAGES.length}</span></p>
              <span aria-hidden="true"><m.i style={{ scaleX: progress }} /></span>
            </div>
            <button type="button" aria-label={t('home.reader.next')} disabled={current === LAST} onClick={() => goTo(current + 1)}>
              <span aria-hidden="true" className="material-symbols-outlined rtl:-scale-x-100">arrow_forward</span>
            </button>
            <Link to="/contact" onClick={() => trackEvent('booking_click', { source: 'reader_bar' })} className="reader-cta">
              {t('home.cover.cta')}
            </Link>
          </nav>
        </div>
      </div>
    </section>
  );
}
