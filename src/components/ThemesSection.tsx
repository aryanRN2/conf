import { ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { TRACKS } from '../data/conference';

export function ThemesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeTrack = TRACKS[activeIndex] ?? TRACKS[0];

  return (
    <section
      id="themes"
      className="border-b border-rule bg-stone-soft py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-[64ch]">
          <h2 className="text-[clamp(1.9rem,3vw,2.6rem)] leading-[1.1] font-light tracking-[-0.03em] text-ink">
            Themes and Sub-themes
          </h2>
          <p className="mt-3 text-[1rem] leading-[1.65] text-ink-secondary">
            Five tracks spanning Earth observation, climate resilience,
            biodiversity, sustainable development, and geospatial governance.
          </p>
        </div>

        {/* Desktop Tab Split View */}
        <div className="mt-12 hidden border-t border-rule lg:grid lg:grid-cols-12">
          <div
            role="tablist"
            aria-label="Conference tracks"
            aria-orientation="vertical"
            className="border-r border-rule lg:col-span-5"
          >
            {TRACKS.map((track, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={track.roman}
                  type="button"
                  role="tab"
                  id={`track-tab-${track.roman}`}
                  aria-selected={isSelected}
                  aria-controls={`track-panel-${track.roman}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative flex w-full cursor-pointer items-center justify-between gap-4 border-b border-rule px-6 py-5 text-left transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-azure ${
                    isSelected
                      ? 'bg-surface'
                      : 'bg-transparent hover:bg-paper'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute top-0 bottom-0 left-0 w-[3px] transition-colors ${
                      isSelected ? 'bg-azure' : 'bg-transparent'
                    }`}
                  />
                  <div>
                    <span
                      className={`block text-[0.8125rem] font-medium ${
                        isSelected ? 'text-azure' : 'text-ink-muted'
                      }`}
                    >
                      Track {track.roman}
                    </span>
                    <span
                      className={`mt-1 block font-serif text-[1.2rem] leading-[1.3] font-light ${
                        isSelected
                          ? 'text-ink'
                          : 'text-ink-secondary group-hover:text-ink'
                      }`}
                    >
                      {track.title}
                    </span>
                  </div>
                  <ChevronRight
                    className={`h-4 w-4 shrink-0 ${
                      isSelected
                        ? 'text-azure'
                        : 'text-rule-strong group-hover:text-ink-muted'
                    }`}
                    strokeWidth={1.75}
                  />
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id={`track-panel-${activeTrack.roman}`}
            aria-labelledby={`track-tab-${activeTrack.roman}`}
            className="border-b border-rule bg-surface p-10 lg:col-span-7"
          >
            <p className="text-[0.875rem] font-medium text-azure">
              Track {activeTrack.roman}
            </p>
            <h3 className="mt-2 text-[1.85rem] leading-[1.2] font-light tracking-[-0.02em] text-ink">
              {activeTrack.title}
            </h3>

            <ul className="mt-8 space-y-4 border-t border-rule pt-6">
              {activeTrack.subThemes.map((sub) => (
                <li
                  key={sub}
                  className="flex items-start gap-3 text-[1rem] leading-[1.68] text-ink-secondary"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-azure"
                  />
                  <span>{sub}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Mobile Stacked List */}
        <div className="mt-10 divide-y divide-rule border-y border-rule lg:hidden">
          {TRACKS.map((track) => (
            <article key={track.roman} className="py-8">
              <p className="text-[0.875rem] font-medium text-azure">
                Track {track.roman}
              </p>
              <h3 className="mt-1.5 text-[1.5rem] leading-[1.22] font-light text-ink">
                {track.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {track.subThemes.map((sub) => (
                  <li
                    key={sub}
                    className="flex items-start gap-3 text-[0.96875rem] leading-[1.65] text-ink-secondary"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-azure"
                    />
                    <span>{sub}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
