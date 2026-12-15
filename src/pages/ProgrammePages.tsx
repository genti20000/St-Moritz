import React, { useState } from 'react';
import { ArrowRight, Calendar, Clock, Disc3, GlassWater, Music, Sparkles } from 'lucide-react';
import { BookingForm } from '../components/BookingForm';
import { VenueImage } from '../components/VenueImage';
import { VENUE_IMAGES, WEEKLY_SUGGESTIONS } from '../data/venueData';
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
          Programme · 159 Wardour Street
        </p>
        <h1 className="font-display text-4xl md:text-5xl text-[#F2ECE1]">
          {override?.heroHeadline || 'What’s On at St Moritz Soho'}
        </h1>
        <p className="text-base text-[#B4AA9B] leading-relaxed">
          {override?.introCopy ||
            'Live rhythm & blues, jazz salons, twin-turntable vinyl selectors, and late-night club residencies beneath Soho’s Wardour Street.'}
        </p>
      </header>

      {/* Interactive Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#F2ECE1]/10 pb-4">
        {[
          { id: 'all', label: 'All Nights' },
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
        <div className="bg-[#121113] border border-[#F2ECE1]/10 p-10 text-center space-y-3">
          <p className="font-display text-2xl text-[#F2ECE1]">No upcoming nights in this category</p>
          <p className="text-sm text-[#B4AA9B]">
            View all scheduled events or submit a private hire enquiry for a bespoke date.
          </p>
          <button
            type="button"
            onClick={() => setFilter('all')}
            className="bg-[#6E1423] text-[#F2ECE1] px-5 py-2 text-xs font-medium cursor-pointer"
          >
            Show All Nights
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((ev) => (
            <article
              key={ev.id}
              className="bg-[#121113] border border-[#F2ECE1]/10 hover:border-[#C8A252]/40 transition-colors flex flex-col"
            >
              <a
                href={`/events/${ev.slug}`}
                onClick={(e) => go(e, `/events/${ev.slug}`)}
                className="block aspect-[16/10] overflow-hidden"
              >
                <VenueImage
                  src={ev.imageUrl}
                  alt={`${ev.title} at St Moritz Soho`}
                  className="w-full h-full object-cover"
                />
              </a>
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#C8A252] tabular-nums">
                    <span>{ev.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {ev.startTime}–{ev.endTime}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#B4AA9B]">{ev.availability}</span>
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
                  <span className="text-xs text-[#B4AA9B]">{ev.priceNote}</span>
                  <a
                    href={`/events/${ev.slug}`}
                    onClick={(e) => go(e, `/events/${ev.slug}`)}
                    className="bg-[#6E1423] hover:bg-[#8E1B2E] text-[#F2ECE1] px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0"
                  >
                    Reserve / Details
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Weekly Suggested Programme Monday–Sunday */}
      <section className="border-t border-[#F2ECE1]/10 pt-12 space-y-6">
        <div className="space-y-1.5">
          <p className="text-xs font-mono uppercase tracking-widest text-[#C8A252]">
            Full Week Guide · Suggested Nights
          </p>
          <h2 className="font-display text-3xl text-[#F2ECE1]">
            Monday to Sunday — Including Sunday Cocktail Bar Open Late
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {WEEKLY_SUGGESTIONS.map((item) => (
            <div
              key={item.day}
              className={`p-5 border space-y-2 ${
                item.featuredLate
                  ? 'bg-[#1A1215] border-[#C8A252]/50 md:col-span-2 lg:col-span-3'
                  : 'bg-[#121113] border-[#F2ECE1]/10'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-mono text-[#C8A252]">
                <span>{item.day}</span>
                {item.featuredLate && <span>Sunday Late-Night Cocktail Bar</span>}
              </div>
              <h3 className="font-display text-2xl text-[#F2ECE1]">{item.concept}</h3>
              <p className="text-xs text-[#B4AA9B] leading-relaxed">{item.vibe}</p>
              <a
                href={item.linkPath}
                onClick={(e) => go(e, item.linkPath)}
                className="inline-block text-xs text-[#C8A252] hover:underline pt-1"
              >
                {item.linkLabel} →
              </a>
            </div>
          ))}
        </div>
      </section>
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
          <div className="aspect-[16/10] overflow-hidden border border-[#F2ECE1]/15">
            <VenueImage
              src={event.imageUrl}
              alt={`${event.title} at St Moritz Soho`}
              priority={true}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="bg-[#121113] border border-[#F2ECE1]/10 p-6 space-y-4">
            <h2 className="font-display text-2xl text-[#F2ECE1]">Evening Information</h2>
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
                  <span>Doors &amp; Curfew</span>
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
                <dt className="text-[#B4AA9B]">Availability</dt>
                <dd className="text-[#C8A252]">{event.availability}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#B4AA9B]">Location</dt>
                <dd className="text-[#F2ECE1] text-right">159 Wardour St, Soho W1F 8WL</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-mono uppercase tracking-widest text-[#C8A252]">
              {event.category === 'live-music'
                ? 'Live Music Showcase'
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
            defaultType="Event Reservation"
            defaultEventSlug={event.slug}
            heading="Reserve Tables or Guest List"
            subheading={`Request entry or a velvet booth for ${event.title}.`}
            settings={settings}
            currentPath={`/events/${event.slug}`}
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
              ← Back to What’s On Programme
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
            <span>Live Music Soho · Est. 1960</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl text-[#F2ECE1]">
            {override?.heroHeadline || 'Live Music in Soho Beneath Wardour Street'}
          </h1>
          <p className="text-base text-[#B4AA9B] leading-relaxed">
            {override?.introCopy ||
              'For more than sixty years, 159 Wardour Street has championed raw, unmediated live music in central London. Our intimate basement room puts audience and band within arm’s reach—tuned for rhythm & blues, jazz quartets, ska horns, and garage soul.'}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="/whats-on"
              onClick={(e) => go(e, '/whats-on')}
              className="bg-[#6E1423] hover:bg-[#8E1B2E] text-[#F2ECE1] px-6 py-3 text-sm font-medium"
            >
              See Live Music Tonight &amp; Upcoming
            </a>
            <a
              href="/venue-hire-for-promoters"
              onClick={(e) => go(e, '/venue-hire-for-promoters')}
              className="border border-[#F2ECE1]/20 hover:border-[#C8A252] text-[#F2ECE1] px-6 py-3 text-sm"
            >
              Promoter &amp; Band Bookings
            </a>
          </div>
        </div>
        <div className="lg:col-span-6 aspect-[4/3] overflow-hidden border border-[#F2ECE1]/10">
          <VenueImage
            src={VENUE_IMAGES.liveStage}
            alt="Live jazz and blues band performing on the St Moritz Soho basement stage"
            priority={true}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <section className="space-y-6 border-t border-[#F2ECE1]/10 pt-12">
        <h2 className="font-display text-3xl text-[#F2ECE1]">Upcoming Live Performances</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {liveEvents.map((ev) => (
            <div key={ev.id} className="bg-[#121113] border border-[#F2ECE1]/10 p-6 space-y-3">
              <div className="text-xs font-mono text-[#C8A252] tabular-nums">
                {ev.date} · {ev.startTime}–{ev.endTime} · {ev.availability}
              </div>
              <h3 className="font-display text-2xl text-[#F2ECE1]">{ev.title}</h3>
              <p className="text-xs text-[#F2ECE1]/80">{ev.performers}</p>
              <p className="text-sm text-[#B4AA9B]">{ev.description}</p>
              <a
                href={`/events/${ev.slug}`}
                onClick={(e) => go(e, `/events/${ev.slug}`)}
                className="inline-flex items-center gap-1.5 text-xs text-[#C8A252] hover:underline pt-1"
              >
                <span>Reserve Table</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          ))}
        </div>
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
            <span>Underground Nightclub London</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl text-[#F2ECE1]">
            {override?.heroHeadline || 'DJs & Underground Club Nights in Soho'}
          </h1>
          <p className="text-base text-[#B4AA9B] leading-relaxed">
            {override?.introCopy ||
              'From London’s legendary forty-year Thursday institution Gaz’s Rockin’ Blues and Blow Up’s 60s beat heritage to modern late-night residencies like Mala Vida (Reggaeton, Latin hits, and R&B), our booth keeps Wardour Street moving after midnight.'}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="/contact-and-directions"
              onClick={(e) => go(e, '/contact-and-directions')}
              className="bg-[#6E1423] hover:bg-[#8E1B2E] text-[#F2ECE1] px-6 py-3 text-sm font-medium"
            >
              Book a Club Table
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
        <div className="lg:col-span-6 aspect-[4/3] overflow-hidden border border-[#F2ECE1]/10">
          <VenueImage
            src={VENUE_IMAGES.djVinyl}
            alt="DJ spinning vinyl records on twin turntables at St Moritz Soho"
            priority={true}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <section className="space-y-6 border-t border-[#F2ECE1]/10 pt-12">
        <h2 className="font-display text-3xl text-[#F2ECE1]">Upcoming Club Nights</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {clubEvents.map((ev) => (
            <div key={ev.id} className="bg-[#121113] border border-[#F2ECE1]/10 p-6 space-y-3">
              <div className="text-xs font-mono text-[#C8A252] tabular-nums">
                {ev.date} · {ev.startTime}–{ev.endTime} · {ev.availability}
              </div>
              <h3 className="font-display text-2xl text-[#F2ECE1]">{ev.title}</h3>
              <p className="text-xs text-[#F2ECE1]/80">{ev.performers}</p>
              <p className="text-sm text-[#B4AA9B]">{ev.description}</p>
              <a
                href={`/events/${ev.slug}`}
                onClick={(e) => go(e, `/events/${ev.slug}`)}
                className="inline-flex items-center gap-1.5 text-xs text-[#C8A252] hover:underline pt-1"
              >
                <span>Event Details &amp; Guest List</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          ))}
        </div>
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
            <span>Late-Night Bar Soho</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl text-[#F2ECE1]">
            {override?.heroHeadline || 'Late-Night Bar in the Heart of Soho'}
          </h1>
          <p className="text-base text-[#B4AA9B] leading-relaxed">
            {override?.introCopy ||
              'Step off Wardour Street into a candlelit subterranean room away from chain bars and neon noise. Enjoy classic and house cocktails, Champagne by the glass, single malts, and bar snacks served to burgundy velvet banquettes.'}
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="/cocktails-and-drinks-menu"
              onClick={(e) => go(e, '/cocktails-and-drinks-menu')}
              className="bg-[#6E1423] hover:bg-[#8E1B2E] text-[#F2ECE1] px-6 py-3 text-sm font-medium"
            >
              View Cocktails &amp; Drinks Menu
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
        <div className="lg:col-span-6 aspect-[4/3] overflow-hidden border border-[#F2ECE1]/10">
          <VenueImage
            src={VENUE_IMAGES.cocktails}
            alt="Signature cocktails on the dark mahogany bar at St Moritz Soho"
            priority={true}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <section className="bg-[#121113] border border-[#C8A252]/35 p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-widest text-[#C8A252]">
            Sunday Nights in Soho · Open Late
          </p>
          <h2 className="font-display text-3xl text-[#F2ECE1]">
            Sunday Late-Night Cocktail Bar
          </h2>
          <p className="text-sm text-[#B4AA9B] leading-relaxed">
            When much of the West End winds down early on Sunday evening, St Moritz Soho stays open
            late beneath 159 Wardour Street—pouring The Moritz Martini, Negronis, and Champagne by the
            glass with mellow vinyl background sets and velvet booth service.
          </p>
        </div>
        <a
          href="/cocktails-and-drinks-menu"
          onClick={(e) => go(e, '/cocktails-and-drinks-menu')}
          className="bg-[#6E1423] hover:bg-[#8E1B2E] text-[#F2ECE1] px-6 py-3 text-xs font-medium whitespace-nowrap shrink-0"
        >
          See Sunday Drinks List
        </a>
      </section>

      <BookingForm
        defaultType="Event Reservation"
        heading="Reserve a Late-Night Bar Table"
        subheading="Book velvet banquette seating or bottle service at 159 Wardour Street—Monday through Sunday."
        settings={settings}
        currentPath="/late-night-bar-soho"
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

  return (
    <div className="max-w-5xl mx-auto px-6 py-14 md:py-20 space-y-12">
      <header className="space-y-4 border-b border-[#F2ECE1]/10 pb-8">
        <p className="text-xs font-mono uppercase tracking-widest text-[#C8A252]">
          Bar Programme · Prices Include VAT
        </p>
        <h1 className="font-display text-4xl md:text-5xl text-[#F2ECE1]">
          {override?.heroHeadline || 'Cocktails, Champagne & Drinks Menu'}
        </h1>
        <p className="text-base text-[#B4AA9B] max-w-2xl leading-relaxed">
          {override?.introCopy ||
            'Precision pours, house signatures, classic cocktails, Champagne by the glass and bottle, single malts, and late-night bar snacks.'}
        </p>
      </header>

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

      <div className="bg-[#121113] border border-[#C8A252]/25 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="font-display text-xl text-[#F2ECE1]">Table &amp; Bottle Service</p>
          <p className="text-xs text-[#B4AA9B]">
            Prestige Champagne bottles including Dom Pérignon and Armand de Brignac Gold available on request.
          </p>
        </div>
        <a
          href="/contact-and-directions"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/contact-and-directions');
          }}
          className="bg-[#6E1423] hover:bg-[#8E1B2E] text-[#F2ECE1] px-5 py-2.5 text-xs font-medium whitespace-nowrap shrink-0"
        >
          Reserve a Table
        </a>
      </div>
    </div>
  );
};

export const PostTheatrePage: React.FC<ProgrammeProps> = ({ settings, override }) => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-14 md:py-20 space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#C8A252]">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>3 Minutes from Shaftesbury Avenue</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl text-[#F2ECE1]">
            {override?.heroHeadline || 'Post-Theatre Drinks in Soho'}
          </h1>
          <p className="text-base text-[#B4AA9B] leading-relaxed">
            {override?.introCopy ||
              'After the final curtain along Shaftesbury Avenue, Soho Theatre, or Oxford Street, take a quiet three-minute walk to 159 Wardour Street. Settle into velvet booths for The Moritz Martini, French 75, or Champagne by the glass with truffled cashews and late live sets.'}
          </p>
        </div>
        <div className="lg:col-span-6 aspect-[16/10] overflow-hidden border border-[#F2ECE1]/10">
          <VenueImage
            src={VENUE_IMAGES.privateLounge}
            alt="Velvet banquette lounge for post-theatre drinks at St Moritz Soho"
            priority={true}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <BookingForm
        defaultType="Event Reservation"
        heading="Book a Post-Theatre Booth"
        subheading="Let us know your curtain-down time and party size."
        settings={settings}
        currentPath="/post-theatre-drinks"
      />
    </div>
  );
};
