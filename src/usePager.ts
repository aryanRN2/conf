import { useCallback, useEffect, useRef, useState } from 'react';

/** Screens tall enough to show one full screen at a time. */
const ROOMY =
  '(min-width: 1024px) and (min-height: 600px), (min-height: 660px)';

const SWIPE_PX = 40;
/** Matches the slide in index.css, so one screen settles before the next. */
const SLIDE_MS = 700;
/** A trackpad keeps sending events after the fingers lift. */
const QUIET_MS = 180;

/**
 * Turns one scroll, swipe or key press into one screen. On very short screens
 * `paged` is false and the screens are stacked and scrolled as usual.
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
  const wheel = useRef({ last: 0, size: 0, turnedAt: -SLIDE_MS });

  const goTo = useCallback(
    (next: number) => setIndex(Math.min(count - 1, Math.max(0, next))),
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

    const turn = (by: number) => {
      const next = latest.current.index + by;
      if (next >= count) latest.current.onPastEnd();
      else goTo(next);
    };
    const busy = () =>
      document.querySelector('dialog[open], #mobile-nav-drawer') !== null;

    const onWheel = (e: WheelEvent) => {
      if (busy() || e.ctrlKey || Math.abs(e.deltaY) < 4) return;
      const state = wheel.current;
      const now = performance.now();
      const size = Math.abs(e.deltaY);
      // A new gesture follows a pause, or is clearly stronger than the fade-out.
      const fresh = now - state.last > QUIET_MS || size > state.size * 1.6 + 8;
      const settled = now - state.turnedAt > SLIDE_MS;
      state.last = now;
      state.size = size;
      if (fresh && settled) {
        state.turnedAt = now;
        turn(Math.sign(e.deltaY));
      }
    };

    let startX = 0;
    let startY = 0;
    let tracking = false;
    const onTouchStart = (e: TouchEvent) => {
      tracking = e.touches.length === 1 && !busy();
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    };
    const onTouchEnd = (e: TouchEvent) => {
      if (!tracking) return;
      tracking = false;
      const dx = startX - e.changedTouches[0].clientX;
      const dy = startY - e.changedTouches[0].clientY;
      const distance = Math.abs(dy) >= Math.abs(dx) ? dy : dx;
      if (Math.abs(distance) >= SWIPE_PX) turn(Math.sign(distance));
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

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('keydown', onKey);
    };
  }, [paged, count, goTo]);

  return { index, paged, goTo };
}
