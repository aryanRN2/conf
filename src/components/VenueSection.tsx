import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import { CONFERENCE_META, CONTACTS } from '../data/conference';
import { CopyButton } from './CopyButton';

export function VenueSection() {
  const [showEmbed, setShowEmbed] = useState(false);

  return (
    <section
      id="venue"
      className="border-b border-rule bg-[#f2f3f5] pb-12 sm:pb-14 lg:pt-28! lg:pb-16"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="border-b border-ink/10 pb-6">
          <h2 className="text-[clamp(1.85rem,3.6vw,2.6rem)] leading-[1.06] font-light tracking-[-0.03em] text-ink">
            Venue &amp; Contact
          </h2>
          <p className="mt-2 text-[0.9375rem] text-ink-secondary">
            Location details and organizing secretaries for inquiries.
          </p>
        </div>

        {/* One unified white sheet: Venue left, Contact right */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-ink/[0.07] bg-white shadow-[0_1px_2px_rgba(17,19,20,0.03),0_10px_28px_rgba(17,19,20,0.035)]">
          <div className="grid divide-y divide-ink/[0.08] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* Venue */}
            <div className="p-5 sm:p-7 lg:col-span-7">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#0071e3]"
                  strokeWidth={1.75}
                />
                <div>
                  <h3 className="font-serif text-[1.45rem] leading-tight font-light text-ink">
                    {CONFERENCE_META.organizer}
                  </h3>
                  <p className="mt-1 text-[0.95rem] text-ink-secondary">
                    {CONFERENCE_META.university}, U.P., Bharat
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={CONFERENCE_META.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass-azure inline-flex h-11 w-full items-center justify-center gap-2 rounded-full px-5 text-[0.9rem] font-medium text-white sm:h-10 sm:w-auto"
                >
                  <span>Open in Google Maps</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </a>
                {!showEmbed && (
                  <button
                    type="button"
                    onClick={() => setShowEmbed(true)}
                    className="no-print inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-full border border-ink/15 bg-white px-5 text-[0.9rem] font-medium text-ink transition-colors hover:border-[#0071e3] hover:text-[#0071e3] sm:h-10 sm:w-auto"
                  >
                    Show Interactive Map
                  </button>
                )}
              </div>

              {showEmbed && (
                <div className="mt-5 overflow-hidden rounded-xl border border-ink/10">
                  <iframe
                    title="Map showing Department of Geography, Banaras Hindu University, Varanasi"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=82.9810%2C25.2595%2C83.0040%2C25.2760&layer=mapnik&marker=25.2677%2C82.9913"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="block h-64 w-full border-0 sm:h-72"
                  />
                </div>
              )}
            </div>

            {/* Contact */}
            <div className="bg-[#fafbfc] p-5 sm:p-7 lg:col-span-5">
              <p className="text-[0.8125rem] font-medium text-ink-muted">
                Organizing Secretaries
              </p>

              <div className="mt-3 divide-y divide-ink/[0.08] border-t border-ink/[0.08]">
                {CONTACTS.map((contact) => (
                  <div key={contact.name} className="py-3.5">
                    <p className="font-serif text-[1.15rem] font-light text-ink">
                      {contact.name}
                    </p>
                    <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                      <a
                        href={contact.phoneHref}
                        className="editorial-link inline-flex min-h-[40px] items-center gap-2 font-mono text-[0.9rem] tabular-nums text-ink sm:min-h-0 pointer-coarse:min-h-11"
                      >
                        <Phone
                          className="h-3.5 w-3.5 text-[#0071e3]"
                          strokeWidth={1.8}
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

                <div className="pt-3.5">
                  <p className="text-[0.8125rem] text-ink-muted">Email</p>
                  <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                    <a
                      href={`mailto:${CONFERENCE_META.email}`}
                      className="editorial-link inline-flex min-h-[40px] min-w-0 items-center gap-2 break-all text-[0.9375rem] font-medium text-ink sm:min-h-0 sm:break-normal pointer-coarse:min-h-11"
                    >
                      <Mail
                        className="h-3.5 w-3.5 shrink-0 text-[#0071e3]"
                        strokeWidth={1.8}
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
      </div>
    </section>
  );
}
