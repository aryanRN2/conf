import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import { CONFERENCE_META, CONTACTS } from '../data/conference';
import { CopyButton } from './CopyButton';

export function VenueSection() {
  const [showEmbed, setShowEmbed] = useState(false);

  return (
    <section id="venue" className="ambient-field-cool py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Venue */}
          <div className="lg:col-span-7">
            <h2 className="text-[clamp(1.75rem,4.5vw,2.6rem)] leading-[1.1] font-light tracking-[-0.03em] text-ink">
              Venue
            </h2>

            <div className="phone-flat liquid-glass mt-5 rounded-3xl p-5 sm:mt-6 sm:p-8">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-1 h-5 w-5 shrink-0 text-azure"
                  strokeWidth={1.75}
                />
                <div>
                  <p className="text-[1rem] font-medium text-ink sm:text-[1.0625rem]">
                    {CONFERENCE_META.organizer}
                  </p>
                  <p className="mt-1 text-[0.95rem] text-ink-secondary sm:text-[1rem]">
                    {CONFERENCE_META.university}, U.P., Bharat
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={CONFERENCE_META.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass-azure inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[0.9375rem] font-medium text-ink transition-all duration-200 sm:min-h-0 sm:w-auto"
                >
                  <span>Open in Google Maps</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </a>
                {!showEmbed && (
                  <button
                    type="button"
                    onClick={() => setShowEmbed(true)}
                    className="no-print liquid-glass-pill min-h-[46px] w-full cursor-pointer rounded-full px-5 py-2.5 text-[0.9375rem] font-medium text-ink transition-all duration-200 hover:text-azure sm:min-h-0 sm:w-auto"
                  >
                    Show Map
                  </button>
                )}
              </div>

              {showEmbed && (
                <div className="mt-6 overflow-hidden rounded-2xl border border-white/70">
                  <iframe
                    title="Map showing Department of Geography, Banaras Hindu University, Varanasi"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=82.9810%2C25.2595%2C83.0040%2C25.2760&layer=mapnik&marker=25.2677%2C82.9913"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="block h-60 w-full border-0 sm:h-72"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Contact */}
          <div className="lg:col-span-5">
            <h2 className="text-[clamp(1.75rem,4.5vw,2.6rem)] leading-[1.1] font-light tracking-[-0.03em] text-ink">
              Contact
            </h2>
            <p className="mt-3 text-[0.95rem] leading-[1.65] text-ink-secondary sm:mt-4 sm:text-[1rem]">
              For queries about abstracts, registration, or accommodation:
            </p>

            <div className="phone-flat liquid-glass mt-3 divide-y divide-rule rounded-3xl px-5 py-1 sm:mt-6 sm:px-7">
              {CONTACTS.map((contact) => (
                <div key={contact.name} className="py-4 sm:py-5">
                  <p className="font-serif text-[1.2rem] font-light text-ink sm:text-[1.25rem]">
                    {contact.name}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                    <a
                      href={contact.phoneHref}
                      className="editorial-link inline-flex min-h-[40px] items-center gap-2 font-mono text-[0.9375rem] tabular-nums text-ink pointer-coarse:min-h-11"
                    >
                      <Phone
                        className="h-4 w-4 text-azure"
                        strokeWidth={1.75}
                      />
                      <span>{contact.phoneDisplay}</span>
                    </a>
                    <CopyButton
                      value={contact.phoneDisplay}
                      label={`${contact.name} phone number`}
                    />
                  </div>
                </div>
              ))}

              <div className="py-4 sm:py-5">
                <p className="text-[0.84375rem] text-ink-muted sm:text-[0.875rem]">
                  Email
                </p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={`mailto:${CONFERENCE_META.email}`}
                    className="editorial-link inline-flex min-h-[40px] min-w-0 items-center gap-2 break-all text-[0.95rem] font-medium text-ink pointer-coarse:min-h-11 sm:break-normal sm:text-[1rem]"
                  >
                    <Mail
                      className="h-4 w-4 shrink-0 text-azure"
                      strokeWidth={1.75}
                    />
                    <span>{CONFERENCE_META.email}</span>
                  </a>
                  <CopyButton
                    value={CONFERENCE_META.email}
                    label="Conference email"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
