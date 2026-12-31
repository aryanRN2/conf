import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { navigateToPage, PAGES, pageIndex, type PageId } from './pages';

/** Screens tall enough to show one full screen at a time. */
const ROOMY =
  '(min-width: 1024px) and (min-height: 600px), (min-height: 660px)';

/** How far a scroll must pull the screen, in pixels, before it turns. */
const SCROLL_THRESHOLD = 52;
/** The same for a finger, as a share of the screen height. */
const SWIPE_THRESHOLD = 0.14;
/** A quick flick, in pixels per millisecond, turns at any distance. */
const FLICK_SPEED = 0.22;
/** How long a turn takes. The faster the hand, the closer to the quickest. */
const SLIDE_MS = 340;
const QUICKEST_MS = 150;
/** Scrolling has stopped when nothing arrives for this long. */
const REST_MS = 90;
/** Trailing trackpad momentum after sliding between pages. */
const INERTIA_REST_MS = 120;
const INERTIA_MIN_MS = 380;
const INERTIA_MAX_MS = 1200;

let stopInertiaGuard: (() => void) | null = null;

/**
 * Swallows trailing trackpad/wheel inertia after paging past the last screen
 * of Story or sliding between pages so the newly opened page stays at its top.
 */
export function absorbScrollInertia(direction: number, initialSize: number) {
  stopInertiaGuard?.();

  const startedAt = performance.now();
  let lastAt = startedAt;
  let lastSize = initialSize;
  let restTimer = 0;
  let maxTimer = 0;

  const stop = () => {
    window.clearTimeout(restTimer);
    window.clearTimeout(maxTimer);
    window.removeEventListener('wheel', onWheel, true);
    window.removeEventListener('touchstart', stop, true);
    window.removeEventListener('pointerdown', stop, true);
    window.removeEventListener('keydown', stop, true);
    if (stopInertiaGuard === stop) stopInertiaGuard = null;
  };

  const resetRestTimer = () => {
    window.clearTimeout(restTimer);
    restTimer = window.setTimeout(stop, INERTIA_REST_MS);
  };

  const onWheel = (e: WheelEvent) => {
    if (e.ctrlKey || e.deltaY === 0) return;
    const now = performance.now();
    const delta = e.deltaY * (e.deltaMode === 1 ? 16 : 1);
    const size = Math.abs(delta);
    const dir = Math.sign(delta);
    const gap = now - lastAt;
    const elapsed = now - startedAt;

    const reversed = dir !== 0 && dir !== direction;
    const paused = gap > INERTIA_REST_MS;
    const freshPush =
      elapsed > INERTIA_MIN_MS && size > Math.max(lastSize * 1.45 + 6, 18);

    if (reversed || paused || freshPush || elapsed > INERTIA_MAX_MS) {
      stop();
      return;
    }

    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    lastAt = now;
    lastSize = size;
    resetRestTimer();
  };

  stopInertiaGuard = stop;
  window.addEventListener('wheel', onWheel, { passive: false, capture: true });
  window.addEventListener('touchstart', stop, { passive: true, capture: true });
  window.addEventListener('pointerdown', stop, { passive: true, capture: true });
  window.addEventListener('keydown', stop, { passive: true, capture: true });
  resetRestTimer();
  maxTimer = window.setTimeout(stop, INERTIA_MAX_MS);
}

/**
 * Shows one screen at a time. A scroll or swipe lifts the screen along with it.
 * Past the threshold it turns to the next screen, otherwise it settles back.
 * On very short screens `paged` is false and the screens stack and scroll as
 * usual.
 */
