import { ArrowDown, ArrowRight, Plus, Search, X } from 'lucide-react';
import { useId, useState, type KeyboardEvent, type ReactNode } from 'react';
import { CONFERENCE_META, TRACKS } from '../data/conference';

const SUGGESTIONS = ['LiDAR', 'Floods', 'Biodiversity', 'Water', 'Policy'];

/** One line drawing per track, in the same order as TRACKS. */
const DRAWINGS: readonly ReactNode[] = [
  // I: satellite and its imaging swath
  <>
    <path d="M6 30C34 8 86 8 114 30" className="text-rule-strong" />
    <path d="M52 17h16v9H52zM36 18h12v7H36zM72 18h12v7H72zM48 21.5h4M68 21.5h4" />
    <path d="M57 26 36 64M63 26l21 38" className="text-azure" />
    <path d="M22 64h76M43 51h34M50 39h20" />
  </>,
  // II: storm over rising water
  <>
    <path d="M42 34a11 11 0 0 1 2-21.800 15 15 0 0 1 28-1A11.500 11.500 0 0 1 77 34z" />
    <path d="M47 40l-3 7M59 40l-3 7M71 40l-3 7" className="text-azure" />
    <path d="M14 56c8-5 15-5 23 0s15 5 23 0 15-5 23 0 15 5 23 0M14 65c8-5 15-5 23 0s15 5 23 0 15-5 23 0 15 5 23 0" />
  </>,
  // III: canopy with height profile
  <>
    <path d="M14 64h92M34 64V46M60 64V38M88 64V48" />
    <circle cx="34" cy="35" r="11" />
    <circle cx="60" cy="24" r="14" />
    <circle cx="88" cy="38" r="10" />
    <path
      d="M14 48c9-2 10-24 20-24 9 0 13-14 26-14s14 18 28 18c9 0 9 12 18 16"
      className="text-azure"
      strokeDasharray="3 3"
    />
  </>,
  // IV: parcels, river, buildings
  <>
    <path d="M14 64V36h30v28zM14 50h30M29 36v28" />
    <path
      d="M56 10c-9 12 8 18 0 30s6 16 0 24M66 10c-9 12 8 18 0 30s6 16 0 24"
      className="text-azure"
    />
    <path d="M78 64V28h13v36M91 64V16h15v48M74 64h34M83 36h3M83 44h3M83 52h3M97 25h3M97 34h3M97 43h3M97 52h3" />
  </>,
  // V: linked places leading to one decision
  <>
    <path
      d="M27 20 60 38M93 18 60 38M24 56l36-18M95 58 60 38"
      className="text-rule-strong"
    />
    <circle cx="24" cy="18" r="5" />
    <circle cx="96" cy="16" r="5" />
    <circle cx="20" cy="58" r="5" />
    <circle cx="99" cy="60" r="5" />
    <circle
      cx="60"
      cy="38"
      r="11"
      className="text-azure"
      fill="var(--color-surface)"
    />
    <path d="m55 38 4 4 7-8" className="text-azure" />
  </>,
];

function TrackDrawing({
  index,
  className,
}: {
  index: number;
  className: string;
}) {
  return (
    <svg
      viewBox="0 0 120 72"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {DRAWINGS[index]}
    </svg>
  );
}

function Highlight({ text, term }: { text: string; term: string }) {
  if (!term) return text;
  const parts: ReactNode[] = [];
  const lower = text.toLowerCase();
  let from = 0;
  let at = lower.indexOf(term);
  while (at !== -1) {
    parts.push(
      text.slice(from, at),
      <mark key={at} className="rounded-[4px] bg-azure/25 text-ink">
        {text.slice(at, at + term.length)}
      </mark>,
    );
    from = at + term.length;
    at = lower.indexOf(term, from);
  }
  parts.push(text.slice(from));
  return parts;
}

