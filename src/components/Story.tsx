import { ArrowDown, ArrowRight, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import instrument from '../assets/hero-instrument.webp';
import gate from '../assets/scene-bhu.webp';
import sensors from '../assets/scene-sensors.webp';
import terrain from '../assets/scene-terrain.webp';
import { ABOUT_CONTENT, CONFERENCE_META } from '../data/conference';
import { consumeHomeLastScreen } from '../pages';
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
  // Its picture, and the one behind the dates, is set in index.css (Space).
  { name: 'Welcome' },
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

const startScreen = () => {
  if (consumeHomeLastScreen()) return SCENES.length - 1;
  return window.location.hash === '#about' ? 1 : 0;
};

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
    <div className="story-welcome story-welcome-earth">
      {/* Crossfading orbital backgrounds (Earth ↔ Spacecraft ↔ Solar Array) */}
      <div aria-hidden="true" className="story-welcome-bgs">
        <div className="story-bg-layer story-bg-orbit" />
        <div className="story-bg-layer story-bg-satellite" />
        <div className="story-bg-layer story-bg-array" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1100px] flex-col items-center px-4 text-center sm:px-8 lg:px-12">
        <p className="story-welcome-kicker text-[0.875rem] text-white/80 sm:text-[0.9375rem]">
          National Conference · Banaras Hindu University
        </p>

        <h1 className="story-welcome-title mt-2 font-serif text-[clamp(1.85rem,9vw,2.75rem)] leading-[1.05] font-light tracking-[-0.03em] text-white sm:mt-2.5 sm:text-[clamp(2.75rem,5vw,4.25rem)]">
          {CONFERENCE_META.shortTitle}
        </h1>

        <p className="story-welcome-full mt-3 max-w-[36ch] text-[1rem] leading-[1.45] text-balance text-white/92 sm:max-w-none sm:text-[clamp(1rem,1.45vw,1.25rem)]">
          {CONFERENCE_META.fullTitle}
        </p>

        <p className="story-welcome-meta mt-2 text-[0.875rem] leading-[1.5] text-white/72 sm:text-[0.9375rem]">
          {CONFERENCE_META.dates} · Varanasi
          <span aria-hidden="true" className="hidden sm:inline">
            {' · '}
          </span>
          <br className="sm:hidden" />
          {CONFERENCE_META.organizer}
        </p>

        <div className="story-welcome-cd mt-5 sm:mt-6">
          <Countdown dark compact />
        </div>

        <div className="story-welcome-cta mt-5 flex w-full max-w-[300px] justify-center sm:mt-6 sm:w-auto sm:max-w-none">
          <a
            href={CONFERENCE_META.registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-glass-azure group flex h-11 w-full items-center justify-center gap-2.5 rounded-full px-7 text-[0.9rem] font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
          >
            <span>Register &amp; Submit Abstract</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </a>
        </div>

        {deadline && (
          <p
            className="story-welcome-deadline mt-3 text-[0.8125rem] text-white/80 sm:text-[0.875rem]"
            style={{ textShadow: '0 1px 14px rgba(3,4,6,0.9)' }}
          >
            {deadline.item.isAbstract
              ? 'Abstract deadline extended to'
              : `${deadline.item.label}:`}{' '}
            {deadline.item.date}.{' '}
            <span className="font-medium text-[#7cc3ff] max-sm:block">
              {deadline.left}
            </span>
          </p>
        )}
      </div>

      {/* Bottom edge: feathered partner marquee only, leaving Earth completely open */}
      <div className="relative z-10 mt-auto w-full">
        <div className="story-marquee">
          <PartnerMarquee dark />
        </div>
      </div>

      <button type="button" onClick={onNext} className="story-hint no-print">
        Scroll
        <ArrowDown
          className="h-3.5 w-3.5"
          strokeWidth={1.75}
          aria-hidden="true"
        />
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
