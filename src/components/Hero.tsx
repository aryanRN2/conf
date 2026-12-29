import { ArrowDown, ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import heroInstrument from '../assets/hero-instrument.webp';
import heroPayloads from '../assets/hero-payloads.webp';
import { CONFERENCE_META, IMPORTANT_DATES } from '../data/conference';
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
      <div className="relative flex min-h-svh flex-col justify-between overflow-hidden bg-studio pt-20">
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
              className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-[78%_center] transition-opacity duration-[1400ms] ease-in-out sm:object-[74%_center] lg:object-contain lg:object-right ${
                isActive ? 'opacity-100' : 'opacity-0'
              }`}
            />
          );
        })}

        {/* Soft fade on narrow screens so headline stays easy to read */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 lg:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(225,225,225,0.92) 0%, rgba(225,225,225,0.74) 48%, rgba(225,225,225,0.90) 100%)',
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pt-12 sm:px-8 sm:pt-16 lg:px-12 lg:pt-20">
          <div className="max-w-[740px]">
            <p className="font-sans text-[1.125rem] font-normal tracking-[-0.02em] text-ink">
              {CONFERENCE_META.shortTitle}
            </p>

            <h1
              className="mt-4 font-serif text-[clamp(2.5rem,4.35vw,4.1rem)] leading-[1.04] font-light tracking-[-0.04em] text-ink"
              style={{ fontWeight: 290, fontVariationSettings: '"opsz" 72' }}
            >
              Geospatial Intelligence
              <br />
              for resilient landscapes.
            </h1>

            <p className="mt-7 max-w-[46ch] text-[1rem] leading-[1.6] text-[#1D2022]">
              February 1–3, 2027 · Banaras Hindu University, Varanasi
              <br />
              Department of Geography, Institute of Science
            </p>
          </div>
        </div>

        <div className="relative z-10 mt-auto flex flex-col">
          <div className="mx-auto w-full max-w-[1440px] px-5 pt-10 pb-6 sm:px-8 sm:pb-7 lg:px-12">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="flex flex-wrap items-end gap-6">
                <a
                  href={CONFERENCE_META.registrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-[84px] w-[200px] flex-col justify-end bg-azure px-5 pb-4 text-ink transition-colors hover:bg-azure-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:w-[216px]"
                >
                  <span className="flex w-full items-center justify-between text-[0.9375rem] font-medium text-ink">
                    <span>Register</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      strokeWidth={1.75}
                    />
                  </span>
                </a>

                <a
                  href="#about"
                  className="inline-flex items-center gap-2 pb-4 text-[0.9375rem] text-ink transition-opacity hover:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azure"
                >
                  <span>Scroll to discover</span>
                  <ArrowDown className="h-4 w-4" strokeWidth={1.6} />
                </a>
              </div>

              {/* Quiet minimal slide indicators */}
              <div
                role="group"
                aria-label="Hero background switcher"
                className="flex items-center gap-2.5 pb-4"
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
                      className={`h-[3px] cursor-pointer transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azure ${
                        isActive
                          ? 'w-10 bg-ink'
                          : 'w-5 bg-ink/25 hover:bg-ink/55'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          {/* Apple-style frosted glass moving logo bar gliding across bottom edge of hero */}
          <PartnerMarquee />
        </div>
      </div>

      {/* Clean readable Important Dates bar */}
      <div className="border-y border-rule bg-paper">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 divide-y divide-rule sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5 lg:divide-x">
            {IMPORTANT_DATES.map((item) => (
              <div
                key={item.label}
                className="relative py-6 sm:pr-6 lg:px-6 lg:first:pl-0 lg:last:pr-0"
              >
                {item.highlight && (
                  <span
                    aria-hidden="true"
                    className="absolute top-0 right-0 left-0 h-[2px] bg-azure lg:right-6 lg:left-6"
                  />
                )}
                <p
                  className={`text-[1rem] font-medium tabular-nums ${
                    item.highlight ? 'text-azure' : 'text-ink'
                  }`}
                >
                  {item.date}
                </p>
                <p className="mt-1 text-[0.9375rem] leading-snug text-ink-secondary">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