export function ThemesExplorer() {
  const uid = useId();
  const [active, setActive] = useState(0);
  // Below the lg breakpoint the open track can also be closed.
  const [mobileOpen, setMobileOpen] = useState(true);
  const [query, setQuery] = useState('');

  const typed = query.trim().toLowerCase();
  const term = typed.length >= 2 ? typed : '';
  const countFor = (needle: string) =>
    TRACKS.map(
      (t) => t.subThemes.filter((s) => s.toLowerCase().includes(needle)).length,
    );
  const matches = countFor(term);
  const total = matches.reduce((sum, n) => sum + n, 0);
  const trackHits = matches.filter(Boolean).length;

  const search = (value: string) => {
    setQuery(value);
    const needle = value.trim().toLowerCase();
    if (needle.length < 2) return;
    const counts = countFor(needle);
    if (counts[active]) return;
    const first = counts.findIndex(Boolean);
    if (first !== -1) {
      setActive(first);
      setMobileOpen(true);
    }
  };

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = TRACKS.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    document.getElementById(`${uid}-tab-${next}`)?.focus();
  };

  const countLabel = (i: number) => {
    if (!term) return `${TRACKS[i].subThemes.length} topics`;
    if (!matches[i]) return 'No match';
    return `${matches[i]} ${matches[i] === 1 ? 'match' : 'matches'}`;
  };

  const topics = (i: number) => (
    <ul className="-mt-4 divide-y divide-rule">
      {TRACKS[i].subThemes.map((sub) => {
        const dim = term && !sub.toLowerCase().includes(term);
        return (
          <li
            key={sub}
            className={`py-4 text-[1rem] leading-[1.6] ${dim ? 'text-ink-muted' : 'text-ink'}`}
          >
            <Highlight text={sub} term={term} />
          </li>
        );
      })}
    </ul>
  );

  const submitLink = (i: number) => (
    <a
      href={CONFERENCE_META.abstractUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group/link liquid-glass-azure inline-flex h-12 items-center justify-between gap-4 rounded-full px-6 text-[0.9375rem] font-medium text-ink transition-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
    >
      <span>Submit abstract to Track {TRACKS[i].roman}</span>
      <ArrowRight
        className="h-4 w-4 transition-transform group-hover/link:translate-x-1"
        strokeWidth={1.75}
        aria-hidden="true"
      />
    </a>
  );

  return (
    <section
      id="themes"
      className="ambient-field-cool border-b border-white/60 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="text-[clamp(1.75rem,4.5vw,2.6rem)] leading-[1.1] font-light tracking-[-0.03em] text-ink">
              Themes and Sub-themes
            </h2>
            <p className="mt-3 max-w-[52ch] text-[1rem] leading-[1.65] text-ink-secondary">
              Choose a track to see its topics, or search a keyword to find
              where your research fits. Abstracts on related topics within each
              track are also welcome.
            </p>
          </div>

          <div className="no-print lg:col-span-5">
            <label
              htmlFor={`${uid}-search`}
              className="block text-[0.875rem] font-medium text-ink"
            >
              Find your track
            </label>
            <div className="relative mt-2">
              <Search
                className="pointer-events-none absolute top-1/2 left-4 z-10 h-4 w-4 -translate-y-1/2 text-ink-muted"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <input
                id={`${uid}-search`}
                type="text"
                value={query}
                onChange={(e) => search(e.target.value)}
                autoComplete="off"
                placeholder="Search topics"
                className="h-12 w-full liquid-glass-pill rounded-full pr-12 pl-11 text-[1rem] text-ink placeholder:text-ink-muted focus-visible:border-azure focus-visible:outline-2 focus-visible:outline-azure"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute top-0 right-0 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full text-ink-muted hover:text-ink focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-azure"
                >
                  <X
                    className="h-4 w-4"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </button>
              )}
            </div>
            <div className="mt-3 flex min-h-9 flex-wrap items-center gap-2 text-[0.875rem] text-ink-secondary">
              <span role="status" className={term ? '' : 'sr-only'}>
                {term &&
                  (total
                    ? `${total} ${total === 1 ? 'topic' : 'topics'} in ${trackHits} ${trackHits === 1 ? 'track' : 'tracks'}`
                    : 'No topic uses that word. Try a broader one.')}
              </span>
              {!term &&
                SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => search(s)}
                    className="h-9 pointer-coarse:h-11 cursor-pointer liquid-glass-pill rounded-full px-3.5 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-azure"
                  >
                    {s}
                  </button>
                ))}
            </div>
          </div>
        </div>

        {/* Large screens: five cards, with the panel below pointing at the chosen one */}
        <div className="mt-10 hidden lg:block">
          <div
            role="tablist"
            aria-label="Conference tracks"
            className="grid grid-cols-5 gap-4"
          >
            {TRACKS.map((track, i) => {
              const on = i === active;
              const dim = term && !matches[i];
              return (
                <button
                  key={track.roman}
                  type="button"
                  role="tab"
                  id={`${uid}-tab-${i}`}
                  aria-selected={on}
                  aria-controls={`${uid}-panel`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={onTabKey}
                  className={`liquid-glass group flex cursor-pointer flex-col rounded-3xl p-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-azure ${
                    on ? 'liquid-glass-selected' : 'liquid-glass-hover'
                  }`}
                >
                  <TrackDrawing
                    index={i}
                    className={`h-[72px] w-[120px] text-ink transition-opacity ${dim ? 'opacity-35' : ''}`}
                  />
                  <span className="mt-5 text-[0.875rem] text-ink-muted">
                    Track {track.roman}
                  </span>
                  <span className="mt-1 mb-5 font-serif text-[1.3rem] leading-[1.2] font-normal tracking-[-0.01em] text-ink">
                    {track.shortTitle}
                  </span>
                  <span className="mt-auto flex items-center justify-between gap-2 border-t border-rule pt-3 text-[0.875rem] font-medium text-ink">
                    <span>
                      {term || on ? countLabel(i) : `See ${countLabel(i)}`}
                    </span>
                    <ArrowDown
                      className={`h-4 w-4 transition-transform ${on ? 'text-azure' : 'group-hover:translate-y-0.5'}`}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id={`${uid}-panel`}
            aria-labelledby={`${uid}-tab-${active}`}
            className="liquid-glass mt-5 grid min-h-[430px] grid-cols-12 gap-12 rounded-[2rem] p-10 xl:p-12"
          >
            <span
              aria-hidden="true"
              className="absolute top-0 h-[3px] w-12 -translate-x-1/2 rounded-full bg-azure transition-[left] duration-300 ease-out"
              style={{ left: `${active * 20 + 10}%` }}
            />
            <div className="col-span-5 flex flex-col items-start">
              <h3 className="text-[clamp(1.6rem,2.3vw,2.1rem)] leading-[1.18] tracking-[-0.02em] text-ink">
                {TRACKS[active].title}
              </h3>
              <div className="mt-8">{submitLink(active)}</div>
            </div>
            <div className="col-span-7">{topics(active)}</div>
          </div>
        </div>

        {/* Small screens: the same tracks, each opening in place */}
        <div className="mt-6 sm:mt-8 sm:space-y-3 lg:hidden">
          {TRACKS.map((track, i) => {
            const open = mobileOpen && i === active;
            const dim = term && !matches[i];
            return (
              <div
                key={track.roman}
                className={`phone-flat phone-row liquid-glass rounded-3xl ${open ? 'liquid-glass-selected' : ''}`}
              >
                <h3 className="font-sans">
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`${uid}-m-${i}`}
                    onClick={(e) => {
                      setMobileOpen(!open);
                      setActive(i);
                      // Closing the track above can pull this one off screen.
                      const el = e.currentTarget;
                      requestAnimationFrame(() => {
                        if (el.getBoundingClientRect().top < 80) {
                          el.scrollIntoView({ block: 'start' });
                        }
                      });
                    }}
                    className="flex w-full cursor-pointer items-center gap-4 py-4 text-left sm:rounded-3xl sm:p-5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-azure"
                  >
                    <TrackDrawing
                      index={i}
                      className={`h-10 w-[4.2rem] shrink-0 sm:h-12 sm:w-20 text-ink ${dim ? 'opacity-35' : ''}`}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block font-serif text-[1.2rem] leading-[1.2] font-normal text-ink">
                        {track.shortTitle}
                      </span>
                      <span className="mt-1 block text-[0.875rem] font-normal text-ink-muted">
                        Track {track.roman}, {countLabel(i).toLowerCase()}
                      </span>
                    </span>
                    <Plus
                      className={`h-5 w-5 shrink-0 text-ink transition-transform ${open ? 'rotate-45' : ''}`}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={`${uid}-m-${i}`}
                  hidden={!open}
                  className="pb-8 sm:px-5 sm:pb-6"
                >
                  <p className="mb-6 text-[1rem] leading-[1.5] font-medium text-ink">
                    {track.title}
                  </p>
                  {topics(i)}
                  <div className="mt-6">{submitLink(i)}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
