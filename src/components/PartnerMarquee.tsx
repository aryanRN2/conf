import bhuLogo from '../assets/bhu-logo.webp';
import iosBhuLogo from '../assets/logo-ios-bhu.webp';
import isrsLogo from '../assets/logo-isrs.webp';
import iucnLogo from '../assets/logo-iucn.svg';

function LogoItems() {
  return (
    <>
      {/* IUCN CEM */}
      <div className="flex shrink-0 items-center gap-2 pr-10 sm:gap-2.5 sm:pr-14 lg:pr-18">
        <img
          src={iucnLogo}
          alt="IUCN"
          width={150}
          height={143}
          className="h-7 w-auto object-contain sm:h-9"
        />
        <span className="font-sans text-[0.9375rem] font-semibold tracking-[0.04em] text-[#A8621E] sm:text-[1rem]">
          CEM
        </span>
      </div>

      {/* Banaras Hindu University */}
      <div className="flex shrink-0 items-center gap-2 pr-10 sm:gap-2.5 sm:pr-14 lg:pr-18">
        <img
          src={bhuLogo}
          alt="Banaras Hindu University"
          width={126}
          height={192}
          className="h-8 w-auto object-contain sm:h-10"
        />
        <div className="leading-tight">
          <span className="block whitespace-nowrap text-[0.8125rem] font-semibold tracking-[-0.01em] text-ink sm:text-[0.875rem]">
            Banaras Hindu University
          </span>
          <span className="block whitespace-nowrap text-[0.75rem] text-ink-secondary">
            Varanasi · Est. 1916
          </span>
        </div>
      </div>

      {/* Institute of Science, BHU */}
      <div className="flex shrink-0 items-center gap-2 pr-10 sm:gap-2.5 sm:pr-14 lg:pr-18">
        <img
          src={iosBhuLogo}
          alt="Institute of Science, BHU"
          width={70}
          height={91}
          className="h-8 w-auto object-contain sm:h-10"
        />
        <div className="leading-tight">
          <span className="block whitespace-nowrap text-[0.8125rem] font-semibold tracking-[-0.01em] text-ink sm:text-[0.875rem]">
            Institute of Science
          </span>
          <span className="block whitespace-nowrap text-[0.75rem] text-ink-secondary">
            Department of Geography
          </span>
        </div>
      </div>

      {/* Indian Society of Remote Sensing */}
      <div className="flex shrink-0 items-center gap-2 pr-10 sm:gap-2.5 sm:pr-14 lg:pr-18">
        <img
          src={isrsLogo}
          alt="Indian Society of Remote Sensing"
          width={156}
          height={179}
          className="h-8 w-auto object-contain sm:h-10"
        />
        <div className="leading-tight">
          <span className="block whitespace-nowrap text-[0.8125rem] font-semibold tracking-[-0.01em] text-ink sm:text-[0.875rem]">
            ISRS
          </span>
          <span className="block whitespace-nowrap text-[0.75rem] text-ink-secondary">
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
          <span className="block whitespace-nowrap font-serif text-[1rem] font-medium tracking-[-0.01em] text-ink sm:text-[1.0625rem]">
            Viksit Bharat <span className="text-[#C86B1D]">@2047</span>
          </span>
          <span className="block whitespace-nowrap text-[0.75rem] text-ink-secondary">
            Sustainable Global Futures
          </span>
        </div>
      </div>
    </>
  );
}

export function PartnerMarquee() {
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
          background:
            'linear-gradient(180deg, rgba(225,225,225,0) 0%, rgba(225,225,225,0.52) 48%, rgba(225,225,225,0.82) 100%)',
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
            <LogoItems />
          </div>
          <div
            className="marquee-duplicate flex items-center"
            aria-hidden="true"
          >
            <LogoItems />
          </div>
        </div>
      </div>
    </div>
  );
}
