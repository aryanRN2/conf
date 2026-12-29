import { ArrowRight, Download } from 'lucide-react';
import {
  ACCOMMODATION_FEES,
  BANK_DETAILS,
  CONFERENCE_META,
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

        {/* Fees & Accommodation Glass Cards */}
        <div className="mt-8 grid gap-5 sm:mt-12 sm:gap-6 lg:grid-cols-12">
          <div className="liquid-glass rounded-3xl p-5 sm:p-8 lg:col-span-7">
            <h3 className="text-[1.35rem] font-light text-ink sm:text-[1.45rem]">
              Registration Fee
            </h3>
            <div className="mt-4 overflow-x-auto border-t border-rule-strong">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-rule">
                    <th className="py-3 pr-4 text-[0.8125rem] font-medium text-ink-muted sm:text-[0.875rem]">
                      Category
                    </th>
                    <th className="py-3 text-right whitespace-nowrap text-[0.8125rem] font-medium text-ink-muted sm:text-[0.875rem]">
                      Fee (INR)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule">
                  {REGISTRATION_FEES.map((item) => (
                    <tr key={item.category}>
                      <td className="py-3.5 pr-4 sm:py-4">
                        <span className="block text-[0.95rem] font-medium text-ink sm:text-[1rem]">
                          {item.category}
                        </span>
                        {item.qualifier && (
                          <span className="mt-0.5 block text-[0.8125rem] text-ink-muted sm:text-[0.875rem]">
                            {item.qualifier}
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 text-right whitespace-nowrap font-serif text-[1.35rem] font-light tabular-nums text-ink sm:py-4 sm:text-[1.45rem]">
                        {item.amount}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 max-w-[62ch] text-[0.875rem] leading-[1.6] text-ink-muted sm:text-[0.9375rem]">
              {REGISTRATION_INCLUSIONS}
            </p>
          </div>

          <div className="liquid-glass rounded-3xl p-5 sm:p-8 lg:col-span-5">
            <h3 className="text-[1.35rem] font-light text-ink sm:text-[1.45rem]">
              Accommodation<span className="text-gold">*</span>
            </h3>
            <div className="mt-4 overflow-x-auto border-t border-rule-strong">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-rule">
                    <th className="py-3 pr-4 text-[0.8125rem] font-medium text-ink-muted sm:text-[0.875rem]">
                      Category
                    </th>
                    <th className="py-3 text-right whitespace-nowrap text-[0.8125rem] font-medium text-ink-muted sm:text-[0.875rem]">
                      Per Day
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule">
                  {ACCOMMODATION_FEES.map((item) => (
                    <tr key={item.category}>
                      <td className="py-3.5 pr-4 sm:py-4">
                        <span className="block text-[0.95rem] font-medium text-ink sm:text-[1rem]">
                          {item.category}
                        </span>
                        {item.qualifier && (
                          <span className="mt-0.5 block text-[0.8125rem] text-ink-muted sm:text-[0.875rem]">
                            {item.qualifier}
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 text-right whitespace-nowrap font-serif text-[1.35rem] font-light tabular-nums text-ink sm:py-4 sm:text-[1.45rem]">
                        {item.amount}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-[0.875rem] leading-[1.6] text-ink-muted sm:text-[0.9375rem]">
              *Based on early bird registration and availability.
            </p>
          </div>
        </div>

        {/* Bank Details */}
        <div className="mt-10 border-t border-rule pt-10 sm:mt-14 sm:pt-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="w-full max-w-3xl">
              <h3 className="text-[1.35rem] font-light text-ink sm:text-[1.45rem]">
                Bank Details for Payment
              </h3>

              <dl className="liquid-glass mt-4 divide-y divide-rule rounded-3xl px-5 sm:px-6">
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

              {CONFERENCE_META.paymentQrPath ? (
                <div className="liquid-glass mt-4 flex flex-col gap-4 rounded-3xl p-5 sm:flex-row sm:items-center sm:gap-5 sm:p-6">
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
            </div>

            <a
              href={CONFERENCE_META.registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-glass-azure group inline-flex h-[54px] w-full shrink-0 items-center justify-between gap-6 rounded-full px-6 text-[0.9375rem] font-medium text-ink transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:h-14 sm:w-auto"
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
    </section>
  );
}
