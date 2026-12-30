import { ArrowRight, Plus } from 'lucide-react';
import { useState } from 'react';
import { CONFERENCE_META, TRACKS } from '../data/conference';

export function ThemesSection() {
  const [openIndices, setOpenIndices] = useState<number[]>([0]);

  const allOpen = openIndices.length === TRACKS.length;

  const toggleTrack = (idx: number) => {
    setOpenIndices((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx],
    );
  };

  const toggleAll = () => {
    setOpenIndices(allOpen ? [0] : TRACKS.map((_, i) => i));
  };

  return (
    <section
      id="themes"
      className="ambient-field-cool border-b border-white/60 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-5">
          <div className="max-w-[64ch]">
            <h2 className="text-[clamp(1.75rem,4.5vw,2.6rem)] leading-[1.1] font-light tracking-[-0.03em] text-ink">
              Themes and Sub-themes
            </h2>
            <p className="mt-2.5 text-[0.96875rem] leading-[1.6] text-ink-secondary sm:mt-3 sm:text-[1rem]">
              Select any track below to view its full list of topics.
            </p>
          </div>

          <button
            type="button"
            onClick={toggleAll}
            className="no-print liquid-glass-pill min-h-[42px] self-start cursor-pointer rounded-full px-5 py-2 text-[0.875rem] font-medium text-ink transition-all duration-200 hover:text-azure focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-azure sm:min-h-0 sm:self-auto"
          >
            {allOpen ? 'Collapse all' : 'Expand all tracks'}
          </button>
        </div>

        <div className="mt-8 space-y-3 sm:mt-10 sm:space-y-3.5">
          {TRACKS.map((track, idx) => {
            const isOpen = openIndices.includes(idx);
            const panelId = `track-panel-${track.roman}`;
            const triggerId = `track-trigger-${track.roman}`;

            return (
              <div
                key={track.roman}
                className={`rounded-2xl transition-all duration-300 ${
                  isOpen
                    ? 'liquid-glass'
                    : 'liquid-glass-subtle hover:bg-white/60'
                }`}
              >
                <button
                  type="button"
                  id={triggerId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleTrack(idx)}
                  className="group flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-4 text-left transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-azure sm:gap-4 sm:px-7 sm:py-6"
                >
                  <div className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6">
                    <span
                      className={`shrink-0 text-[0.8125rem] font-medium transition-colors sm:text-[0.875rem] ${
                        isOpen
                          ? 'text-azure'
                          : 'text-ink-muted group-hover:text-azure'
                      }`}
                    >
                      Track {track.roman}
                    </span>
                    <span className="break-words font-serif text-[clamp(1.125rem,3.6vw,1.5rem)] leading-[1.24] font-light tracking-[-0.015em] text-ink">
                      {track.title}
                    </span>
                  </div>

                  <div className="flex shrink-0 items-center gap-3 sm:gap-4">
                    <span className="hidden text-[0.875rem] text-ink-muted sm:inline">
                      {track.subThemes.length} topics
                    </span>
                    <span
                      aria-hidden="true"
                      className={`flex h-10 w-10 items-center justify-center rounded-full transition-all duration-200 sm:h-9 sm:w-9 ${
                        isOpen
                          ? 'liquid-glass-azure text-white'
                          : 'liquid-glass-pill text-ink group-hover:text-azure'
                      }`}
                    >
                      <Plus
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isOpen ? 'rotate-45' : 'rotate-0'
                        }`}
                        strokeWidth={1.75}
                      />
                    </span>
                  </div>
                </button>

                {/* Smooth CSS grid-row accordion reveal */}
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-rule px-4 pt-5 pb-6 sm:px-7 sm:pt-6 sm:pb-7 sm:pl-[118px]">
                      <p className="mb-3.5 text-[0.8125rem] text-ink-muted sm:hidden">
                        {track.subThemes.length} topics
                      </p>

                      <ul className="space-y-3 sm:space-y-3.5">
                        {track.subThemes.map((sub) => (
                          <li
                            key={sub}
                            className="flex items-start gap-3 text-[0.95rem] leading-[1.65] text-ink-secondary sm:text-[1rem] sm:leading-[1.68]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-azure"
                            />
                            <span className="min-w-0 break-words">{sub}</span>
                          </li>
                        ))}
                      </ul>

                      <a
                        href={CONFERENCE_META.registrationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link mt-5 inline-flex min-h-[44px] items-center gap-2 text-[0.9375rem] font-medium text-azure transition-opacity hover:opacity-75 sm:mt-6 sm:min-h-0"
                      >
                        <span>Submit an abstract under Track {track.roman}</span>
                        <ArrowRight
                          className="h-4 w-4 shrink-0 transition-transform group-hover/link:translate-x-1"
                          strokeWidth={1.75}
                        />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
