import { ArrowDown, ArrowRight, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import instrument from '../assets/hero-instrument.webp';
import gate from '../assets/scene-bhu.webp';
import sensors from '../assets/scene-sensors.webp';
import terrain from '../assets/scene-terrain.webp';
import { ABOUT_CONTENT, CONFERENCE_META } from '../data/conference';
import { usePager } from '../usePager';
import { Countdown } from './Countdown';
import { DatesList, getNextDeadline } from './ImportantDates';
import { PartnerMarquee } from './PartnerMarquee';

interface Scene {
  name: string;
  image?: string;
  alt?: string;
  /** How the picture sits in the frame. See .story-image in index.css. */
  frame?: 'photo' | 'close-up' | 'drawing';
  kicker?: string;
  title?: string;
  lead?: string;
  text?: readonly string[];
  stats?: readonly { value: string; label: string }[];
}

const [departmentIntro, ...departmentMore] = ABOUT_CONTENT.department;

const SCENES: readonly Scene[] = [
  {
    name: 'Welcome',
    image: instrument,
    alt: 'Dual-aperture remote sensing instrument',
    frame: 'photo',
  },
  {
    name: 'About the Conference',
    image: sensors,
    alt: 'Stack of multispectral sensor payloads',
    frame: 'photo',
    kicker: CONFERENCE_META.kicker,
    title: CONFERENCE_META.fullTitle,
    lead: CONFERENCE_META.tagline,
    text: [ABOUT_CONTENT.conference],
  },
  {
    name: 'Banaras Hindu University',
    image: gate,
    alt: 'Line drawing of the Banaras Hindu University gate and Pandit Madan Mohan Malaviya',
    frame: 'drawing',
    title: 'Banaras Hindu University',
    text: [ABOUT_CONTENT.university],
    stats: ABOUT_CONTENT.universityStats,
  },
  {
    name: 'Department of Geography',
    image: terrain,
    alt: 'Terrain drawn as survey profiles, coloured by height',
    frame: 'photo',
    title: 'Department of Geography',
    text: [departmentIntro],
    stats: ABOUT_CONTENT.departmentStats,
  },
  {
    name: 'Research and teaching',
    image: instrument,
    alt: 'Close view of the instrument lenses',
    frame: 'close-up',
    kicker: 'Department of Geography',
    title: 'Research and teaching',
    text: departmentMore,
  },
  { name: 'Important dates' },
];

/** Scrolling on from the last screen opens the next page. */
const openThemes = () => {
  window.location.hash = '#themes';
};

const startScreen = () => (window.location.hash === '#about' ? 1 : 0);

/** The home page: separate screens, one per scroll, swipe or key press. */
export function Story({ onScreen }: { onScreen: (index: number) => void }) {
  const {
    index: active,
    paged,
    goTo,
    frameRef,
  } = usePager(SCENES.length, startScreen, openThemes);

  useEffect(() => onScreen(active), [active, onScreen]);

  // Home and About links point inside this page, so they turn to a screen.
  // Listening for clicks also covers pressing the same link twice.
  useEffect(() => {
    if (!paged) return;
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest('a');
      if (link?.hash === '#top') goTo(0);
      if (link?.hash === '#about') goTo(1);
    };
    const onHash = () => {
      if (['', '#top', '#about'].includes(window.location.hash)) {
        goTo(startScreen());
      }
    };
    document.addEventListener('click', onClick);
    window.addEventListener('hashchange', onHash);
    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('hashchange', onHash);
    };
  }, [paged, goTo]);

  return (
    <section id="top" className="story bg-studio" data-paged={paged}>
      <div ref={frameRef} className="story-frame">
        {SCENES.map((scene, i) => (
          <div
            key={scene.name}
            // Only when stacked: with paging, the browser would scroll to it.
            id={i === 1 && !paged ? 'about' : undefined}
            className="story-scene"
            data-active={i === active}
            data-beside={Math.abs(i - active) === 1}
            data-place={i < active ? 'before' : i > active ? 'after' : 'here'}
          >
            {scene.image && (
              <div className="story-image" data-frame={scene.frame}>
                <img
                  src={scene.image}
                  alt={scene.alt}
                  decoding="async"
                  fetchPriority={i === 0 ? 'high' : 'auto'}
                />
              </div>
            )}
            {i === 0 && <Welcome onNext={() => goTo(1)} />}
            {scene.text && <SceneText scene={scene} />}
            {i === SCENES.length - 1 && <Dates />}
          </div>
        ))}

        <div role="group" aria-label="Screens" className="story-dots no-print">
          {SCENES.map((scene, i) => (
            <button
              key={scene.name}
              type="button"
              onClick={() => goTo(i)}
              aria-label={scene.name}
              aria-current={i === active ? 'step' : undefined}
              className="group/dot flex h-11 w-9 cursor-pointer items-center justify-center focus-visible:outline-2 focus-visible:outline-azure lg:w-11"
            >
              <span
                className={`block rounded-full transition-all duration-300 max-lg:h-[3px] lg:w-[3px] ${
                  i === active
                    ? 'bg-ink max-lg:w-7 lg:h-8'
                    : 'bg-ink/30 group-hover/dot:bg-ink/60 max-lg:w-4 lg:h-4'
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function Welcome({ onNext }: { onNext: () => void }) {
  const deadline = getNextDeadline();

  return (
    <div className="story-welcome">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <p className="text-[1rem] tracking-[-0.02em] text-ink sm:text-[1.125rem]">
          {CONFERENCE_META.shortTitle}
        </p>
        <h1
          className="mt-3 font-serif text-[clamp(1.75rem,9.2vw,3.25rem)] leading-[1.04] tracking-[-0.04em] text-ink lg:text-[clamp(2.5rem,4.35vw,4.1rem)]"
          style={{ fontWeight: 290, fontVariationSettings: '"opsz" 72' }}
        >
          Geospatial Intelligence
          <br />
          for resilient landscapes.
        </h1>
        <p className="mt-4 max-w-[48ch] text-[clamp(0.8125rem,3.85vw,0.9375rem)] leading-[1.6] text-ink sm:text-[1rem]">
          February 1–3, 2027 · Banaras Hindu University, Varanasi
          <br />
          Department of Geography, Institute of Science
        </p>
      </div>

      <div className="mt-auto">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <Countdown />
          <div className="mt-5 flex flex-col gap-x-6 gap-y-3 sm:flex-row sm:items-center">
            <a
              href={CONFERENCE_META.registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-glass-azure group flex h-12 w-full shrink-0 items-center justify-between gap-4 rounded-full px-6 text-[0.9375rem] font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:w-[192px]"
            >
              Register
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </a>
            {deadline && (
              <p className="text-[0.9375rem] leading-[1.45] text-ink">
                {deadline.item.isAbstract ? (
                  <a
                    href={CONFERENCE_META.abstractUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="abstract-link focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azure"
                  >
                    <span className="editorial-link font-medium">
                      Submit your abstract
                    </span>
                    <span className="block">
                      by {deadline.item.date}, {deadline.left.toLowerCase()}
                    </span>
                  </a>
                ) : (
                  <>
                    {deadline.item.label}
                    <span className="block font-medium">
                      {deadline.item.date}, {deadline.left.toLowerCase()}
                    </span>
                  </>
                )}
              </p>
            )}
          </div>
        </div>
        <div className="story-marquee">
          <PartnerMarquee />
        </div>
      </div>

      <button type="button" onClick={onNext} className="story-hint no-print">
        Scroll
        <ArrowDown className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
      </button>
    </div>
  );
}

function Dates() {
  return (
    <div className="story-text story-plain">
      <div className="w-full">
        <h2 className="story-title">Important dates</h2>
        <div className="mt-4 sm:mt-7">
          <DatesList />
        </div>
        <a
          href="#themes"
          className="liquid-glass-azure group mt-6 flex h-12 w-full items-center justify-between gap-3.5 rounded-full px-6 text-[0.9375rem] font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:mt-8 sm:w-fit"
        >
          Explore the five themes
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </a>
      </div>
    </div>
  );
}

function SceneText({ scene }: { scene: Scene }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <div className="story-text">
      <div className="story-copy">
        {scene.kicker && (
          <p className="text-[0.9375rem] text-ink-secondary sm:text-[1rem]">
            {scene.kicker}
          </p>
        )}
        <h2 className="story-title">{scene.title}</h2>
        {scene.lead && (
          <p className="mt-2 text-[0.9375rem] leading-[1.5] font-medium text-ink sm:mt-3 sm:text-[1rem]">
            {scene.lead}
          </p>
        )}
        <div className="story-body">
          {scene.text?.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
        <button
          type="button"
          onClick={() => dialogRef.current?.showModal()}
          className="editorial-link story-more no-print"
        >
          Read more
          <span className="sr-only"> about {scene.title}</span>
        </button>
        {scene.stats && (
          <dl className="story-stats">
            {scene.stats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      {/* Phones: the full text opens over the scene */}
      <dialog
        ref={dialogRef}
        aria-label={scene.title}
        className="story-sheet no-print"
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <div className="flex items-start justify-between gap-4">
          <p className="pt-2 font-serif text-[1.5rem] leading-[1.2] text-ink">
            {scene.title}
          </p>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close"
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-ink/[0.06] text-ink"
          >
            <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
        <div className="mt-4 space-y-4 text-[1.0625rem] leading-[1.65] text-ink-secondary">
          {scene.text?.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </dialog>
    </div>
  );
}
