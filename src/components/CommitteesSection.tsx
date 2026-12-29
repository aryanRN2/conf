import { Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  EXECUTIVE_TEAM,
  LOCAL_ADVISORY_COMMITTEE,
  NATIONAL_ADVISORY_COMMITTEE,
  ORGANIZING_COMMITTEE,
  PATRONS,
} from '../data/conference';

type CommitteeTab = 'organizing' | 'national';

export function CommitteesSection() {
  const [activeTab, setActiveTab] = useState<CommitteeTab>('national');
  const [query, setQuery] = useState('');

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
      className="border-b border-rule bg-paper py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <h2 className="text-[clamp(1.9rem,3vw,2.6rem)] leading-[1.1] font-light tracking-[-0.03em] text-ink">
          Conference Committees
        </h2>

        {/* Patrons & Chair */}
        <div className="mt-12 grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
          {PATRONS.map((person) => (
            <article key={person.name} className="bg-surface p-6">
              <p className="text-[0.8125rem] font-medium text-gold">
                {person.role}
              </p>
              <h3 className="mt-2.5 text-[1.25rem] leading-[1.28] font-light text-ink">
                {person.name}
              </h3>
              <p className="mt-2 text-[0.9rem] leading-[1.55] text-ink-muted">
                {person.affiliation}
              </p>
            </article>
          ))}
        </div>

        {/* Executive Organizing Roles */}
        <div className="mt-10 grid gap-8 border-b border-rule pb-12 sm:grid-cols-3">
          {EXECUTIVE_TEAM.map((group) => (
            <div key={group.role}>
              <p className="text-[0.875rem] font-medium text-azure">
                {group.role}
              </p>
              <ul className="mt-3 space-y-1.5">
                {group.members.map((member) => (
                  <li
                    key={member}
                    className="font-serif text-[1.2rem] leading-snug font-light text-ink"
                  >
                    {member}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Tabbed Advisory & Organizing Rosters */}
        <div className="mt-12">
          <div className="flex flex-col gap-5 border-b border-rule sm:flex-row sm:items-end sm:justify-between">
            <div
              role="tablist"
              aria-label="Committee rosters"
              className="flex items-center gap-8 overflow-x-auto"
            >
              <button
                type="button"
                role="tab"
                id="tab-national"
                aria-selected={activeTab === 'national'}
                aria-controls="panel-national"
                onClick={() => setActiveTab('national')}
                className={`relative shrink-0 cursor-pointer pb-4 text-[1rem] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-azure ${
                  activeTab === 'national'
                    ? 'font-medium text-ink'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                National Advisory Committee ({NATIONAL_ADVISORY_COMMITTEE.length})
                {activeTab === 'national' && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 -bottom-px left-0 h-[2px] bg-azure"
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
                className={`relative shrink-0 cursor-pointer pb-4 text-[1rem] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-azure ${
                  activeTab === 'organizing'
                    ? 'font-medium text-ink'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                Organizing &amp; Local Advisory (
                {ORGANIZING_COMMITTEE.length + LOCAL_ADVISORY_COMMITTEE.length})
                {activeTab === 'organizing' && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 -bottom-px left-0 h-[2px] bg-azure"
                  />
                )}
              </button>
            </div>

            {activeTab === 'national' && (
              <div className="no-print pb-3">
                <label htmlFor="committee-search" className="sr-only">
                  Search National Advisory Committee
                </label>
                <div className="relative w-full sm:w-80">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted"
                    strokeWidth={1.75}
                  />
                  <input
                    id="committee-search"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search name or institution"
                    className="w-full border border-rule-strong bg-surface py-2 pr-9 pl-10 text-[0.9375rem] text-ink placeholder:text-ink-muted focus:border-azure focus:outline-none"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      aria-label="Clear search"
                      className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-ink-muted hover:text-ink"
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
              className="pt-8"
            >
              {query.trim() && (
                <p className="mb-5 text-[0.875rem] text-ink-muted">
                  Showing {filteredNational.length} of{' '}
                  {NATIONAL_ADVISORY_COMMITTEE.length} members
                </p>
              )}

              {filteredNational.length > 0 ? (
                <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredNational.map((person) => (
                    <li
                      key={`${person.name}-${person.affiliation}`}
                      className="border-b border-rule pb-3.5"
                    >
                      <span className="block text-[0.96875rem] font-medium text-ink">
                        {person.name}
                      </span>
                      <span className="mt-0.5 block text-[0.875rem] text-ink-muted">
                        {person.affiliation}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="border border-rule bg-surface px-6 py-10 text-center">
                  <p className="text-[1rem] text-ink-secondary">
                    No members found for “{query}”.
                  </p>
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="mt-3 cursor-pointer text-[0.9375rem] font-medium text-azure underline underline-offset-4"
                  >
                    Clear search
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div
              role="tabpanel"
              id="panel-organizing"
              aria-labelledby="tab-organizing"
              className="grid gap-12 pt-8 md:grid-cols-12"
            >
              <div className="md:col-span-5">
                <h3 className="text-[1.25rem] font-light text-ink">
                  Organizing Committee
                </h3>
                <ul className="mt-4 divide-y divide-rule border-t border-rule">
                  {ORGANIZING_COMMITTEE.map((member) => (
                    <li
                      key={member}
                      className="py-3.5 text-[1rem] font-medium text-ink"
                    >
                      {member}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-7">
                <h3 className="text-[1.25rem] font-light text-ink">
                  Local Advisory Committee
                </h3>
                <ul className="mt-4 grid gap-x-8 border-t border-rule sm:grid-cols-2">
                  {LOCAL_ADVISORY_COMMITTEE.map((member) => (
                    <li
                      key={member}
                      className="border-b border-rule py-3.5 text-[1rem] font-medium text-ink"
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
