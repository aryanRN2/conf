import { ArrowRight, Plus, Search, X } from 'lucide-react';
import { useId, useState, type KeyboardEvent, type ReactNode } from 'react';
import { CONFERENCE_META, TRACKS } from '../data/conference';

const SUGGESTIONS = ['LiDAR', 'Floods', 'Biodiversity', 'Water', 'Policy'];

function Highlight({ text, term }: { text: string; term: string }) {
  if (!term) return text;
  const parts: ReactNode[] = [];
  const lower = text.toLowerCase();
  let from = 0;
  let at = lower.indexOf(term);
  while (at !== -1) {
    parts.push(
      text.slice(from, at),
      <mark key={at} className="rounded-[3px] bg-[#0071e3]/15 px-0.5 text-ink">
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
      ArrowDown: active === last ? 0 : active + 1,
      ArrowUp: active === 0 ? last : active - 1,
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

  const topicList = (i: number) => (
    <ol className="divide-y divide-ink/[0.08] border-t border-ink/[0.08]">
      {TRACKS[i].subThemes.map((sub, idx) => {
        const dim = term && !sub.toLowerCase().includes(term);
        return (
            <li
            key={sub}
            className={`flex items-baseline gap-3 py-2.5 text-[0.9375rem] leading-[1.55] transition-opacity sm:gap-4 ${
              dim ? 'text-ink-muted opacity-45' : 'text-ink-secondary'
            }`}
          >
            <span className="w-5 shrink-0 font-mono text-[0.72rem] tabular-nums text-ink-muted">
              {String(idx + 1).padStart(2, '0')}
            </span>
            <span className="min-w-0">
              <Highlight text={sub} term={term} />
            </span>
          </li>
        );
      })}
    </ol>
  );

  const submitLink = (i: number) => (
    <a
      href={CONFERENCE_META.abstractUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group/link liquid-glass-azure inline-flex h-11 w-full items-center justify-between gap-3 rounded-full px-5 text-[0.875rem] font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:h-10 sm:w-auto"
    >
      <span>Submit to Track {TRACKS[i].roman}</span>
      <ArrowRight
        className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-1"
        strokeWidth={1.85}
        aria-hidden="true"
      />
    </a>
  );

  return (
    <section
      id="themes"
      className="border-b border-rule bg-[#f2f3f5] pb-10 sm:pb-12 lg:pt-28! lg:pb-14"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Compact heading + single-line hairline search */}
        <div className="flex flex-col gap-5 border-b border-ink/10 pb-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div>
            <h2 className="text-[clamp(1.85rem,3.4vw,2.5rem)] leading-[1.06] font-light tracking-[-0.03em] text-ink">
              Themes and Sub-themes
            </h2>
            <p className="mt-2 text-[0.9375rem] text-ink-secondary">
              Select a track or search a keyword.
            </p>
          </div>

          <div className="no-print w-full lg:max-w-[340px]">
            <label htmlFor={`${uid}-search`} className="sr-only">
              Search conference topics
            </label>
            <div className="relative flex items-center border-b border-ink/25 transition-colors focus-within:border-[#0071e3]">
              <Search
                className="pointer-events-none h-3.5 w-3.5 shrink-0 text-ink-muted"
                strokeWidth={1.8}
                aria-hidden="true"
              />
              <input
                id={`${uid}-search`}
                type="text"
                value={query}
                onChange={(e) => search(e.target.value)}
                autoComplete="off"
                placeholder="Search topics"
                className="h-11 w-full bg-transparent px-2.5 text-[16px] text-ink placeholder:text-ink-muted focus:outline-none sm:h-9 sm:text-[0.9375rem] pointer-coarse:h-11 pointer-coarse:text-[16px]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-[#0071e3] sm:h-8 sm:w-8 pointer-coarse:h-11 pointer-coarse:w-11"
                >
                  <X
                    className="h-4 w-4 sm:h-3.5 sm:w-3.5"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </button>
              )}
            </div>

            <div className="mt-1.5 flex min-h-6 items-center gap-x-2 text-[0.8125rem] text-ink-muted max-sm:scrollbar-none max-sm:-mx-4 max-sm:flex-nowrap max-sm:gap-x-3 max-sm:overflow-x-auto max-sm:px-4 sm:mt-2 sm:flex-wrap sm:gap-x-2.5 sm:gap-y-0.5 sm:text-[0.78125rem]">
              {term ? (
                <span role="status" className="py-1.5 text-ink-secondary sm:py-0">
                  {total
                    ? `${total} ${total === 1 ? 'match' : 'matches'} in ${trackHits} ${trackHits === 1 ? 'track' : 'tracks'}`
                    : 'No match — try another keyword.'}
                </span>
              ) : (
                SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => search(s)}
                    className="inline-flex min-h-11 shrink-0 cursor-pointer items-center whitespace-nowrap px-1.5 text-ink-muted transition-colors hover:text-[#0071e3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071e3] sm:min-h-0 sm:px-0 pointer-coarse:min-h-11 pointer-coarse:px-1.5"
                  >
                    {s}
                  </button>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Desktop: compact index + clean white sheet fitting cleanly on one screen */}
        <div className="mt-6 hidden lg:grid lg:grid-cols-12 lg:items-start lg:gap-10 xl:gap-12">
          <div
            role="tablist"
            aria-label="Conference tracks"
            aria-orientation="vertical"
            className="divide-y divide-ink/[0.08] border-b border-ink/[0.08] lg:col-span-4"
          >
            {TRACKS.map((track, i) => {
              const on = i === active;
              const dim = Boolean(term && !matches[i]);
              const count = term ? matches[i] : track.subThemes.length;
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
                  className={`group relative flex w-full cursor-pointer items-center gap-3.5 py-3.5 pr-2 pl-4 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#0071e3] ${
                    dim ? 'opacity-35 hover:opacity-75' : ''
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute top-2.5 bottom-2.5 left-0 w-[2px] rounded-full transition-colors duration-150 ${
                      on
                        ? 'bg-[#0071e3]'
                        : 'bg-transparent group-hover:bg-ink/20'
                    }`}
                  />

                  <span
                    className={`w-5 shrink-0 font-mono text-[0.72rem] tabular-nums transition-colors ${
                      on ? 'font-medium text-[#0071e3]' : 'text-ink-muted'
                    }`}
                  >
                    {track.number}
                  </span>

                  <span
                    className={`min-w-0 flex-1 font-serif text-[1.15rem] leading-[1.22] font-light tracking-[-0.012em] transition-colors ${
                      on ? 'text-ink' : 'text-ink-secondary group-hover:text-ink'
                    }`}
                  >
                    {track.shortTitle}
                  </span>

                  <span
                    className={`shrink-0 font-mono text-[0.72rem] tabular-nums ${
                      term && matches[i]
                        ? 'font-medium text-[#0071e3]'
                        : 'text-ink-muted'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id={`${uid}-panel`}
            aria-labelledby={`${uid}-tab-${active}`}
            className="rounded-2xl border border-ink/[0.07] bg-white p-7 shadow-[0_1px_2px_rgba(17,19,20,0.03),0_10px_28px_rgba(17,19,20,0.035)] lg:col-span-8 xl:p-8"
          >
            <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-[0.78125rem] font-medium text-[#0071e3]">
                  Track {TRACKS[active].roman}
                </p>
                <h3 className="mt-1 max-w-[34ch] text-[clamp(1.4rem,2vw,1.75rem)] leading-[1.16] font-light tracking-[-0.02em] text-ink">
                  {TRACKS[active].title}
                </h3>
              </div>
              <div className="shrink-0">{submitLink(active)}</div>
            </div>

            {topicList(active)}
          </div>
        </div>

        {/* Phones & tablets: compact hairline accordion */}
        <div className="mt-4 divide-y divide-ink/10 border-b border-ink/10 lg:hidden">
          {TRACKS.map((track, i) => {
            const open = mobileOpen && i === active;
            const dim = Boolean(term && !matches[i]);
            return (
              <div key={track.roman}>
                <h3 className="font-sans">
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`${uid}-m-${i}`}
                    onClick={(e) => {
                      setMobileOpen(!open);
                      setActive(i);
                      const el = e.currentTarget;
                      requestAnimationFrame(() => {
                        if (el.getBoundingClientRect().top < 8) {
                          el.scrollIntoView({ block: 'start' });
                        }
                      });
                    }}
                    className={`flex min-h-[54px] w-full cursor-pointer items-center gap-3.5 py-4 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#0071e3] ${
                      dim ? 'opacity-40' : ''
                    }`}
                  >
                    <span
                      className={`w-6 shrink-0 font-serif text-[1.25rem] leading-none font-light ${
                        open ? 'text-[#0071e3]' : 'text-ink-muted'
                      }`}
                    >
                      {track.roman}
                    </span>
                    <span className="min-w-0 flex-1 font-serif text-[1.15rem] leading-[1.2] font-light text-ink">
                      {track.shortTitle}
                    </span>
                    <Plus
                      className={`h-5 w-5 shrink-0 text-ink-secondary transition-transform duration-200 sm:h-4 sm:w-4 ${
                        open ? 'rotate-45 text-[#0071e3]' : ''
                      }`}
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={`${uid}-m-${i}`}
                  hidden={!open}
                  className="pb-6 sm:pl-9"
                >
                  <p className="mb-3 text-[0.9rem] leading-[1.45] font-medium text-ink">
                    {track.title}
                  </p>
                  {topicList(i)}
                  <div className="mt-5">{submitLink(i)}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
