import { ArrowRight, Check, Download } from 'lucide-react';
import {
  BANK_DETAILS,
  CONFERENCE_META,
  LATE_FEE,
  REGISTRATION_FEES,
  REGISTRATION_INCLUSIONS,
} from '../data/conference';
import { CopyButton } from './CopyButton';

export function RegistrationSection() {
  return (
    <section
      id="registration"
      className="border-b border-rule bg-[#f2f3f5] pb-12 sm:pb-16 lg:pt-28! lg:pb-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col gap-2 border-b border-ink/10 pb-6 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
          <div>
            <h2 className="text-[clamp(1.85rem,3.6vw,2.6rem)] leading-[1.06] font-light tracking-[-0.03em] text-ink">
              Registration &amp; Fees
            </h2>
            <p className="mt-2 text-[0.9375rem] text-ink-secondary">
              {LATE_FEE} extra applies for late or spot registration.
            </p>
          </div>
          <p className="text-[0.875rem] font-medium tabular-nums text-gold">
            Payment deadline · 10 January 2027
          </p>
        </div>

        {/* Unified white fee schedule sheet */}
        <div className="mt-7 overflow-hidden rounded-2xl border border-ink/[0.07] bg-white shadow-[0_1px_2px_rgba(17,19,20,0.03),0_10px_28px_rgba(17,19,20,0.035)]">
          <div className="grid divide-y divide-ink/[0.08] md:grid-cols-3 md:divide-x md:divide-y-0">
            {REGISTRATION_FEES.map((item) => (
              <article
                key={item.category}
                className="flex flex-col justify-between px-5 py-5 sm:px-7 sm:py-6"
              >
                <div>
                  <h3 className="font-sans text-[0.9375rem] font-medium text-ink">
                    {item.category}
                  </h3>
                  <p className="mt-2 font-serif text-[2.2rem] leading-none font-light tracking-[-0.03em] tabular-nums text-ink sm:text-[2.45rem]">
                    {item.amount}
                  </p>
                </div>
                <p className="mt-4 text-[0.875rem] leading-[1.45] text-ink-muted">
                  {item.accommodation ? (
                    <>
                      Accommodation*:{' '}
                      <span className="font-medium tabular-nums text-ink">
                        {item.accommodation}
                      </span>{' '}
                      / day (sharing)
                    </>
                  ) : (
                    'Contact organizers for accommodation'
                  )}
                </p>
              </article>
            ))}
          </div>

          {/* Single quiet footer bar for inclusions + asterisk note */}
          <div className="flex flex-col gap-3 border-t border-ink/[0.08] bg-[#fafbfc] px-5 py-4 sm:px-7 lg:flex-row lg:items-center lg:justify-between">
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.84375rem] text-ink-secondary">
              {REGISTRATION_INCLUSIONS.map((inclusion) => (
                <li key={inclusion} className="inline-flex items-center gap-1.5">
                  <Check
                    className="h-3.5 w-3.5 shrink-0 text-[#0071e3]"
                    strokeWidth={2.2}
                    aria-hidden="true"
                  />
                  <span>{inclusion}</span>
                </li>
              ))}
            </ul>
            <p className="shrink-0 text-[0.78125rem] text-ink-muted">
              *Early bird registration &amp; availability.
            </p>
          </div>
        </div>

        {/* Unified white payment sheet: Bank details + UPI QR */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-ink/[0.07] bg-white shadow-[0_1px_2px_rgba(17,19,20,0.03),0_10px_28px_rgba(17,19,20,0.035)]">
          <div className="grid divide-y divide-ink/[0.08] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* Left: SBI Bank transfer details */}
            <div className="p-5 sm:p-7 lg:col-span-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3">
                <h3 className="font-serif text-[1.4rem] leading-tight font-light text-ink">
                  Bank Details for Payment
                </h3>
                <span className="font-mono text-[0.72rem] tracking-[0.06em] uppercase text-ink-muted">
                  NEFT / RTGS / IMPS
                </span>
              </div>

              <dl className="divide-y divide-ink/[0.08] border-t border-ink/[0.08]">
                {BANK_DETAILS.map((field) => (
                  <div
                    key={field.label}
                    className="flex flex-col gap-1.5 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3"
                  >
                    <dt className="text-[0.84375rem] text-ink-muted">
                      {field.label}
                    </dt>
                    <dd className="flex items-center justify-between gap-3 sm:justify-end">
                      <span
                        className={`break-all text-[0.95rem] font-medium text-ink sm:break-normal ${
                          field.mono ? 'font-mono tabular-nums' : ''
                        }`}
                      >
                        {field.value}
                      </span>
                      {field.copyable && (
                        <CopyButton value={field.value} label={field.label} />
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Right: UPI QR + Complete Registration CTA */}
            <div className="flex flex-col justify-between gap-6 bg-[#fafbfc] p-5 sm:p-7 lg:col-span-5">
              {CONFERENCE_META.paymentQrPath ? (
                <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-start">
                  <img
                    src={CONFERENCE_META.paymentQrPath}
                    alt="Official GeoIntelligence 2027 UPI payment QR code"
                    className="h-40 w-40 shrink-0 rounded-xl border border-ink/10 bg-white object-contain p-1.5 sm:h-36 sm:w-36"
                  />
                  <div className="text-center sm:text-left">
                    <p className="text-[0.875rem] font-medium text-ink">
                      Pay via UPI
                    </p>
                    <p className="mt-1.5 text-[0.875rem] leading-[1.58] text-ink-secondary">
                      Scan with any UPI app and verify the beneficiary name is{' '}
                      <span className="font-medium text-ink">
                        Geointelligence 2027
                      </span>
                      .
                    </p>

                    <div className="sm:hidden">
                      <a
                        href={CONFERENCE_META.paymentQrPath}
                        download="GeoIntelligence-2027-UPI-QR.png"
                        className="mt-3.5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-ink/15 bg-white px-4 text-[0.875rem] font-medium text-ink"
                      >
                        <Download
                          className="h-4 w-4"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        Save QR code
                      </a>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-[0.9rem] leading-[1.6] text-ink-secondary">
                  The UPI payment QR code is also printed on page 2 of the
                  official conference brochure.
                </p>
              )}

              <a
                href={CONFERENCE_META.registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-glass-azure group flex h-11 w-full items-center justify-between gap-4 rounded-full px-6 text-[0.9375rem] font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <span>Complete Registration</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
