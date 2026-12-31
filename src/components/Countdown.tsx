import { useEffect, useState } from 'react';
import { CONFERENCE_META } from '../data/conference';

const START = Date.parse(CONFERENCE_META.startsAt);
const END = Date.parse(CONFERENCE_META.endsAt);

const pad = (n: number) => String(n).padStart(2, '0');

/** Current time, refreshed exactly as each second turns over. */
function useNow() {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    let id: number;
    const schedule = () => {
      id = window.setTimeout(
        () => {
          const t = Date.now();
          setNow(t);
          if (t < END) schedule();
        },
        1000 - (Date.now() % 1000),
      );
    };
    schedule();
    return () => window.clearTimeout(id);
  }, []);

  return now;
}

export function Countdown({
  dark = false,
  compact = false,
}: {
  dark?: boolean;
  compact?: boolean;
}) {
  const now = useNow();
  if (now >= START) {
    return (
      <p
        className={`text-[0.9375rem] font-medium ${dark ? 'text-white/90' : 'text-ink'}`}
      >
        {now < END
          ? 'The conference is under way'
          : 'The conference has concluded'}
      </p>
    );
  }

  // Round up so the display reaches zero exactly at the start time.
  const left = Math.ceil((START - now) / 1000);
  const days = Math.floor(left / 86400);
  const units = [
    { label: 'Days', value: pad(days) },
    { label: 'Hours', value: pad(Math.floor(left / 3600) % 24) },
    { label: 'Minutes', value: pad(Math.floor(left / 60) % 60) },
    { label: 'Seconds', value: pad(left % 60) },
  ];

  if (compact) {
    return (
      <div
        role="timer"
        aria-label={`Conference begins in ${days} ${days === 1 ? 'day' : 'days'}`}
        className="inline-flex items-center justify-center gap-2 sm:gap-6"
      >
        {units.map((unit, idx) => (
          <div key={unit.label} className="flex items-center gap-2 sm:gap-6">
            <div className="flex min-w-[3.25rem] flex-col items-center">
              <span className="font-sans text-[1.5rem] leading-none font-light tracking-[-0.02em] tabular-nums text-white sm:text-[1.75rem]">
                {unit.value}
              </span>
              <span className="mt-1.5 text-[0.75rem] text-white/72 sm:text-[0.8125rem]">
                {unit.label}
              </span>
            </div>
            {idx < units.length - 1 && (
              <span
                aria-hidden="true"
                className="h-5 w-px bg-white/15 sm:h-6"
              />
            )}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      role="timer"
      aria-label={`Conference begins in ${days} ${days === 1 ? 'day' : 'days'}`}
    >
      <p
        aria-hidden="true"
        className={`text-[0.9375rem] ${dark ? 'text-white/70' : 'text-ink-secondary'}`}
      >
        Conference begins in
      </p>
      <div
        aria-hidden="true"
        className="mt-1.5 flex justify-between gap-3 sm:mt-2 sm:justify-start sm:gap-9"
      >
        {units.map((unit) => (
          <div key={unit.label} className="min-w-[3.25rem]">
            <span
              className={`block font-serif text-[2.35rem] leading-[1.05] font-light tracking-[-0.03em] tabular-nums sm:text-[2.6rem] ${
                dark ? 'text-white' : 'text-ink'
              }`}
            >
              {unit.value}
            </span>
            <span
              className={`mt-1 block text-[0.8125rem] ${
                dark ? 'text-white/70' : 'text-ink-secondary'
              }`}
            >
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
