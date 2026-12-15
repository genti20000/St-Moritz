import React from 'react';
import { MapPin, Navigation, Phone, ExternalLink, Clock, Train } from 'lucide-react';
import { SOHO_LANDMARKS_AND_TRANSIT } from '../data/venueData';
import { trackConversion } from '../lib/analytics';
import type { VenueSettings } from '../types/venue';

interface LocationSectionProps {
  settings: VenueSettings;
  currentPath: string;
}

const DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=159+Wardour+Street,+Soho,+London+W1F+8WL';
const EMBED_MAP_URL =
  'https://maps.google.com/maps?q=159+Wardour+Street,+Soho,+London+W1F+8WL&t=&z=16&ie=UTF8&iwloc=&output=embed';
const REVIEW_SEARCH_URL =
  'https://www.google.com/search?q=St+Moritz+Soho+159+Wardour+Street+London+reviews';

export const LocationSection: React.FC<LocationSectionProps> = ({ settings, currentPath }) => {
  return (
    <section className="py-16 md:py-24 border-t border-[#F2ECE1]/10 bg-[#09090A]">
      <div className="max-w-6xl mx-auto px-6 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <p className="text-xs font-mono tracking-widest uppercase text-[#C8A252]">
                159 Wardour Street · Soho W1F 8WL
              </p>
              <h2 className="font-display text-3xl md:text-4xl text-[#F2ECE1] text-balance">
                Find Us Beneath Wardour Street
              </h2>
              <p className="text-sm text-[#B4AA9B] leading-relaxed">
                Look for the discreet dark timber entrance leading downstairs beneath 159 Wardour Street.
                Meyhane restaurant occupies the ground floor separately; St Moritz Soho nightclub and
                live music room operates below street level.
              </p>
            </div>

            <div className="space-y-4 border-t border-[#F2ECE1]/10 pt-5">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C8A252] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-sm font-medium text-[#F2ECE1]">{settings.venueName}</p>
                  <p className="text-sm text-[#B4AA9B]">{settings.streetAddress}</p>
                </div>
              </div>

              {settings.telephone && (
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#C8A252] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <a
                      href={`tel:${settings.telephone.replace(/\s+/g, '')}`}
                      onClick={() => trackConversion('telephone_click', currentPath)}
                      className="text-sm font-mono text-[#F2ECE1] hover:text-[#C8A252] transition-colors"
                    >
                      {settings.telephone}
                    </a>
                    <p className="text-xs text-[#B4AA9B]">Venue &amp; reservations desk</p>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#C8A252] mt-1 shrink-0" aria-hidden="true" />
                <div className="space-y-1">
                  <p className="text-xs text-[#B4AA9B] leading-relaxed">{settings.hoursStatusNote}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversion('directions_click', currentPath)}
                className="inline-flex items-center gap-2 bg-[#6E1423] hover:bg-[#8E1B2E] text-[#F2ECE1] px-5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                Google Maps Directions
              </a>
              <a
                href={REVIEW_SEARCH_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#F2ECE1]/20 hover:border-[#C8A252] text-[#F2ECE1] px-5 py-2.5 text-sm transition-colors whitespace-nowrap shrink-0"
              >
                <ExternalLink className="w-4 h-4 text-[#C8A252]" aria-hidden="true" />
                Google Reviews
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="relative min-h-[320px] flex-1 bg-[#121113] border border-[#C8A252]/20 overflow-hidden">
              <iframe
                title="Google Maps location for St Moritz Soho, 159 Wardour Street, London W1F 8WL"
                src={EMBED_MAP_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[320px] border-0 grayscale contrast-125 opacity-90"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SOHO_LANDMARKS_AND_TRANSIT.map((item) => (
                <div
                  key={item.name}
                  className="bg-[#121113] border border-[#F2ECE1]/10 px-4 py-3 flex items-start justify-between gap-3"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2 text-sm font-medium text-[#F2ECE1]">
                      <Train className="w-3.5 h-3.5 text-[#C8A252] shrink-0" aria-hidden="true" />
                      <span>{item.name}</span>
                    </div>
                    <p className="text-xs text-[#B4AA9B]">{item.detail}</p>
                  </div>
                  <span className="text-xs font-mono text-[#C8A252] tabular-nums shrink-0">
                    {item.distance}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
