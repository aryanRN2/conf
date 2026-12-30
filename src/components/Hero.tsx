import { ArrowDown, ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import heroInstrument from '../assets/hero-instrument.webp';
import heroPayloads from '../assets/hero-payloads.webp';
import { CONFERENCE_META, IMPORTANT_DATES } from '../data/conference';
import { Countdown } from './Countdown';
import { PartnerMarquee } from './PartnerMarquee';

const HERO_SLIDES = [
  {
    src: heroInstrument,
    alt: 'Dual-aperture remote sensing optical instrument',
  },
  {
    src: heroPayloads,
    alt: 'Multi-band geospatial optical payload array',
  },
] as const;

const SLIDE_INTERVAL_MS = 6000;

export function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return;

    let timerId: number | null = null;

    const startTimer = () => {
      if (timerId !== null) window.clearInterval(timerId);
      timerId = window.setInterval(() => {
        setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
      }, SLIDE_INTERVAL_MS);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        if (timerId !== null) {
          window.clearInterval(timerId);
          timerId = null;
        }
      } else {
        startTimer();
      }
    };

    startTimer();
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      if (timerId !== null) window.clearInterval(timerId);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [activeSlide]);

  return (
    <section id="top" className="relative overflow-x-clip bg-studio">
      <div className="relative flex min-h-svh flex-col justify-between overflow-hidden bg-studio pb-[60px] lg:pb-0 pt-[calc(env(safe-area-inset-top)+72px)] sm:pt-20">
        {/* Seamless crossfading studio instrument backgrounds */}
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeSlide;
          return (
            <img
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              width={2000}
              height={1500}
              decoding="async"
              fetchPriority={index === 0 ? 'high' : 'low'}
              aria-hidden={!isActive}
              style={{
                WebkitMaskImage:
                  'linear-gradient(to right, transparent 0%, black 16%)',
                maskImage:
                  'linear-gradient(to right, transparent 0%, black 16%)',
              }}
              className={`pointer-events-none absolute inset-0 hidden h-full w-full object-contain object-right transition-opacity duration-[1400ms] ease-in-out lg:block ${
                isActive ? 'opacity-100' : 'opacity-0'
              }`}
            />
          );
        })}

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pt-7 sm:px-8 sm:pt-12 lg:px-12 lg:pt-8 lg:[@media(min-height:800px)]:pt-20">
          <div className="max-w-[740px]">
            <p className="font-sans text-[1rem] font-normal tracking-[-0.02em] text-ink sm:text-[1.125rem]">
              {CONFERENCE_META.shortTitle}
            </p>

            <h1
              className="mt-3 font-serif text-[clamp(1.75rem,9.2vw,3.25rem)] leading-[1.04] font-light tracking-[-0.04em] text-ink sm:mt-4 lg:text-[clamp(2.5rem,4.35vw,4.1rem)]"
              style={{ fontWeight: 290, fontVariationSettings: '"opsz" 72' }}
            >
              Geospatial Intelligence
              <br />
              for resilient landscapes.
            </h1>

            <p className="mt-4 max-w-[46ch] text-[0.9375rem] leading-[1.6] sm:mt-5 sm:text-[1rem] text-[#1D2022]">
              February 1–3, 2027 · Banaras Hindu University, Varanasi
              <br />
              Department of Geography, Institute of Science
            </p>
          </div>
        </div>

        {/* Phones and tablets: the instrument gets its own space, running off the right edge */}
        <div
          className="relative mt-3 h-[clamp(130px,calc(100svh-630px),260px)] overflow-hidden sm:h-[380px] lg:hidden"
          style={{
            WebkitMaskImage: 'linear-gradient(180deg, black 72%, transparent)',
            maskImage: 'linear-gradient(180deg, black 72%, transparent)',
          }}
        >
          {HERO_SLIDES.map((slide, index) => (
            <img
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              width={2000}
              height={1500}
              decoding="async"
              aria-hidden={index !== activeSlide}
              className={`pointer-events-none absolute -top-[6%] right-0 h-auto w-[128%] max-w-none mix-blend-multiply transition-opacity duration-[1400ms] ease-in-out sm:w-full ${
                index === activeSlide ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
        </div>

        <div className="relative z-10 mt-auto flex flex-col">
          <div className="mx-auto w-full max-w-[1440px] px-4 pt-2 pb-2 sm:px-8 sm:pb-4 lg:px-12 lg:pt-6">
            <Countdown />
            <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 sm:mt-6">
              <div className="flex w-full flex-wrap items-end gap-x-6 gap-y-4 sm:w-auto">
                <a
                  href={CONFERENCE_META.registrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass-azure group flex h-12 w-full items-center rounded-full px-6 text-white transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:w-[192px]"
                >
                  <span className="flex w-full items-center justify-between text-[0.9375rem] font-medium text-white">
                    <span>Register</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      strokeWidth={1.75}
                    />
                  </span>
                </a>

                <a
                  href="#about"
                  className="liquid-glass-pill hidden h-11 items-center gap-2 self-center rounded-full px-5 text-[0.9375rem] text-ink transition-colors xl:inline-flex focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azure"
                >
                  <span>Scroll to discover</span>
                  <ArrowDown className="h-4 w-4" strokeWidth={1.6} />
                </a>
              </div>

              {/* Quiet minimal slide indicators */}
              <div
                role="group"
                aria-label="Hero background switcher"
                className="-mx-1.5 flex items-center"
              >
                {HERO_SLIDES.map((slide, index) => {
                  const isActive = index === activeSlide;
                  return (
                    <button
                      key={slide.src}
                      type="button"
                      onClick={() => setActiveSlide(index)}
                      aria-label={`Show background image ${index + 1}`}
                      aria-pressed={isActive}
                      className="group/dot flex h-11 cursor-pointer items-center px-1.5 focus-visible:outline-2 focus-visible:outline-azure"
                    >
                      <span
                        className={`block h-[3px] rounded-full transition-all duration-300 ${
                          isActive
                            ? 'w-10 bg-ink'
                            : 'w-5 bg-ink/25 group-hover/dot:bg-ink/55'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Apple-style frosted glass moving logo bar gliding across bottom edge of hero */}
          <PartnerMarquee />
        </div>
      </div>

      <ImportantDates />
    </section>
  );
}

const todayInIndia = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format();

function ImportantDates() {
  const today = todayInIndia();
  // YYYY-MM-DD strings sort by date. The next deadline takes the highlight.
  const next = IMPORTANT_DATES.find((d) => d.deadline && d.deadline >= today);
  const daysLeft = next?.deadline
    ? Math.round((Date.parse(next.deadline) - Date.parse(today)) / 86_400_000)
    : 0;

  return (
    <div className="ambient-field-light border-y border-white/60 py-5 sm:py-6">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <ol className="grid sm:grid-cols-2 sm:gap-3 lg:grid-cols-5">
          {IMPORTANT_DATES.map((item) => {
            const isNext = item === next;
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
                    {daysLeft === 0
                      ? 'Last day today'
                      : `${daysLeft} ${daysLeft === 1 ? 'day' : 'days'} left`}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
