import React, { useState } from 'react';
import { ArrowRight, Calendar, Clock, Disc3, GlassWater, Music, Sparkles } from 'lucide-react';
import { BookingForm } from '../components/BookingForm';
import { EditorialMotif } from '../components/EditorialMotif';
import { EditorialPhotoFrame, VenueImage } from '../components/VenueImage';
import { CURATED_EDITORIAL_IMAGES, VERIFIED_DRINK_CATEGORIES } from '../data/venueData';
import type { DrinkCategory, DrinkItem, EventCategory, PageOverride, VenueEvent, VenueSettings } from '../types/venue';

interface ProgrammeProps {
  events: VenueEvent[];
  drinks: DrinkItem[];
  settings: VenueSettings;
  override?: PageOverride;
  onNavigate: (path: string) => void;
}

export const WhatsOnPage: React.FC<ProgrammeProps> = ({ events, override, onNavigate }) => {
  const [filter, setFilter] = useState<'all' | EventCategory>('all');
  const filtered = filter === 'all' ? events : events.filter((e) => e.category === filter);

  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-14 md:py-20 space-y-12">
      <header className="space-y-4 max-w-3xl">
        <p className="text-xs font-mono tracking-widest uppercase text-[#C8A252]">
          Wardour Street · Soho, London W1
        </p>
        <h1 className="font-display text-4xl md:text-5xl text-[#F2ECE1]">
          {override?.heroHeadline || 'What’s On at St Moritz Soho'}
        </h1>
        <p className="text-base text-[#B4AA9B] leading-relaxed">
          {override?.introCopy ||
            'Confirmed upcoming live music evenings, club nights, and late-night gatherings beneath Wardour Street.'}
        </p>
      </header>

      <div className="flex flex-wrap items-center gap-2 border-b border-[#F2ECE1]/10 pb-4">
        {[
          { id: 'all', label: 'All Confirmed Nights' },
          { id: 'live-music', label: 'Live Music' },
          { id: 'dj-club-night', label: 'DJs & Club Nights' },
          { id: 'special-evening', label: 'Special Evenings' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id as 'all' | EventCategory)}
            className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              filter === tab.id
                ? 'bg-[#6E1423] text-[#F2ECE1]'
                : 'bg-[#121113] text-[#B4AA9B] hover:text-[#F2ECE1] border border-[#F2ECE1]/10'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="bg-[#121113] border border-[#C8A252]/20 p-10 text-center space-y-4 max-w-3xl mx-auto">
          <Calendar className="w-7 h-7 text-[#C8A252] mx-auto" aria-hidden="true" />
          <h2 className="font-display text-3xl text-[#F2ECE1]">
            {events.length === 0
              ? 'No Confirmed Public Dates Listed Yet'
              : 'No Confirmed Nights in This Category'}
          </h2>
          <p className="text-sm text-[#B4AA9B] max-w-xl mx-auto leading-relaxed">
            Upcoming programme dates are published here once confirmed. Early-Access Members
            receive invitations ahead of general release, or you can send a table or private hire
            request directly to our team.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            {filter !== 'all' && events.length > 0 && (
              <button
                type="button"
                onClick={() => setFilter('all')}
                className="border border-[#F2ECE1]/20 px-5 py-2.5 text-xs font-medium text-[#F2ECE1] cursor-pointer"
              >
                Show All Nights
              </button>
            )}
            <a
              href="/request-a-table"
              onClick={(e) => go(e, '/request-a-table')}
              className="bg-[#6E1423] hover:bg-[#8E1B2E] text-[#F2ECE1] px-5 py-2.5 text-xs font-medium"
            >
              Request a Table
            </a>
            <a
              href="/private-hire"
              onClick={(e) => go(e, '/private-hire')}
              className="border border-[#C8A252]/50 hover:border-[#C8A252] text-[#C8A252] px-5 py-2.5 text-xs font-medium"
            >
              Hire the Venue
            </a>
            <a
              href="/membership"
              onClick={(e) => go(e, '/membership')}
              className="border border-[#F2ECE1]/20 hover:border-[#C8A252] text-[#F2ECE1] px-5 py-2.5 text-xs font-medium"
            >
              Early-Access Membership
            </a>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((ev) => (
            <article
              key={ev.id}
              className="bg-[#121113] border border-[#F2ECE1]/10 hover:border-[#C8A252]/40 transition-colors p-6 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#C8A252] tabular-nums">
                  <span>{ev.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {ev.startTime}–{ev.endTime}
                  </span>
                </div>
                <h2 className="font-display text-2xl text-[#F2ECE1]">
                  <a
                    href={`/events/${ev.slug}`}
                    onClick={(e) => go(e, `/events/${ev.slug}`)}
                    className="hover:text-[#C8A252]"
                  >
                    {ev.title}
                  </a>
                </h2>
                <p className="text-xs text-[#F2ECE1]/80">{ev.performers}</p>
                <p className="text-sm text-[#B4AA9B] leading-relaxed">{ev.description}</p>
              </div>

              <div className="pt-4 border-t border-[#F2ECE1]/10 flex items-center justify-between gap-4">
                <span className="text-xs text-[#B4AA9B]">{ev.priceNote || 'Table requests open'}</span>
                <a
                  href={`/events/${ev.slug}`}
                  onClick={(e) => go(e, `/events/${ev.slug}`)}
                  className="bg-[#6E1423] hover:bg-[#8E1B2E] text-[#F2ECE1] px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0"
                >
                  Details &amp; Request
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

export const EventDetailPage: React.FC<{
  event: VenueEvent;
  settings: VenueSettings;
  onNavigate: (path: string) => void;
}> = ({ event, settings, onNavigate }) => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12 md:py-16 space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-6 space-y-6">
          {event.imageUrl ? (
            <div className="aspect-[16/10] overflow-hidden border border-[#F2ECE1]/15">
              <VenueImage
                src={event.imageUrl}
                alt={`${event.title} at St Moritz Soho`}
                priority={true}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <EditorialMotif
              variant="stage"
              eyebrow={event.date}
              caption={event.title}
              className="aspect-[16/10]"
            />
          )}

          <div className="bg-[#121113] border border-[#F2ECE1]/10 p-6 space-y-4">
            <h2 className="font-display text-2xl text-[#F2ECE1]">Evening Details</h2>
            <dl className="divide-y divide-[#F2ECE1]/10 text-sm">
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#B4AA9B] flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#C8A252]" aria-hidden="true" />
                  <span>Date</span>
                </dt>
                <dd className="font-mono tabular-nums text-[#F2ECE1]">{event.date}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#B4AA9B] flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#C8A252]" aria-hidden="true" />
                  <span>Timing</span>
                </dt>
                <dd className="font-mono tabular-nums text-[#F2ECE1]">
                  {event.startTime} – {event.endTime}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#B4AA9B]">Line-Up</dt>
                <dd className="text-[#F2ECE1] text-right">{event.performers}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#B4AA9B]">Location</dt>
                <dd className="text-[#F2ECE1] text-right">Wardour Street, Soho W1</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-mono uppercase tracking-widest text-[#C8A252]">
              {event.category === 'live-music'
                ? 'Live Music'
                : event.category === 'dj-club-night'
                  ? 'Club Night'
                  : 'Special Evening'}
            </p>
            <h1 className="font-display text-3xl md:text-5xl text-[#F2ECE1] leading-tight">
              {event.title}
            </h1>
            <p className="text-sm text-[#C8A252]">{event.performers}</p>
            <p className="text-base text-[#B4AA9B] leading-relaxed">{event.description}</p>
            {event.priceNote && <p className="text-xs text-[#F2ECE1]/80">{event.priceNote}</p>}
          </div>

          <BookingForm
            mode="table"
            defaultType="Event Reservation"
            defaultEventSlug={event.slug}
            heading={`Request a Table for ${event.title}`}
            subheading="Submit your preferred arrival time and party size. Our team will confirm availability by email."
            settings={settings}
            currentPath={`/events/${event.slug}`}
            onNavigate={onNavigate}
          />

          <div className="pt-2">
            <a
              href="/whats-on"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/whats-on');
              }}
              className="text-xs text-[#C8A252] hover:underline"
            >
              ← Back to What’s On
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export const LiveMusicPage: React.FC<ProgrammeProps> = ({ events, override, onNavigate }) => {
  const liveEvents = events.filter((e) => e.category === 'live-music');
  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-14 md:py-20 space-y-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#C8A252]">
            <Music className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Live Music · Est. 1960</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl text-[#F2ECE1]">
            {override?.heroHeadline || 'Live Music Beneath Wardour Street'}
          </h1>
          <p className="text-base text-[#B4AA9B] leading-relaxed">
            {override?.introCopy ||
              'For over sixty years, St Moritz Soho has been home to close-quarters live performance in Soho—an unhurried room built for warmth, acoustics, and direct connection between musicians and audience.'}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="/request-a-table"
              onClick={(e) => go(e, '/request-a-table')}
              className="bg-[#6E1423] hover:bg-[#8E1B2E] text-[#F2ECE1] px-6 py-3 text-sm font-medium"
            >
              Request a Table
            </a>
            <a
              href="/venue-hire-for-promoters"
              onClick={(e) => go(e, '/venue-hire-for-promoters')}
              className="border border-[#F2ECE1]/20 hover:border-[#C8A252] text-[#F2ECE1] px-6 py-3 text-sm"
            >
              Promoters &amp; Curators
            </a>
          </div>
        </div>
        <div className="lg:col-span-6">
          <EditorialPhotoFrame
            src={CURATED_EDITORIAL_IMAGES.liveStage.src}
            alt={CURATED_EDITORIAL_IMAGES.liveStage.alt}
            eyebrow="Live Music Room"
            caption="Intimate Sound in Soho W1"
            attribution={CURATED_EDITORIAL_IMAGES.liveStage.attribution}
            priority={true}
            className="min-h-[300px] h-full"
          />
        </div>
      </div>

      <section className="space-y-6 border-t border-[#F2ECE1]/10 pt-12">
        <h2 className="font-display text-3xl text-[#F2ECE1]">Confirmed Live Performances</h2>
        {liveEvents.length === 0 ? (
          <div className="bg-[#121113] border border-[#F2ECE1]/10 p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[#B4AA9B] max-w-xl leading-relaxed">
              No confirmed public live music dates are published yet. Join Early-Access Membership
              for first announcements or send a table or promoter enquiry.
            </p>
            <a
              href="/whats-on"
              onClick={(e) => go(e, '/whats-on')}
              className="text-xs font-medium text-[#C8A252] hover:underline whitespace-nowrap shrink-0"
            >
              View What’s On →
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {liveEvents.map((ev) => (
              <div key={ev.id} className="bg-[#121113] border border-[#F2ECE1]/10 p-6 space-y-3">
                <div className="text-xs font-mono text-[#C8A252] tabular-nums">
                  {ev.date} · {ev.startTime}–{ev.endTime}
                </div>
                <h3 className="font-display text-2xl text-[#F2ECE1]">{ev.title}</h3>
                <p className="text-xs text-[#F2ECE1]/80">{ev.performers}</p>
                <p className="text-sm text-[#B4AA9B]">{ev.description}</p>
                <a
                  href={`/events/${ev.slug}`}
                  onClick={(e) => go(e, `/events/${ev.slug}`)}
                  className="inline-flex items-center gap-1.5 text-xs text-[#C8A252] hover:underline pt-1"
                >
                  <span>Request a Table</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export const DjClubNightsPage: React.FC<ProgrammeProps> = ({ events, override, onNavigate }) => {
  const clubEvents = events.filter((e) => e.category !== 'live-music');
  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-14 md:py-20 space-y-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#C8A252]">
            <Disc3 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Late Nights · Soho W1</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl text-[#F2ECE1]">
            {override?.heroHeadline || 'DJs & Late-Night Club Culture in Soho'}
          </h1>
          <p className="text-base text-[#B4AA9B] leading-relaxed">
            {override?.introCopy ||
              'Curated late-night gatherings beneath Wardour Street—designed for selective music programming, proper sound, and a room apart from the west end noise.'}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="/request-a-table"
              onClick={(e) => go(e, '/request-a-table')}
              className="bg-[#6E1423] hover:bg-[#8E1B2E] text-[#F2ECE1] px-6 py-3 text-sm font-medium"
            >
              Request a Table
            </a>
            <a
              href="/membership"
              onClick={(e) => go(e, '/membership')}
              className="border border-[#F2ECE1]/20 hover:border-[#C8A252] text-[#F2ECE1] px-6 py-3 text-sm"
            >
              Early-Access Membership
            </a>
          </div>
        </div>
        <div className="lg:col-span-6">
          <EditorialPhotoFrame
            src={CURATED_EDITORIAL_IMAGES.djDeck.src}
            alt={CURATED_EDITORIAL_IMAGES.djDeck.alt}
            eyebrow="After Dark"
            caption="Late Nights Beneath Wardour Street"
            attribution={CURATED_EDITORIAL_IMAGES.djDeck.attribution}
            priority={true}
            className="min-h-[300px] h-full"
          />
        </div>
      </div>

      <section className="space-y-6 border-t border-[#F2ECE1]/10 pt-12">
        <h2 className="font-display text-3xl text-[#F2ECE1]">Confirmed Club Nights</h2>
        {clubEvents.length === 0 ? (
          <div className="bg-[#121113] border border-[#F2ECE1]/10 p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[#B4AA9B] max-w-xl leading-relaxed">
              Forthcoming club dates will appear here once confirmed. You may submit an advance
              table request or promoter brief directly to our team.
            </p>
            <a
              href="/private-hire"
              onClick={(e) => go(e, '/private-hire')}
              className="text-xs font-medium text-[#C8A252] hover:underline whitespace-nowrap shrink-0"
            >
              Hire or Promote a Night →
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {clubEvents.map((ev) => (
              <div key={ev.id} className="bg-[#121113] border border-[#F2ECE1]/10 p-6 space-y-3">
                <div className="text-xs font-mono text-[#C8A252] tabular-nums">
                  {ev.date} · {ev.startTime}–{ev.endTime}
                </div>
                <h3 className="font-display text-2xl text-[#F2ECE1]">{ev.title}</h3>
                <p className="text-xs text-[#F2ECE1]/80">{ev.performers}</p>
                <p className="text-sm text-[#B4AA9B]">{ev.description}</p>
                <a
                  href={`/events/${ev.slug}`}
                  onClick={(e) => go(e, `/events/${ev.slug}`)}
                  className="inline-flex items-center gap-1.5 text-xs text-[#C8A252] hover:underline pt-1"
                >
                  <span>Details &amp; Table Request</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export const LateNightBarPage: React.FC<ProgrammeProps> = ({ settings, override, onNavigate }) => {
  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-14 md:py-20 space-y-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#C8A252]">
            <GlassWater className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Late-Night Bar · Soho W1</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl text-[#F2ECE1]">
            {override?.heroHeadline || 'Late-Night Bar Beneath Wardour Street'}
          </h1>
          <p className="text-base text-[#B4AA9B] leading-relaxed">
            {override?.introCopy ||
              'Our bar programme is built around precision, provenance, and pleasure—from classic serves that never age to house cocktails, mocktails, wines, Champagne, and spirits.'}
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="/cocktails-and-drinks-menu"
              onClick={(e) => go(e, '/cocktails-and-drinks-menu')}
              className="bg-[#6E1423] hover:bg-[#8E1B2E] text-[#F2ECE1] px-6 py-3 text-sm font-medium"
            >
              Explore Bar Programme
            </a>
            <a
              href="/post-theatre-drinks"
              onClick={(e) => go(e, '/post-theatre-drinks')}
              className="border border-[#F2ECE1]/20 hover:border-[#C8A252] text-[#F2ECE1] px-6 py-3 text-sm"
            >
              Post-Theatre Drinks
            </a>
          </div>
        </div>
        <div className="lg:col-span-6">
          <EditorialPhotoFrame
            src={CURATED_EDITORIAL_IMAGES.spiritsGlass.src}
            alt={CURATED_EDITORIAL_IMAGES.spiritsGlass.alt}
            eyebrow="Precision & Provenance"
            caption="Cocktails · Champagne · Digestifs"
            attribution={CURATED_EDITORIAL_IMAGES.spiritsGlass.attribution}
            priority={true}
            className="min-h-[300px] h-full"
          />
        </div>
      </div>

      <BookingForm
        mode="table"
        heading="Request a Late-Night Bar Table"
        subheading="Share your preferred evening, arrival time, and guest count. Our team will confirm availability by email."
        settings={settings}
        currentPath="/late-night-bar-soho"
        onNavigate={onNavigate}
      />
    </div>
  );
};

export const DrinksMenuPage: React.FC<ProgrammeProps> = ({ drinks, override, onNavigate }) => {
  const categories: DrinkCategory[] = [
    'Signature Cocktails',
    'Classic Cocktails',
    'Wines & Champagne',
    'Mocktails',
    'Spirits & Digestifs',
    'Bar Snacks',
  ];
  const [selectedCat, setSelectedCat] = useState<'All' | DrinkCategory>('All');
  const visibleCats = selectedCat === 'All' ? categories : [selectedCat];

  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-14 md:py-20 space-y-12">
      <header className="space-y-4 border-b border-[#F2ECE1]/10 pb-8">
        <p className="text-xs font-mono uppercase tracking-widest text-[#C8A252]">
          The Bar · Precision &amp; Provenance
        </p>
        <h1 className="font-display text-4xl md:text-5xl text-[#F2ECE1]">
          {override?.heroHeadline || 'Cocktails & Drinks Programme'}
        </h1>
        <p className="text-base text-[#B4AA9B] max-w-2xl leading-relaxed">
          {override?.introCopy ||
            'Every pour is considered—from the classics that never age to house creations that carry the spirit of Soho.'}
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <EditorialPhotoFrame
          src={CURATED_EDITORIAL_IMAGES.espressoMartini.src}
          alt={CURATED_EDITORIAL_IMAGES.espressoMartini.alt}
          eyebrow="House & Classic Serves"
          caption="Signature Cocktails"
          attribution={CURATED_EDITORIAL_IMAGES.espressoMartini.attribution}
          className="aspect-[16/9]"
        />
        <EditorialPhotoFrame
          src={CURATED_EDITORIAL_IMAGES.amberPour.src}
          alt={CURATED_EDITORIAL_IMAGES.amberPour.alt}
          eyebrow="Cellar & Late Pours"
          caption="Wines, Champagne & Spirits"
          attribution={CURATED_EDITORIAL_IMAGES.amberPour.attribution}
          className="aspect-[16/9]"
        />
      </div>

      {drinks.length === 0 ? (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {VERIFIED_DRINK_CATEGORIES.map((item) => (
              <div
                key={item.category}
                className="bg-[#121113] border border-[#F2ECE1]/10 p-7 space-y-2"
              >
                <h2 className="font-display text-2xl text-[#C8A252]">{item.category}</h2>
                <p className="text-sm text-[#B4AA9B] leading-relaxed">{item.note}</p>
              </div>
            ))}
          </div>

          <div className="bg-[#121113] border border-[#C8A252]/25 p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="font-display text-2xl text-[#F2ECE1]">Seasonal Bar List on Arrival</p>
              <p className="text-xs text-[#B4AA9B] leading-relaxed">
                Current seasonal pours and bottle selections are presented at the venue and shared on
                table or private hire request.
              </p>
            </div>
            <a
              href="/request-a-table"
              onClick={(e) => go(e, '/request-a-table')}
              className="bg-[#6E1423] hover:bg-[#8E1B2E] text-[#F2ECE1] px-5 py-2.5 text-xs font-medium whitespace-nowrap shrink-0"
            >
              Request a Table
            </a>
          </div>
        </div>
      ) : (
        <>
          <div className="flex flex-wrap gap-2">
            {(['All', ...categories] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCat === cat
                    ? 'bg-[#6E1423] text-[#F2ECE1]'
                    : 'bg-[#121113] text-[#B4AA9B] hover:text-[#F2ECE1] border border-[#F2ECE1]/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="space-y-12">
            {visibleCats.map((cat) => {
              const items = drinks.filter((d) => d.category === cat);
              if (items.length === 0) return null;
              return (
                <section key={cat} className="space-y-4">
                  <h2 className="font-display text-2xl md:text-3xl text-[#C8A252] border-b border-[#C8A252]/25 pb-2">
                    {cat}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="py-3 border-b border-[#F2ECE1]/10 flex items-baseline justify-between gap-4"
                      >
                        <div className="space-y-0.5">
                          <h3 className="text-sm font-medium text-[#F2ECE1]">{item.name}</h3>
                          <p className="text-xs text-[#B4AA9B]">{item.ingredients}</p>
                        </div>
                        <span className="text-sm font-mono text-[#C8A252] tabular-nums shrink-0">
                          {item.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};

export const PostTheatrePage: React.FC<ProgrammeProps> = ({ settings, override, onNavigate }) => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-14 md:py-20 space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#C8A252]">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>West End &amp; Soho W1</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl text-[#F2ECE1]">
            {override?.heroHeadline || 'Post-Theatre Drinks in Soho'}
          </h1>
          <p className="text-base text-[#B4AA9B] leading-relaxed">
            {override?.introCopy ||
              'Step off the theatre thoroughfare into an unhurried subterranean room beneath Wardour Street for cocktails, Champagne, and quiet late-evening conversation.'}
          </p>
        </div>
        <div className="lg:col-span-6">
          <EditorialPhotoFrame
            src={CURATED_EDITORIAL_IMAGES.candleLounge.src}
            alt={CURATED_EDITORIAL_IMAGES.candleLounge.alt}
            eyebrow="Evening Hospitality"
            caption="After the Curtain Falls"
            attribution={CURATED_EDITORIAL_IMAGES.candleLounge.attribution}
            priority={true}
            className="min-h-[280px] h-full"
          />
        </div>
      </div>

      <BookingForm
        mode="table"
        heading="Request a Post-Theatre Table"
        subheading="Share your preferred evening, arrival time after curtain-down, and party size."
        settings={settings}
        currentPath="/post-theatre-drinks"
        onNavigate={onNavigate}
      />
    </div>
  );
};
