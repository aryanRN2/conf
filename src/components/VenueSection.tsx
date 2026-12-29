import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import { CONFERENCE_META, CONTACTS } from '../data/conference';
import { CopyButton } from './CopyButton';

export function VenueSection() {
  const [showEmbed, setShowEmbed] = useState(false);

  return (
    <section id="venue" className="bg-stone-soft py-20 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Venue */}
          <div className="lg:col-span-7">
            <h2 className="text-[clamp(1.9rem,3vw,2.6rem)] leading-[1.1] font-light tracking-[-0.03em] text-ink">
              Venue
            </h2>

            <div className="mt-6 border border-rule bg-surface p-6 sm:p-8">
              <div className="flex items-start gap-3.5">
                <MapPin
                  className="mt-1 h-5 w-5 shrink-0 text-azure"
                  strokeWidth={1.75}
                />
                <div>
                  <p className="text-[1.0625rem] font-medium text-ink">
                    {CONFERENCE_META.organizer}
                  </p>
                  <p className="mt-1 text-[1rem] text-ink-secondary">
                    {CONFERENCE_META.university}, U.P., Bharat
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={CONFERENCE_META.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-azure px-5 py-2.5 text-[0.9375rem] font-medium text-ink transition-colors hover:bg-azure-hover"
                >
                  <span>Open in Google Maps</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </a>
                {!showEmbed && (
                  <button
                    type="button"
                    onClick={() => setShowEmbed(true)}
                    className="no-print cursor-pointer border border-rule-strong bg-paper px-5 py-2.5 text-[0.9375rem] font-medium text-ink transition-colors hover:border-azure hover:text-azure"
                  >
                    Show Map
                  </button>
                )}
              </div>

              {showEmbed && (
                <div className="mt-6 overflow-hidden border border-rule">
                  <iframe
                    title="Map showing Department of Geography, Banaras Hindu University, Varanasi"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=82.9810%2C25.2595%2C83.0040%2C25.2760&layer=mapnik&marker=25.2677%2C82.9913"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="block h-72 w-full border-0"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Contact */}
          <div className="lg:col-span-5">
            <h2 className="text-[clamp(1.9rem,3vw,2.6rem)] leading-[1.1] font-light tracking-[-0.03em] text-ink">
              Contact
            </h2>
            <p className="mt-4 text-[1rem] leading-[1.65] text-ink-secondary">
              For queries about abstracts, registration, or accommodation:
            </p>

            <div className="mt-6 divide-y divide-rule border-y border-rule">
              {CONTACTS.map((contact) => (
                <div key={contact.name} className="py-5">
                  <p className="font-serif text-[1.25rem] font-light text-ink">
                    {contact.name}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                    <a
                      href={contact.phoneHref}
                      className="editorial-link inline-flex items-center gap-2 font-mono text-[0.9375rem] tabular-nums text-ink"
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

              <div className="py-5">
                <p className="text-[0.875rem] text-ink-muted">Email</p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={`mailto:${CONFERENCE_META.email}`}
                    className="editorial-link inline-flex items-center gap-2 text-[1rem] font-medium text-ink"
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
