import { Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  EXECUTIVE_TEAM,
  LOCAL_ADVISORY_COMMITTEE,
  NATIONAL_ADVISORY_COMMITTEE,
  ORGANIZING_COMMITTEE,
  PATRONS,
} from '../data/conference';

/** Names listed on phones before "Show all". */
const PHONE_LIMIT = 10;

type CommitteeTab = 'organizing' | 'national';

export function CommitteesSection() {
  const [activeTab, setActiveTab] = useState<CommitteeTab>('national');
  const [query, setQuery] = useState('');
  const [showAll, setShowAll] = useState(false);

  const filteredNational = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return NATIONAL_ADVISORY_COMMITTEE;
    return NATIONAL_ADVISORY_COMMITTEE.filter(
      (person) =>
        person.name.toLowerCase().includes(q) ||
        person.affiliation.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <section
      id="committees"
      className="border-b border-rule bg-[#f2f3f5] pb-12 sm:pb-14 lg:pt-28! lg:pb-16"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <h2 className="text-[clamp(1.85rem,3.6vw,2.6rem)] leading-[1.06] font-light tracking-[-0.03em] text-ink">
          Conference Committees
        </h2>

        {/* Unified Leadership sheet: Patrons on top, Executive roles strip below */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-ink/[0.07] bg-white shadow-[0_1px_2px_rgba(17,19,20,0.03),0_10px_28px_rgba(17,19,20,0.035)]">
          <div className="grid divide-y divide-ink/[0.08] sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0">
            {PATRONS.map((person) => (
              <article key={person.name} className="px-5 py-4 sm:px-6 sm:py-5">
                <p className="text-[0.75rem] font-medium text-gold">
                  {person.role}
                </p>
                <h3 className="mt-1 font-serif text-[1.125rem] leading-[1.24] font-light text-ink">
                  {person.name}
                </h3>
                <p className="mt-1 text-[0.8125rem] leading-[1.42] text-ink-muted">
                  {person.affiliation}
                </p>
              </article>
            ))}
          </div>

          <div className="grid gap-4 border-t border-ink/[0.08] bg-[#fafbfc] px-5 py-4 sm:grid-cols-3 sm:gap-6 sm:px-6">
            {EXECUTIVE_TEAM.map((group) => (
              <div key={group.role}>
                <p className="text-[0.75rem] font-medium text-[#0071e3]">
                  {group.role}
                </p>
                <p className="mt-1 text-[0.9rem] leading-[1.48] font-medium text-ink">
                  {group.members.join(' · ')}
                </p>
                {group.affiliation && (
                  <p className="mt-0.5 text-[0.78125rem] text-ink-muted">
                    {group.affiliation}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Tabbed Advisory & Organizing Rosters */}
        <div className="mt-7">
          <div className="flex flex-col gap-3 border-b border-ink/10 sm:flex-row sm:items-end sm:justify-between">
            <div
              role="tablist"
              aria-label="Committee rosters"
              className="scrollbar-none -mx-4 flex items-center gap-6 overflow-x-auto px-4 sm:mx-0 sm:gap-8 sm:px-0"
            >
              <button
                type="button"
                role="tab"
                id="tab-national"
                aria-selected={activeTab === 'national'}
                aria-controls="panel-national"
                onClick={() => setActiveTab('national')}
                className={`relative min-h-11 shrink-0 cursor-pointer pb-2.5 text-[0.9375rem] whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071e3] ${
                  activeTab === 'national'
                    ? 'font-medium text-ink'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                <span className="sm:hidden">National Advisory</span>
                <span className="hidden sm:inline">
                  National Advisory Committee
                </span>{' '}
                <span className="font-mono text-[0.78rem] tabular-nums text-ink-muted">
                  ({NATIONAL_ADVISORY_COMMITTEE.length})
                </span>
                {activeTab === 'national' && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 -bottom-px left-0 h-[2px] bg-[#0071e3]"
                  />
                )}
              </button>

              <button
                type="button"
                role="tab"
                id="tab-organizing"
                aria-selected={activeTab === 'organizing'}
                aria-controls="panel-organizing"
                onClick={() => setActiveTab('organizing')}
                className={`relative min-h-11 shrink-0 cursor-pointer pb-2.5 text-[0.9375rem] whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071e3] ${
                  activeTab === 'organizing'
                    ? 'font-medium text-ink'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                <span className="sm:hidden">Organizing &amp; Local</span>
                <span className="hidden sm:inline">
                  Organizing &amp; Local Advisory
                </span>{' '}
                <span className="font-mono text-[0.78rem] tabular-nums text-ink-muted">
                  ({ORGANIZING_COMMITTEE.length + LOCAL_ADVISORY_COMMITTEE.length})
                </span>
                {activeTab === 'organizing' && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 -bottom-px left-0 h-[2px] bg-[#0071e3]"
                  />
                )}
              </button>
            </div>

            {activeTab === 'national' && (
              <div className="no-print pb-2 sm:w-64 lg:w-72">
                <label htmlFor="committee-search" className="sr-only">
                  Search National Advisory Committee
                </label>
                <div className="relative flex items-center border-b border-ink/25 transition-colors focus-within:border-[#0071e3]">
                  <Search
                    className="pointer-events-none h-3.5 w-3.5 shrink-0 text-ink-muted"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <input
                    id="committee-search"
                    type="text"
                    autoComplete="off"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Filter name or institution"
                    className="h-10 w-full bg-transparent px-2.5 text-[16px] text-ink placeholder:text-ink-muted focus:outline-none sm:h-8 sm:text-[0.875rem] pointer-coarse:h-11 pointer-coarse:text-[16px]"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      aria-label="Clear search"
                      className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink-muted hover:text-ink sm:h-7 sm:w-7 pointer-coarse:h-11 pointer-coarse:w-11"
                    >
                      <X className="h-3.5 w-3.5" strokeWidth={1.8} />
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {activeTab === 'national' ? (
            <div
              role="tabpanel"
              id="panel-national"
              aria-labelledby="tab-national"
              className="mt-4 rounded-2xl border border-ink/[0.07] bg-white px-5 py-3 shadow-[0_1px_2px_rgba(17,19,20,0.03),0_10px_28px_rgba(17,19,20,0.035)] sm:px-6 sm:py-4"
            >
              {query.trim() && (
                <p className="mb-3 text-[0.8125rem] text-ink-muted">
                  Showing {filteredNational.length} of{' '}
                  {NATIONAL_ADVISORY_COMMITTEE.length} members
                </p>
              )}

              {filteredNational.length > 0 ? (
                <ul className="grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {filteredNational.map((person, i) => (
                    <li
                      key={`${person.name}-${person.affiliation}`}
                      className={`border-b border-ink/[0.07] py-2.5 ${
                        i >= PHONE_LIMIT && !showAll && !query.trim()
                          ? 'max-sm:hidden print:block'
                          : ''
                      }`}
                    >
                      <span className="block text-[0.875rem] leading-snug font-medium text-ink">
                        {person.name}
                      </span>
                      <span className="mt-0.5 block text-[0.78125rem] leading-snug text-ink-muted">
                        {person.affiliation}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="py-6 text-center">
                  <p className="text-[0.9375rem] text-ink-secondary">
                    No members found for “{query}”.
                  </p>
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="mt-2 min-h-11 cursor-pointer px-4 text-[0.875rem] font-medium text-[#0071e3] underline underline-offset-4"
                  >
                    Clear search
                  </button>
                </div>
              )}

              {!query.trim() && (
                <button
                  type="button"
                  aria-expanded={showAll}
                  onClick={() => setShowAll(!showAll)}
                  className="no-print mt-4 h-11 w-full cursor-pointer rounded-full border border-ink/15 bg-[#fafbfc] text-[0.875rem] font-medium text-ink sm:hidden"
                >
                  {showAll
                    ? 'Show fewer members'
                    : `Show all ${NATIONAL_ADVISORY_COMMITTEE.length} members`}
                </button>
              )}
            </div>
          ) : (
            <div
              role="tabpanel"
              id="panel-organizing"
              aria-labelledby="tab-organizing"
              className="mt-4 grid gap-8 rounded-2xl border border-ink/[0.07] bg-white p-5 shadow-[0_1px_2px_rgba(17,19,20,0.03),0_10px_28px_rgba(17,19,20,0.035)] sm:p-6 md:grid-cols-12"
            >
              <div className="md:col-span-5">
                <h3 className="text-[1.15rem] font-light text-ink">
                  Organizing Committee
                </h3>
                <ul className="mt-3 divide-y divide-ink/[0.08] border-t border-ink/[0.08]">
                  {ORGANIZING_COMMITTEE.map((member) => (
                    <li
                      key={member}
                      className="py-2.5 text-[0.9375rem] font-medium text-ink"
                    >
                      {member}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-7">
                <h3 className="text-[1.15rem] font-light text-ink">
                  Local Advisory Committee
                </h3>
                <ul className="mt-3 grid gap-x-8 border-t border-ink/[0.08] sm:grid-cols-2">
                  {LOCAL_ADVISORY_COMMITTEE.map((member) => (
                    <li
                      key={member}
                      className="border-b border-ink/[0.08] py-2.5 text-[0.9375rem] font-medium text-ink"
                    >
                      {member}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
