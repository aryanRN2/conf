import { IMPORTANT_DATES } from '../data/conference';

const todayInIndia = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format();

/** The deadline coming up next, and how long is left in Indian time. */
export function getNextDeadline() {
  const today = todayInIndia();
  // YYYY-MM-DD strings sort by date.
  const item = IMPORTANT_DATES.find((d) => d.deadline && d.deadline >= today);
  if (!item?.deadline) return null;
  const days = Math.round(
    (Date.parse(item.deadline) - Date.parse(today)) / 86_400_000,
  );
  const left =
    days === 0
      ? 'Last day today'
      : `${days} ${days === 1 ? 'day' : 'days'} left`;
  return { item, left };
}

export function DatesList() {
  const next = getNextDeadline();

  return (
    <ol className="grid sm:grid-cols-2 sm:gap-3 lg:grid-cols-5">
      {IMPORTANT_DATES.map((item) => {
        const isNext = item === next?.item;
        return (
          <li
            key={item.label}
            className={`phone-flat phone-row phone-date liquid-glass rounded-3xl p-4 sm:p-5 sm:last:col-span-2 lg:last:col-span-1 ${
              isNext ? 'liquid-glass-selected' : ''
            }`}
          >
            <p className="text-[1rem] font-medium tabular-nums text-ink">
              {item.date}
            </p>
            <p className="text-[1rem] leading-snug text-ink-secondary sm:mt-1 sm:text-[0.9375rem]">
              {item.label}
            </p>
            {isNext && (
              <p className="col-start-2 mt-2 w-fit rounded-full bg-azure/15 px-2.5 py-1 text-[0.8125rem] font-medium text-[#00508f]">
                {next?.left}
              </p>
            )}
          </li>
        );
      })}
    </ol>
  );
}

export function ImportantDates() {
  return (
    <div className="ambient-field-light border-y border-white/60 py-5 sm:py-6">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <DatesList />
      </div>
    </div>
  );
}