export function usePager(
  count: number,
  startAt: () => number,
  onPastEnd: () => void,
) {
  const [index, setIndex] = useState(startAt);
  const [paged, setPaged] = useState(() => window.matchMedia(ROOMY).matches);
  const latest = useRef({ index, onPastEnd });
  useEffect(() => {
    latest.current = { index, onPastEnd };
  });
  const frameRef = useRef<HTMLDivElement>(null);

  const goTo = useCallback(
    (next: number) => {
      frameRef.current?.style.removeProperty('--slide');
      setIndex(Math.min(count - 1, Math.max(0, next)));
    },
    [count],
  );

  useEffect(() => {
    const query = window.matchMedia(ROOMY);
    const onChange = () => setPaged(query.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!paged) return;

    const busy = () => document.querySelector('dialog[open]') !== null;
    const isForeignTouch = (target: EventTarget | null) =>
      target instanceof Element &&
      Boolean(
        target.closest('dialog, iframe, [data-native-scroll], .mobile-tab-bar'),
      );

    /** Moves the screen with the hand. There is only a little give at the ends. */
    const lift = (pull: number) => {
      const frame = frameRef.current;
      if (!frame) return;
      const { index: at } = latest.current;
      const atEnd = pull > 0 ? at === count - 1 : at === 0;
      frame.dataset.lifting = '';
      frame.style.setProperty('--lift', `${atEnd ? pull * 0.3 : pull}px`);
    };
    /** Lets go: the screen slides to rest from wherever it is. */
    const release = () => {
      const frame = frameRef.current;
      if (!frame) return;
      delete frame.dataset.lifting;
      frame.style.removeProperty('--lift');
    };
    /** `speed` is in pixels per millisecond. Returns how long the turn takes. */
    const turn = (by: number, speed = 0, fromWheel?: { size: number }) => {
      const next = latest.current.index + by;
      const slide = Math.round(
        Math.max(
          QUICKEST_MS,
          Math.min(SLIDE_MS, (window.innerHeight * 0.6) / speed),
        ),
      );
      if (next >= count) {
        if (fromWheel) absorbScrollInertia(by, fromWheel.size);
        latest.current.onPastEnd();
      }
      // The new index and the release must reach the screen together.
      else flushSync(() => goTo(next));
      frameRef.current?.style.setProperty('--slide', `${slide}ms`);
      release();
      return slide;
    };

    let pull = 0;
    let last = 0;
    let lastSize = 0;
    let turnedAt = -SLIDE_MS;
    let slide = SLIDE_MS;
    let coasting = false;
    let recent: { at: number; size: number }[] = [];
    let restTimer = 0;

    const onWheel = (e: WheelEvent) => {
      if (e.defaultPrevented || busy() || e.ctrlKey || e.deltaY === 0) return;
      e.preventDefault();
      const now = performance.now();
      const delta = e.deltaY * (e.deltaMode === 1 ? 16 : 1);
      const size = Math.abs(delta);
      const gap = now - last;
      const sinceTurn = now - turnedAt;
      const earlier = recent.filter((r) => now - r.at >= 120).at(-1);
      const stronger = size > lastSize * 1.35 + 4;
      const steady = !!earlier && size > 9 && size >= earlier.size * 0.85;
      last = now;
      lastSize = size;
      recent = [...recent.filter((r) => now - r.at < 260), { at: now, size }];

      // After a turn a trackpad keeps coasting, always more weakly. Ignore that,
      // but answer at once when the hand scrolls again or never stopped.
      if (coasting) {
        const handIsBack =
          gap > REST_MS ||
          (sinceTurn > slide * 0.45 && stronger) ||
          (sinceTurn > Math.min(slide, 300) && steady);
        if (!handIsBack) return;
        coasting = false;
        pull = 0;
      }

      pull += delta;
      window.clearTimeout(restTimer);
      if (Math.abs(pull) >= SCROLL_THRESHOLD) {
        const by = Math.sign(pull);
        pull = 0;
        coasting = true;
        turnedAt = now;
        // One lone event is a click of a mouse wheel, which has no real speed.
        const run = recent.filter((r) => now - r.at < 100);
        const speed =
          run.length < 2
            ? 1.4
            : run.reduce((sum, r) => sum + r.size, 0) / (now - run[0].at + 16);
        slide = turn(by, speed, { size });
        return;
      }
      lift(pull);
      restTimer = window.setTimeout(() => {
        pull = 0;
        release();
      }, REST_MS);
    };

    let finger: { x: number; y: number; axis: 'none' | 'x' | 'y' } | null =
      null;
    let trail: { y: number; at: number }[] = [];
    const onTouchStart = (e: TouchEvent) => {
      if (finger) {
        finger = null;
        release();
      }
      if (e.touches.length !== 1 || busy() || isForeignTouch(e.target)) {
        finger = null;
        return;
      }
      const touch = e.touches[0];
      finger = { x: touch.clientX, y: touch.clientY, axis: 'none' };
      trail = [{ y: touch.clientY, at: performance.now() }];
    };
    const onTouchMove = (e: TouchEvent) => {
      if (!finger) return;
      if (e.touches.length !== 1) {
        finger = null;
        release();
        return;
      }
      const now = performance.now();
      const x = e.touches[0].clientX;
      const y = e.touches[0].clientY;
      const dx = finger.x - x;
      const dy = finger.y - y;

      // Lock axis once movement is unambiguous so horizontal/diagonal swipes never turn screens.
      if (finger.axis === 'none') {
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
        if (Math.abs(dy) <= Math.abs(dx) * 1.2) {
          finger.axis = 'x';
          release();
          return;
        }
        finger.axis = 'y';
      }
      if (finger.axis !== 'y') return;

      trail = [...trail.filter((p) => now - p.at < 90), { y, at: now }];
      if (Math.abs(dy) > 6) lift(dy);
    };
    const onTouchEnd = (e: TouchEvent) => {
      if (!finger) return;
      const { y: startY, axis } = finger;
      finger = null;
      if (axis !== 'y') {
        release();
        return;
      }
      const endY = e.changedTouches[0].clientY;
      const dy = startY - endY;
      // Speed as the finger leaves, so slowing to a stop counts as slow.
      const from = trail[0];
      const moved = from.y - endY;
      const speed =
        Math.sign(moved) === Math.sign(dy)
          ? Math.abs(moved) / Math.max(16, performance.now() - from.at)
          : 0;
      const far = Math.abs(dy) >= window.innerHeight * SWIPE_THRESHOLD;
      const flick = Math.abs(dy) >= 24 && speed >= FLICK_SPEED;
      if (far || flick) turn(Math.sign(dy), speed);
      else release();
    };
    const onTouchCancel = () => {
      finger = null;
      release();
    };

    const onKey = (e: KeyboardEvent) => {
      if (busy() || e.altKey || e.ctrlKey || e.metaKey) return;
      const onControl = (e.target as Element).closest('a, button, input');
      if (e.key === 'ArrowDown' || e.key === 'PageDown') turn(1);
      else if (e.key === 'ArrowUp' || e.key === 'PageUp') turn(-1);
      else if (e.key === 'Home') goTo(0);
      else if (e.key === 'End') goTo(count - 1);
      else if (e.key === ' ' && !onControl) turn(e.shiftKey ? -1 : 1);
      else return;
      e.preventDefault();
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('touchcancel', onTouchCancel);
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(restTimer);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchCancel);
      window.removeEventListener('keydown', onKey);
    };
  }, [paged, count, goTo]);

  return { index, paged, goTo, frameRef };
}

