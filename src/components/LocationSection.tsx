import React from 'react';
import { MapPin, Clock, ArrowRight } from 'lucide-react';
import type { VenueSettings } from '../types/venue';

interface LocationSectionProps {
  settings: VenueSettings;
  onNavigate?: (path: string) => void;
}

export const LocationSection: React.FC<LocationSectionProps> = ({ settings, onNavigate }) => {
  const go = (e: React.MouseEvent, path: string) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  return (
    <section className="py-14 md:py-20 border-t border-[#F2ECE1]/10 bg-[#09090A]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="bg-[#121113] border border-[#C8A252]/20 p-7 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-mono tracking-widest uppercase text-[#C8A252]">
              Soho, London W1 · Established 1960
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-[#F2ECE1]">
              Beneath Wardour Street
            </h2>
            <p className="text-sm text-[#B4AA9B] leading-relaxed max-w-2xl">
              St Moritz Soho welcomes guests beneath Wardour Street in London W1. Full arrival
              instructions and evening timings are provided directly upon request confirmation.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#F2ECE1]/10 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C8A252] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#F2ECE1]">{settings.venueName}</p>
                  <p className="text-[#B4AA9B]">{settings.streetAddress}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#C8A252] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#F2ECE1]">Hours &amp; Admission</p>
                  <p className="text-[#B4AA9B] leading-relaxed">{settings.hoursStatusNote}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3">
            <a
              href="/request-a-table"
              onClick={(e) => go(e, '/request-a-table')}
              className="inline-flex items-center justify-center gap-2 bg-[#6E1423] hover:bg-[#8E1B2E] text-[#F2ECE1] px-6 py-3.5 text-sm font-medium transition-colors whitespace-nowrap"
            >
              <span>Request a Table</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="/private-hire"
              onClick={(e) => go(e, '/private-hire')}
              className="inline-flex items-center justify-center gap-2 border border-[#C8A252]/50 hover:border-[#C8A252] text-[#F2ECE1] px-6 py-3.5 text-sm font-medium transition-colors whitespace-nowrap"
            >
              <span>Hire the Venue</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
