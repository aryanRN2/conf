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
      id = window.setTimeout(() => {
        const t = Date.now();
        setNow(t);
        if (t < END) schedule();
      }, 1000 - (Date.now() % 1000));
    };
    schedule();
    return () => window.clearTimeout(id);
  }, []);

  return now;
}

export function Countdown() {
  const now = useNow();
  if (now >= START) {
    return (
      <p className="text-[1rem] font-medium text-ink">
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

  return (
    <div
      role="timer"
      aria-label={`Conference begins in ${days} ${days === 1 ? 'day' : 'days'}`}
    >
      <p aria-hidden="true" className="text-[0.9375rem] text-ink-secondary">
        Conference begins in
      </p>
      <div aria-hidden="true" className="mt-1.5 flex justify-between gap-3 sm:mt-2 sm:justify-start sm:gap-9">
        {units.map((unit) => (
          <div key={unit.label} className="min-w-[3.25rem]">
            <span className="block overflow-hidden font-serif text-[2.35rem] leading-[1.05] font-light tracking-[-0.03em] tabular-nums text-ink sm:text-[2.6rem]">
              {unit.value.split('').map((digit, i) => (
                <span key={`${i}-${digit}`} className="countdown-digit">
                  {digit}
                </span>
              ))}
            </span>
            <span className="mt-1 block text-[0.8125rem] text-ink-secondary">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