/** How far to pull past a page edge before sliding to the next/previous page. */
const PAGE_PULL_THRESHOLD = 48;

/**
 * Turns sub-pages into responsive slide-like screens on roomy desktop viewports.
 * - Single-screen pages slide immediately on scroll up/down or edge keys.
 * - Taller pages scroll natively first, then slide smoothly on the next push
 *   past the top or bottom edge without ever trapping trackpad momentum.
 */
export function usePageSlide(page: PageId) {
  const slideRef = useRef<HTMLElement | null>(null);
  const [roomy, setRoomy] = useState(() => window.matchMedia(ROOMY).matches);

  useEffect(() => {
    const query = window.matchMedia(ROOMY);
    const onChange = () => setRoomy(query.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (page === 'home' || !roomy) return;

    const idx = pageIndex(page);
    const prevPage = idx > 0 ? PAGES[idx - 1].id : null;
    const nextPage = idx < PAGES.length - 1 ? PAGES[idx + 1].id : null;

    let pull = 0;
    let last = 0;
    let lastSize = 0;
    let coastingDir = 0;
    let arrivedAt = 0;
    let restTimer = 0;

    const lift = (amount: number) => {
      const el = slideRef.current;
      if (!el) return;
      el.dataset.lifting = '';
      el.style.setProperty('--page-lift', `${amount * 0.36}px`);
    };

    const release = () => {
      const el = slideRef.current;
      if (!el) return;
      delete el.dataset.lifting;
      el.style.removeProperty('--page-lift');
    };

    const go = (dir: number, size: number) => {
      pull = 0;
      coastingDir = 0;
      release();
      if (size > 0) absorbScrollInertia(dir, size);
      if (dir > 0 && nextPage) {
        navigateToPage(nextPage);
      } else if (dir < 0 && prevPage) {
        navigateToPage(prevPage, { homeLast: prevPage === 'home' });
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (
        e.defaultPrevented ||
        e.ctrlKey ||
        e.deltaY === 0 ||
        document.querySelector('dialog[open]') !== null
      ) {
        return;
      }
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const target = e.target as Element | null;
      if (target?.closest('iframe, [data-native-scroll]')) return;

      const now = performance.now();
      const gap = now - last;
      const delta = e.deltaY * (e.deltaMode === 1 ? 16 : 1);
      const size = Math.abs(delta);
      const dir = Math.sign(delta);
      const prevSize = lastSize;
      last = now;
      lastSize = size;

      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const fitsOneScreen = maxScroll <= 6;
      const atTop = window.scrollY <= 2;
      const atBottom = window.scrollY >= maxScroll - 4;
      const wantsNext = dir > 0 && (fitsOneScreen || atBottom);
      const wantsPrev = dir < 0 && (fitsOneScreen || atTop);

      if (gap > REST_MS) {
        pull = 0;
        coastingDir = 0;
      }

      if (!wantsNext && !wantsPrev) {
        // Scrolling inside a tall page: mark arrival direction so we only pause
        // briefly at the edge rather than swallowing a new deliberate push.
        if (!fitsOneScreen) {
          coastingDir = dir;
          arrivedAt = now;
          pull = 0;
          release();
        }
        return;
      }

      if ((wantsNext && !nextPage) || (wantsPrev && !prevPage)) {
        return;
      }

      window.clearTimeout(restTimer);
      restTimer = window.setTimeout(() => {
        pull = 0;
        coastingDir = 0;
        release();
      }, REST_MS);

      if (!fitsOneScreen && coastingDir === dir) {
        const sinceEdge = now - arrivedAt;
        const stronger = sinceEdge > 180 && size > prevSize * 1.35 + 4;
        const steady = sinceEdge > 320 && size >= 12;
        if (!stronger && !steady) {
          return;
        }
        coastingDir = 0;
        pull = 0;
      }

      e.preventDefault();
      if (Math.sign(pull) !== dir) pull = 0;
      pull += delta;

      if (Math.abs(pull) >= PAGE_PULL_THRESHOLD) {
        go(dir, size);
        return;
      }

      lift(pull);
    };

    const onKey = (e: KeyboardEvent) => {
      if (
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        document.querySelector('dialog[open]') !== null
      ) {
        return;
      }
      const target = e.target as Element | null;
      if (
        target?.closest('input, textarea, select, a, button, [role="tab"], [role="tablist"]')
      ) {
        return;
      }
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const fitsOneScreen = maxScroll <= 6;
      const atTop = window.scrollY <= 2;
      const atBottom = window.scrollY >= maxScroll - 4;

      if (
        (e.key === 'ArrowDown' || e.key === 'PageDown') &&
        nextPage &&
        (fitsOneScreen || atBottom)
      ) {
        e.preventDefault();
        go(1, 0);
      } else if (
        (e.key === 'ArrowUp' || e.key === 'PageUp') &&
        prevPage &&
        (fitsOneScreen || atTop)
      ) {
        e.preventDefault();
        go(-1, 0);
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(restTimer);
      release();
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKey);
    };
  }, [page, roomy]);

  return slideRef;
}
