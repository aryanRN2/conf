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

let current: PageId = 'home';

/** #top and #about live on the home page. Other unknown links change nothing. */
function readPage(): PageId {
  const hash = window.location.hash.slice(1);
  if (hash === '' || hash === 'top' || hash === 'about') current = 'home';
  else current = PAGES.find((page) => page.id === hash)?.id ?? current;
  return current;
}

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
}

export function usePage(): PageId {
  return useSyncExternalStore(subscribe, readPage);
}
