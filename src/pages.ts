import { useSyncExternalStore } from 'react';

/** Every page, in reading order. The id is what follows # in the address. */
export const PAGES = [
  { id: 'home', label: 'Home' },
  { id: 'themes', label: 'Themes' },
  { id: 'call-for-papers', label: 'Call for Papers' },
  { id: 'registration', label: 'Registration' },
  { id: 'committees', label: 'Committees' },
  { id: 'venue', label: 'Venue' },
] as const;

export type PageId = (typeof PAGES)[number]['id'];
export type SlideDirection = 'next' | 'prev';

let current: PageId = 'home';
let direction: SlideDirection = 'next';
let openHomeAtEnd = false;

export function pageIndex(id: PageId): number {
  return PAGES.findIndex((p) => p.id === id);
}

export function getPageDirection(): SlideDirection {
  return direction;
}

/** Used when sliding upward from Themes back onto Home's final screen. */
export function consumeHomeLastScreen(): boolean {
  const value = openHomeAtEnd;
  openHomeAtEnd = false;
  return value;
}

export function navigateToPage(id: PageId, opts?: { homeLast?: boolean }) {
  if (id === 'home' && opts?.homeLast) {
    openHomeAtEnd = true;
    direction = 'prev';
    window.location.hash = '#about';
    return;
  }
  openHomeAtEnd = false;
  const targetHash = id === 'home' ? '#top' : `#${id}`;
  if (window.location.hash !== targetHash) {
    window.location.hash = targetHash;
  }
}

/** #top and #about live on the home page. Other unknown links change nothing. */
function readPage(): PageId {
  const hash = window.location.hash.slice(1);
  const next: PageId =
    hash === '' || hash === 'top' || hash === 'about'
      ? 'home'
      : (PAGES.find((page) => page.id === hash)?.id ?? current);
  if (next !== current) {
    direction = pageIndex(next) < pageIndex(current) ? 'prev' : 'next';
    current = next;
  }
  return current;
}

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
}

export function usePage(): PageId {
  return useSyncExternalStore(subscribe, readPage);
}
