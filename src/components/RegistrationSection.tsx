import { ArrowRight } from 'lucide-react';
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
      className="border-b border-rule bg-stone-soft py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 className="text-[clamp(1.9rem,3vw,2.6rem)] leading-[1.1] font-light tracking-[-0.03em] text-ink">
            Registration &amp; Fees
          </h2>
          <p className="text-[0.9375rem] font-medium tabular-nums text-gold">
            Payment deadline: 10 January 2027
          </p>
        </div>

        {/* Fees & Accommodation Tables */}
        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h3 className="text-[1.45rem] font-light text-ink">
              Registration Fee
            </h3>
            <div className="mt-4 overflow-x-auto border-t border-ink">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-rule">
                    <th className="py-3 pr-4 text-[0.875rem] font-medium text-ink-muted">
                      Category
                    </th>
                    <th className="py-3 text-right text-[0.875rem] font-medium text-ink-muted">
                      Fee (INR)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule">
                  {REGISTRATION_FEES.map((item) => (
                    <tr key={item.category}>
                      <td className="py-4 pr-4">
                        <span className="block text-[1rem] font-medium text-ink">
                          {item.category}
                        </span>
                        {item.qualifier && (
                          <span className="mt-0.5 block text-[0.875rem] text-ink-muted">
                            {item.qualifier}
                          </span>
                        )}
                      </td>
                      <td className="py-4 text-right font-serif text-[1.45rem] font-light tabular-nums text-ink">
                        {item.amount}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 max-w-[62ch] text-[0.9375rem] leading-[1.6] text-ink-muted">
              {REGISTRATION_INCLUSIONS}
            </p>
          </div>

          <div className="lg:col-span-5">
            <h3 className="text-[1.45rem] font-light text-ink">
              Accommodation<span className="text-gold">*</span>
            </h3>
            <div className="mt-4 overflow-x-auto border-t border-ink">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-rule">
                    <th className="py-3 pr-4 text-[0.875rem] font-medium text-ink-muted">
                      Category
                    </th>
                    <th className="py-3 text-right text-[0.875rem] font-medium text-ink-muted">
                      Per Day
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule">
                  {ACCOMMODATION_FEES.map((item) => (
                    <tr key={item.category}>
                      <td className="py-4 pr-4">
                        <span className="block text-[1rem] font-medium text-ink">
                          {item.category}
                        </span>
                        {item.qualifier && (
                          <span className="mt-0.5 block text-[0.875rem] text-ink-muted">
                            {item.qualifier}
                          </span>
                        )}
                      </td>
                      <td className="py-4 text-right font-serif text-[1.45rem] font-light tabular-nums text-ink">
                        {item.amount}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-[0.9375rem] leading-[1.6] text-ink-muted">
              *Based on early bird registration and availability.
            </p>
          </div>
        </div>

        {/* Bank Details */}
        <div className="mt-14 border-t border-rule pt-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="w-full max-w-3xl">
              <h3 className="text-[1.45rem] font-light text-ink">
                Bank Details for Payment
              </h3>

              <dl className="mt-4 divide-y divide-rule border-y border-rule bg-surface px-6">
                {BANK_DETAILS.map((field) => (
                  <div
                    key={field.label}
                    className="flex flex-wrap items-center justify-between gap-3 py-4"
                  >
                    <dt className="text-[0.9375rem] text-ink-muted">
                      {field.label}
                    </dt>
                    <dd className="flex items-center gap-3">
                      <span
                        className={`text-[1rem] font-medium text-ink ${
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
                <div className="mt-6 flex items-center gap-5">
                  <img
                    src={CONFERENCE_META.paymentQrPath}
                    alt="Official GeoIntelligence 2027 UPI payment QR code"
                    className="h-32 w-32 border border-rule bg-white object-contain p-2"
                  />
                  <p className="max-w-[40ch] text-[0.9375rem] text-ink-secondary">
                    Scan to pay via UPI. Confirm beneficiary name{' '}
                    <span className="font-medium text-ink">
                      Geointelligence 2027
                    </span>
                    .
                  </p>
                </div>
              ) : (
                <p className="mt-4 text-[0.9375rem] text-ink-muted">
                  The UPI payment QR code is also printed on page 2 of the
                  official conference brochure.
                </p>
              )}
            </div>

            <a
              href={CONFERENCE_META.registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-14 shrink-0 items-center justify-between gap-6 bg-azure px-6 text-[0.9375rem] font-medium text-ink transition-colors hover:bg-azure-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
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
