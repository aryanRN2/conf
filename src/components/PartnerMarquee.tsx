import bhuLogo from '../assets/bhu-logo.webp';
import iosBhuLogo from '../assets/logo-ios-bhu.webp';
import isrsLogo from '../assets/logo-isrs.webp';
import iucnLogo from '../assets/logo-iucn.svg';

function LogoItems({ dark }: { dark: boolean }) {
  const titleCls = dark ? 'text-white' : 'text-ink';
  const subCls = dark ? 'text-white/68' : 'text-ink-secondary';
  const crestWrap = dark
    ? 'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/92 p-1 shadow-[0_1px_6px_rgba(0,0,0,0.22)] sm:h-10 sm:w-10'
    : 'flex shrink-0 items-center';

  return (
    <>
      {/* IUCN CEM */}
      <div className="flex shrink-0 items-center gap-2 pr-10 sm:gap-2.5 sm:pr-14 lg:pr-18">
        <div className={crestWrap}>
          <img
            src={iucnLogo}
            alt="IUCN"
            width={150}
            height={143}
            className={
              dark
                ? 'h-full w-full object-contain'
                : 'h-7 w-auto object-contain sm:h-9'
            }
          />
        </div>
        <span
          className={`font-sans text-[0.9375rem] font-semibold tracking-[0.04em] sm:text-[1rem] ${
            dark ? 'text-[#f0b471]' : 'text-[#A8621E]'
          }`}
        >
          CEM
        </span>
      </div>

      {/* Banaras Hindu University */}
      <div className="flex shrink-0 items-center gap-2 pr-10 sm:gap-2.5 sm:pr-14 lg:pr-18">
        <div className={crestWrap}>
          <img
            src={bhuLogo}
            alt="Banaras Hindu University"
            width={126}
            height={192}
            className={
              dark
                ? 'h-full w-full object-contain'
                : 'h-8 w-auto object-contain sm:h-10'
            }
          />
        </div>
        <div className="leading-tight">
          <span
            className={`block whitespace-nowrap text-[0.8125rem] font-semibold tracking-[-0.01em] sm:text-[0.875rem] ${titleCls}`}
          >
            Banaras Hindu University
          </span>
          <span className={`block whitespace-nowrap text-[0.75rem] ${subCls}`}>
            Varanasi · Est. 1916
          </span>
        </div>
      </div>

      {/* Institute of Science, BHU */}
      <div className="flex shrink-0 items-center gap-2 pr-10 sm:gap-2.5 sm:pr-14 lg:pr-18">
        <div className={crestWrap}>
          <img
            src={iosBhuLogo}
            alt="Institute of Science, BHU"
            width={70}
            height={91}
            className={
              dark
                ? 'h-full w-full object-contain'
                : 'h-8 w-auto object-contain sm:h-10'
            }
          />
        </div>
        <div className="leading-tight">
          <span
            className={`block whitespace-nowrap text-[0.8125rem] font-semibold tracking-[-0.01em] sm:text-[0.875rem] ${titleCls}`}
          >
            Institute of Science
          </span>
          <span className={`block whitespace-nowrap text-[0.75rem] ${subCls}`}>
            Department of Geography
          </span>
        </div>
      </div>

      {/* Indian Society of Remote Sensing */}
      <div className="flex shrink-0 items-center gap-2 pr-10 sm:gap-2.5 sm:pr-14 lg:pr-18">
        <div className={crestWrap}>
          <img
            src={isrsLogo}
            alt="Indian Society of Remote Sensing"
            width={156}
            height={179}
            className={
              dark
                ? 'h-full w-full object-contain'
                : 'h-8 w-auto object-contain sm:h-10'
            }
          />
        </div>
        <div className="leading-tight">
          <span
            className={`block whitespace-nowrap text-[0.8125rem] font-semibold tracking-[-0.01em] sm:text-[0.875rem] ${titleCls}`}
          >
            ISRS
          </span>
          <span className={`block whitespace-nowrap text-[0.75rem] ${subCls}`}>
            Remote Sensing · Est. 1969
          </span>
        </div>
      </div>

      {/* Viksit Bharat @2047 */}
      <div className="flex shrink-0 items-center gap-2 pr-10 sm:gap-2.5 sm:pr-14 lg:pr-18">
        <div
          aria-hidden="true"
          className="flex h-7 w-1.5 flex-col overflow-hidden sm:h-8"
        >
          <span className="h-1/3 w-full bg-[#E07A22]" />
          <span className="h-1/3 w-full bg-white" />
          <span className="h-1/3 w-full bg-[#1C7C46]" />
        </div>
        <div className="leading-tight">
          <span
            className={`block whitespace-nowrap font-serif text-[1rem] font-medium tracking-[-0.01em] sm:text-[1.0625rem] ${titleCls}`}
          >
            Viksit Bharat{' '}
            <span className={dark ? 'text-[#f2a357]' : 'text-[#C86B1D]'}>
              @2047
            </span>
          </span>
          <span className={`block whitespace-nowrap text-[0.75rem] ${subCls}`}>
            Sustainable Global Futures
          </span>
        </div>
      </div>
    </>
  );
}

export function PartnerMarquee({ dark = false }: { dark?: boolean }) {
  return (
    <div
      aria-label="Organizers and supporting institutions"
      className="relative z-10 w-full pt-8 pb-7 sm:pt-10 sm:pb-8"
    >
      {/* Borderless feathered backdrop blur — dissolves seamlessly upward with zero line or box */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 backdrop-blur-lg"
        style={{
          background: dark
            ? 'linear-gradient(180deg, rgba(5,9,15,0) 0%, rgba(5,9,15,0.52) 48%, rgba(5,9,15,0.82) 100%)'
            : 'linear-gradient(180deg, rgba(225,225,225,0) 0%, rgba(225,225,225,0.52) 48%, rgba(225,225,225,0.82) 100%)',
          WebkitMaskImage:
            'linear-gradient(180deg, transparent 0%, black 55%, black 100%)',
          maskImage:
            'linear-gradient(180deg, transparent 0%, black 55%, black 100%)',
        }}
      />

      <div
        className="marquee-wrap relative mx-auto max-w-[1440px] overflow-hidden"
        style={{
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
          maskImage:
            'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
        }}
      >
        <div className="marquee-track items-center">
          <div className="flex items-center">
            <LogoItems dark={dark} />
          </div>
          <div
            className="marquee-duplicate flex items-center"
            aria-hidden="true"
          >
            <LogoItems dark={dark} />
          </div>
        </div>
      </div>
    </div>
  );
}
