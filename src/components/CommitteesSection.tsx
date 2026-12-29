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
const PHONE_LIMIT = 8;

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
      className="ambient-field-light border-b border-white/60 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <h2 className="text-[clamp(1.75rem,4.5vw,2.6rem)] leading-[1.1] font-light tracking-[-0.03em] text-ink">
          Conference Committees
        </h2>

        {/* Patrons & Chair */}
        <div className="mt-5 grid sm:gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {PATRONS.map((person) => (
            <article
              key={person.name}
              className="phone-flat phone-row liquid-glass rounded-3xl p-5 sm:p-6"
            >
              <p className="text-[0.8125rem] font-medium text-gold">
                {person.role}
              </p>
              <h3 className="mt-2 text-[1.2rem] leading-[1.28] font-light text-ink sm:mt-2.5 sm:text-[1.25rem]">
                {person.name}
              </h3>
              <p className="mt-1.5 text-[0.875rem] leading-[1.55] text-ink-muted sm:mt-2 sm:text-[0.9rem]">
                {person.affiliation}
              </p>
            </article>
          ))}
        </div>

        {/* Executive Organizing Roles */}
        <div className="phone-flat liquid-glass mt-8 grid gap-6 rounded-3xl p-5 sm:mt-4 sm:grid-cols-3 sm:gap-8 sm:p-8">
          {EXECUTIVE_TEAM.map((group) => (
            <div key={group.role}>
              <p className="text-[0.84375rem] font-medium text-[#00508f] sm:text-[0.875rem]">
                {group.role}
              </p>
              <ul className="mt-2.5 space-y-1 sm:mt-3 sm:space-y-1.5">
                {group.members.map((member) => (
                  <li
                    key={member}
                    className="font-serif text-[1.15rem] leading-snug font-light text-ink sm:text-[1.2rem]"
                  >
                    {member}
                  </li>
                ))}
              </ul>
              {group.affiliation && (
                <p className="mt-1.5 text-[0.875rem] leading-[1.55] text-ink-muted sm:mt-2 sm:text-[0.9rem]">
                  {group.affiliation}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Tabbed Advisory & Organizing Rosters */}
        <div className="mt-10 sm:mt-12">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Committee rosters"
              className="liquid-glass grid grid-cols-2 gap-1 rounded-full p-1.5 sm:flex sm:self-start"
            >
              <button
                type="button"
                role="tab"
                id="tab-national"
                aria-selected={activeTab === 'national'}
                aria-controls="panel-national"
                onClick={() => setActiveTab('national')}
                className={`min-h-11 cursor-pointer rounded-full px-2 text-[clamp(0.75rem,3.5vw,0.9375rem)] whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-azure sm:px-5 sm:text-[0.9375rem] ${
                  activeTab === 'national'
                    ? 'liquid-glass-pill font-medium text-ink'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                <span className="sm:hidden">National Advisory</span>
                <span className="hidden sm:inline">
                  National Advisory Committee
                </span>{' '}
                ({NATIONAL_ADVISORY_COMMITTEE.length})
              </button>

              <button
                type="button"
                role="tab"
                id="tab-organizing"
                aria-selected={activeTab === 'organizing'}
                aria-controls="panel-organizing"
                onClick={() => setActiveTab('organizing')}
                className={`min-h-11 cursor-pointer rounded-full px-2 text-[clamp(0.75rem,3.5vw,0.9375rem)] whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-azure sm:px-5 sm:text-[0.9375rem] ${
                  activeTab === 'organizing'
                    ? 'liquid-glass-pill font-medium text-ink'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                <span className="sm:hidden">Organizing &amp; Local</span>
                <span className="hidden sm:inline">
                  Organizing &amp; Local Advisory
                </span>{' '}
                ({ORGANIZING_COMMITTEE.length + LOCAL_ADVISORY_COMMITTEE.length}
                )
              </button>
            </div>

            {activeTab === 'national' && (
              <div className="no-print">
                <label htmlFor="committee-search" className="sr-only">
                  Search National Advisory Committee
                </label>
                <div className="relative w-full lg:w-80">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-4 z-10 h-4 w-4 -translate-y-1/2 text-ink-muted"
                    strokeWidth={1.75}
                  />
                  <input
                    id="committee-search"
                    type="text"
                    autoComplete="off"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search name or institution"
                    className="liquid-glass-pill w-full rounded-full h-12 pr-12 pl-11 text-[1rem] text-ink placeholder:text-ink-muted focus:border-azure focus-visible:outline-2 focus-visible:outline-azure"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      aria-label="Clear search"
                      className="absolute top-0 right-0 z-10 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full text-ink-muted hover:text-ink"
                    >
                      <X className="h-4 w-4" strokeWidth={1.75} />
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
              className="phone-flat liquid-glass mt-5 rounded-3xl p-5 sm:mt-4 sm:p-8"
            >
              {query.trim() && (
                <p className="mb-5 text-[0.875rem] text-ink-muted">
                  Showing {filteredNational.length} of{' '}
                  {NATIONAL_ADVISORY_COMMITTEE.length} members
                </p>
              )}

              {filteredNational.length > 0 ? (
                <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2 sm:gap-y-5 lg:grid-cols-3">
                  {filteredNational.map((person, i) => (
                    <li
                      key={`${person.name}-${person.affiliation}`}
                      className={`border-b border-rule pb-3 sm:pb-3.5 ${
                        i >= PHONE_LIMIT && !showAll && !query.trim()
                          ? 'max-sm:hidden print:block'
                          : ''
                      }`}
                    >
                      <span className="block text-[0.95rem] font-medium text-ink sm:text-[0.96875rem]">
                        {person.name}
                      </span>
                      <span className="mt-0.5 block text-[0.84375rem] text-ink-muted sm:text-[0.875rem]">
                        {person.affiliation}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="py-6 text-center">
                  <p className="text-[1rem] text-ink-secondary">
                    No members found for “{query}”.
                  </p>
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="mt-3 min-h-[44px] cursor-pointer px-4 text-[0.9375rem] font-medium text-azure underline underline-offset-4"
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
                  className="no-print liquid-glass-pill mt-5 h-12 w-full cursor-pointer rounded-full text-[0.9375rem] font-medium text-ink sm:hidden"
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
              className="phone-flat liquid-glass mt-5 grid gap-8 rounded-3xl p-5 sm:mt-4 sm:gap-12 sm:p-8 md:grid-cols-12"
            >
              <div className="md:col-span-5">
                <h3 className="text-[1.2rem] font-light text-ink sm:text-[1.25rem]">
                  Organizing Committee
                </h3>
                <ul className="mt-4 divide-y divide-rule border-t border-rule">
                  {ORGANIZING_COMMITTEE.map((member) => (
                    <li
                      key={member}
                      className="py-3 text-[0.95rem] font-medium text-ink sm:py-3.5 sm:text-[1rem]"
                    >
                      {member}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-7">
                <h3 className="text-[1.2rem] font-light text-ink sm:text-[1.25rem]">
                  Local Advisory Committee
                </h3>
                <ul className="mt-4 grid gap-x-8 border-t border-rule sm:grid-cols-2">
                  {LOCAL_ADVISORY_COMMITTEE.map((member) => (
                    <li
                      key={member}
                      className="border-b border-rule py-3 text-[0.95rem] font-medium text-ink sm:py-3.5 sm:text-[1rem]"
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
