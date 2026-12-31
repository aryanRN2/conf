import bhuLogo from '../assets/bhu-logo.webp';
import iosBhuLogo from '../assets/logo-ios-bhu.webp';
import isrsLogo from '../assets/logo-isrs.webp';
import iucnCemLogo from '../assets/logo-iucn-cem.webp';
import viksitIndiaLogo from '../assets/logo-viksit-india.webp';

function LogoItems({ dark }: { dark: boolean }) {
  const titleCls = dark ? 'text-white' : 'text-ink';
  const subCls = dark ? 'text-white/70' : 'text-ink-secondary';
  const itemCls =
    'flex shrink-0 items-center gap-2 pr-7 sm:gap-2.5 sm:pr-12 lg:pr-18';
  const badgeSurface = dark
    ? 'rounded-lg bg-white/95 shadow-[0_1px_8px_rgba(0,0,0,0.32)]'
    : 'rounded-lg bg-white shadow-[0_1px_4px_rgba(0,0,0,0.06)]';
  const squareCrest = `flex h-8 w-8 shrink-0 items-center justify-center p-[3px] sm:h-9 sm:w-9 sm:p-1 lg:h-10 lg:w-10 ${badgeSurface}`;
  const mapCrest = `flex h-8 w-auto shrink-0 items-center justify-center px-1 py-[2px] sm:h-9 lg:h-10 ${badgeSurface}`;
  const wideCrest = `flex h-8 w-auto shrink-0 items-center justify-center px-2 py-[3px] sm:h-9 lg:h-10 lg:px-2.5 lg:py-1 ${badgeSurface}`;

  return (
    <>
      {/* IUCN CEM */}
      <div className={itemCls}>
        <div className={wideCrest}>
          <img
            src={iucnCemLogo}
            alt="IUCN Commission on Ecosystem Management (CEM)"
            width={323}
            height={154}
            className="h-full w-auto object-contain"
          />
        </div>
      </div>

      {/* Banaras Hindu University */}
      <div className={itemCls}>
        <div className={squareCrest}>
          <img
            src={bhuLogo}
            alt="Banaras Hindu University"
            width={126}
            height={192}
            className="h-full w-full object-contain"
          />
        </div>
        <div className="leading-tight">
          <span
            className={`block whitespace-nowrap text-[0.75rem] font-semibold tracking-[-0.01em] sm:text-[0.875rem] ${titleCls}`}
          >
            Banaras Hindu University
          </span>
          <span
            className={`block whitespace-nowrap text-[0.6875rem] sm:text-[0.75rem] ${subCls}`}
          >
            Varanasi · Est. 1916
          </span>
        </div>
      </div>

      {/* Institute of Science, BHU */}
      <div className={itemCls}>
        <div className={squareCrest}>
          <img
            src={iosBhuLogo}
            alt="Institute of Science, BHU"
            width={70}
            height={91}
            className="h-full w-full object-contain"
          />
        </div>
        <div className="leading-tight">
          <span
            className={`block whitespace-nowrap text-[0.75rem] font-semibold tracking-[-0.01em] sm:text-[0.875rem] ${titleCls}`}
          >
            Institute of Science
          </span>
          <span
            className={`block whitespace-nowrap text-[0.6875rem] sm:text-[0.75rem] ${subCls}`}
          >
            Department of Geography
          </span>
        </div>
      </div>

      {/* Indian Society of Remote Sensing */}
      <div className={itemCls}>
        <div className={squareCrest}>
          <img
            src={isrsLogo}
            alt="Indian Society of Remote Sensing (ISRS)"
            width={156}
            height={179}
            className="h-full w-full object-contain"
          />
        </div>
        <div className="leading-tight">
          <span
            className={`block whitespace-nowrap text-[0.75rem] font-semibold tracking-[-0.01em] sm:text-[0.875rem] ${titleCls}`}
          >
            ISRS
          </span>
          <span
            className={`block whitespace-nowrap text-[0.6875rem] sm:text-[0.75rem] ${subCls}`}
          >
            Remote Sensing · Est. 1969
          </span>
        </div>
      </div>

      {/* Viksit India / Viksit Bharat @2047 */}
      <div className={itemCls}>
        <div className={mapCrest}>
          <img
            src={viksitIndiaLogo}
            alt="Viksit India 2047"
            width={197}
            height={180}
            className="h-full w-auto object-contain"
          />
        </div>
        <div className="leading-tight">
          <span
            className={`block whitespace-nowrap font-serif text-[0.9rem] font-medium tracking-[-0.01em] sm:text-[1.0625rem] ${titleCls}`}
          >
            Viksit Bharat{' '}
            <span className={dark ? 'text-[#f2a357]' : 'text-[#C86B1D]'}>
              @2047
            </span>
          </span>
          <span
            className={`block whitespace-nowrap text-[0.6875rem] sm:text-[0.75rem] ${subCls}`}
          >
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
      className="relative z-10 w-full pt-3 pb-2.5 sm:pt-5 sm:pb-4 lg:pt-9 lg:pb-7"
    >
      {/* Borderless feathered backdrop blur — dissolves seamlessly upward with zero line or box */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 backdrop-blur-lg"
        style={{
          background: dark
            ? 'linear-gradient(180deg, rgba(3,4,6,0) 0%, rgba(3,4,6,0.58) 48%, rgba(3,4,6,0.9) 100%)'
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
            'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
          maskImage:
            'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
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
