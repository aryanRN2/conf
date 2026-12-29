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
      className="ambient-field-cool border-b border-white/60 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
          <h2 className="text-[clamp(1.75rem,4.5vw,2.6rem)] leading-[1.1] font-light tracking-[-0.03em] text-ink">
            Registration &amp; Fees
          </h2>
          <p className="text-[0.9rem] font-medium tabular-nums text-gold sm:text-[0.9375rem]">
            Payment deadline: 10 January 2027
          </p>
        </div>

        {/* One card per kind of participant */}
        <div className="mt-8 grid gap-3.5 sm:mt-12 sm:gap-4 md:grid-cols-3">
          {REGISTRATION_FEES.map((item) => (
            <article
              key={item.category}
              className="phone-flat phone-divided phone-fee liquid-glass flex flex-col rounded-3xl p-5 sm:p-7 md:p-5 lg:p-7"
            >
              <h3 className="font-sans text-[1rem] leading-[1.4] font-medium text-ink">
                {item.category}
              </h3>
              <p className="font-serif sm:mt-3 text-[1.9rem] leading-none sm:text-[2.6rem] font-light tracking-[-0.03em] tabular-nums text-ink">
                {item.amount}
              </p>
              <p className="mt-2 text-[0.875rem] text-ink-secondary">
                {LATE_FEE} for late or spot registration
              </p>
              <p className="mt-1 border-rule text-[0.9375rem] sm:mt-5 sm:border-t sm:pt-4 leading-[1.5] text-ink-secondary">
                {item.accommodation ? (
                  <>
                    Accommodation*{' '}
                    <span className="font-medium text-ink">
                      {item.accommodation}
                    </span>{' '}
                    per day, sharing
                  </>
                ) : (
                  'For accommodation, please contact the organisers'
                )}
              </p>
            </article>
          ))}
        </div>

        <div className="phone-flat phone-divided liquid-glass mt-6 rounded-3xl p-5 sm:mt-4 sm:p-7">
          <h3 className="font-sans text-[1rem] font-medium text-ink">
            Included with every registration
          </h3>
          <ul className="mt-3 flex flex-col gap-x-7 gap-y-2.5 text-[1rem] text-ink-secondary sm:flex-row sm:text-[0.9375rem] sm:flex-wrap">
            {REGISTRATION_INCLUSIONS.map((inclusion) => (
              <li key={inclusion} className="flex items-center gap-2">
                <Check
                  className="h-4 w-4 shrink-0 text-azure"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                {inclusion}
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-4 text-[0.875rem] leading-[1.6] text-ink-secondary">
          *Based on early bird registration and availability.
        </p>

        {/* Payment */}
        <div className="mt-10 sm:mt-14">
          <h3 className="text-[1.35rem] font-light text-ink sm:text-[1.45rem]">
            Bank Details for Payment
          </h3>
          <div className="mt-4 grid items-start gap-3.5 sm:gap-4 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <dl className="phone-flat liquid-glass divide-y divide-rule rounded-3xl px-5 sm:px-6">
                {BANK_DETAILS.map((field) => (
                  <div
                    key={field.label}
                    className="flex flex-col gap-2 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:py-4"
                  >
                    <dt className="text-[0.84375rem] text-ink-muted sm:text-[0.9375rem]">
                      {field.label}
                    </dt>
                    <dd className="flex items-center justify-between gap-3 sm:justify-end">
                      <span
                        className={`break-all text-[0.96875rem] font-medium text-ink sm:break-normal sm:text-[1rem] ${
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
            <div className="lg:col-span-5">
              {CONFERENCE_META.paymentQrPath ? (
                <div className="phone-flat liquid-glass mt-4 flex flex-col gap-4 rounded-3xl p-5 sm:mt-0 sm:flex-row sm:items-center sm:gap-6 sm:p-7 lg:flex-col lg:items-start">
                  <img
                    src={CONFERENCE_META.paymentQrPath}
                    alt="Official GeoIntelligence 2027 UPI payment QR code"
                    className="h-48 w-48 shrink-0 self-center rounded-2xl bg-white object-contain p-1 sm:h-44 sm:w-44"
                  />
                  <div>
                    <p className="max-w-[40ch] text-[0.9375rem] leading-[1.6] text-ink-secondary">
                      Scan with any UPI app to pay. Before you confirm, check
                      that the name shown is{' '}
                      <span className="font-medium text-ink">
                        Geointelligence 2027
                      </span>
                      .
                    </p>
                    {/* A phone cannot scan its own screen, so let it keep the code. */}
                    <div className="sm:hidden">
                      <p className="mt-3 text-[0.9375rem] leading-[1.6] text-ink-secondary">
                        Paying on this phone? Save the code, then choose it from
                        your photos in the UPI app’s scanner.
                      </p>
                      <a
                        href={CONFERENCE_META.paymentQrPath}
                        download="GeoIntelligence-2027-UPI-QR.png"
                        className="liquid-glass-pill mt-3 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full text-[0.9375rem] font-medium text-ink"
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
                <p className="mt-4 text-[0.875rem] text-ink-muted sm:text-[0.9375rem]">
                  The UPI payment QR code is also printed on page 2 of the
                  official conference brochure.
                </p>
              )}

              <a
                href={CONFERENCE_META.registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-glass-azure group mt-4 flex h-14 w-full items-center justify-between gap-6 rounded-full px-6 text-[0.9375rem] font-medium text-ink transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink "
              >
                <span>Complete Registration</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  strokeWidth={1.75}
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
