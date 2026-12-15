import React from 'react';
import { ArrowRight, Calendar, Disc3, GlassWater, Instagram, Music, Sparkles } from 'lucide-react';
import { BookingForm } from '../components/BookingForm';
import { LocationSection } from '../components/LocationSection';
import { VenueImage } from '../components/VenueImage';
import {
  HERITAGE_TIMELINE,
  PRESS_COVERAGE,
  VENUE_IMAGES,
  WEEKLY_SUGGESTIONS,
} from '../data/venueData';
import { trackConversion } from '../lib/analytics';
import type { DrinkItem, GalleryPhoto, PageOverride, VenueEvent, VenueSettings } from '../types/venue';

interface HomePageProps {
  events: VenueEvent[];
  drinks: DrinkItem[];
  gallery: GalleryPhoto[];
  settings: VenueSettings;
  override?: PageOverride;
  onNavigate: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  events,
  drinks,
  gallery,
  settings,
  override,
  onNavigate,
}) => {
  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const featuredEvents = events.slice(0, 4);
  const signatureDrinks = drinks
    .filter((d) => d.category === 'Signature Cocktails')
    .slice(0, 6);
  const previewGallery = gallery.slice(0, 4);

  return (
    <div className="bg-[#09090A]">
      {/* 1. Full-Width Cinematic Hero */}
      <section className="relative min-h-[78vh] flex items-end pb-16 pt-24 md:pb-24 overflow-hidden border-b border-[#C8A252]/20">
        <div className="absolute inset-0">
          <VenueImage
            src={VENUE_IMAGES.heroBasement}
            alt="Inside St Moritz Soho underground nightclub and live music room at 159 Wardour Street, London"
            priority={true}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09090A] via-[#09090A]/70 to-[#09090A]/35" />
          <div className="absolute inset-0 soho-grain pointer-events-none" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 w-full space-y-6">
          <div className="space-y-3 max-w-3xl">
            <p className="text-xs font-mono tracking-[0.22em] uppercase text-[#C8A252]">
              Established 1960 · 159 Wardour Street, Soho W1F 8WL
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-normal text-[#F2ECE1] leading-[1.06] text-balance">
              {override?.heroHeadline || 'St Moritz Soho — London’s Legendary Underground Nightclub'}
            </h1>
            <p className="text-base md:text-lg text-[#F2ECE1]/85 max-w-2xl leading-relaxed">
              {override?.heroSubcopy ||
                'Six decades beneath Wardour Street: intimate live rhythm, blues, and jazz, twin-turntable vinyl club nights, and classic Soho cocktails until late.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="/whats-on"
              onClick={(e) => go(e, '/whats-on')}
              className="inline-flex items-center gap-2 bg-[#6E1423] hover:bg-[#8E1B2E] text-[#F2ECE1] px-7 py-3.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0"
            >
              <span>What’s On</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="/private-hire"
              onClick={(e) => go(e, '/private-hire')}
              className="inline-flex items-center gap-2 border border-[#C8A252]/60 hover:border-[#C8A252] bg-[#09090A]/70 text-[#F2ECE1] px-7 py-3.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0"
            >
              <span>Private Hire</span>
            </a>
          </div>

          {/* Public Admission & Membership Clarity */}
          <div className="pt-4 border-t border-[#F2ECE1]/15 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#B4AA9B]">
            <span>Open to the public for scheduled nights &amp; table reservations</span>
            <span aria-hidden="true">·</span>
            <a
              href="/membership"
              onClick={(e) => go(e, '/membership')}
              className="text-[#C8A252] hover:underline"
            >
              Early-Access Membership available
            </a>
            <span aria-hidden="true">·</span>
            <span>Downstairs nightclub independent from Meyhane restaurant</span>
          </div>
        </div>
      </section>

      {/* 2. Upcoming Events */}
      <section className="py-16 md:py-24 max-w-6xl mx-auto px-6 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#F2ECE1]/10 pb-6">
          <div className="space-y-2">
            <p className="text-xs font-mono tracking-widest uppercase text-[#C8A252]">
              Upcoming Programme
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-[#F2ECE1]">
              Upcoming Nights Beneath Wardour Street
            </h2>
          </div>
          <a
            href="/whats-on"
            onClick={(e) => go(e, '/whats-on')}
            className="inline-flex items-center gap-2 text-sm text-[#C8A252] hover:text-[#E0C178] whitespace-nowrap shrink-0"
          >
            <span>View Full What’s On Calendar</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featuredEvents.map((ev) => (
            <article
              key={ev.id}
              className="group bg-[#121113] border border-[#F2ECE1]/10 hover:border-[#C8A252]/40 transition-colors flex flex-col"
            >
              <a
                href={`/events/${ev.slug}`}
                onClick={(e) => go(e, `/events/${ev.slug}`)}
                className="block aspect-[16/10] overflow-hidden"
              >
                <VenueImage
                  src={ev.imageUrl}
                  alt={`${ev.title} at St Moritz Soho`}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </a>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#C8A252] tabular-nums">
                    <span>{ev.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {ev.startTime}–{ev.endTime}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#B4AA9B]">{ev.availability}</span>
                  </div>
                  <h3 className="font-display text-2xl text-[#F2ECE1]">
                    <a
                      href={`/events/${ev.slug}`}
                      onClick={(e) => go(e, `/events/${ev.slug}`)}
                      className="hover:text-[#C8A252] transition-colors"
                    >
                      {ev.title}
                    </a>
                  </h3>
                  <p className="text-xs font-medium text-[#F2ECE1]/80">{ev.performers}</p>
                  <p className="text-sm text-[#B4AA9B] line-clamp-2 leading-relaxed">
                    {ev.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#F2ECE1]/10 flex items-center justify-between gap-4">
                  <span className="text-xs text-[#B4AA9B]">{ev.priceNote || 'Reservations open'}</span>
                  <a
                    href={`/events/${ev.slug}`}
                    onClick={(e) => go(e, `/events/${ev.slug}`)}
                    className="text-xs font-medium text-[#C8A252] hover:underline whitespace-nowrap shrink-0"
                  >
                    Event Details &amp; Reserve →
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Live Music & DJ Programme */}
      <section className="py-16 md:py-24 bg-[#121113] border-y border-[#F2ECE1]/10">
        <div className="max-w-6xl mx-auto px-6 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-mono tracking-widest uppercase text-[#C8A252]">
              Live Music &amp; Club Culture
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-[#F2ECE1]">
              Two Sides of Soho After Dark
            </h2>
            <p className="text-sm text-[#B4AA9B] leading-relaxed">
              Early evenings belong to live horns, guitars, and close-quarters vocalists on our low
              basement stage. Later, twin turntables take over until the small hours.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            <div className="bg-[#09090A] border border-[#F2ECE1]/10 flex flex-col">
              <div className="aspect-[4/3] overflow-hidden">
                <VenueImage
                  src={VENUE_IMAGES.liveStage}
                  alt="Live saxophone and guitar rhythm and blues band performing at St Moritz Soho"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-7 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#C8A252]">
                    <Music className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Live Music Soho</span>
                  </div>
                  <h3 className="font-display text-2xl text-[#F2ECE1]">
                    Rhythm &amp; Blues, Soul, Punk &amp; Jazz
                  </h3>
                  <p className="text-sm text-[#B4AA9B] leading-relaxed">
                    Follow in the footsteps of four decades of live Soho music history. Intimate sightlines,
                    warm analogue acoustics, and zero barrier between stage and floor.
                  </p>
                </div>
                <a
                  href="/live-music"
                  onClick={(e) => go(e, '/live-music')}
                  className="inline-flex items-center gap-2 text-sm text-[#C8A252] hover:underline pt-2"
                >
                  <span>Explore Live Music Programme</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="bg-[#09090A] border border-[#F2ECE1]/10 flex flex-col">
              <div className="aspect-[4/3] overflow-hidden">
                <VenueImage
                  src={VENUE_IMAGES.djVinyl}
                  alt="Vinyl DJ booth inside St Moritz Soho underground nightclub"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-7 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#C8A252]">
                    <Disc3 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>DJs &amp; Club Nights</span>
                  </div>
                  <h3 className="font-display text-2xl text-[#F2ECE1]">
                    Vinyl Selectors &amp; Late Club Residencies
                  </h3>
                  <p className="text-sm text-[#B4AA9B] leading-relaxed">
                    From 1960s beat, ska, and post-punk 45s to high-energy club nights like Mala Vida
                    (Reggaeton, Latin hits, and R&amp;B), curated for proper late-night dancing.
                  </p>
                </div>
                <a
                  href="/djs-and-club-nights"
                  onClick={(e) => go(e, '/djs-and-club-nights')}
                  className="inline-flex items-center gap-2 text-sm text-[#C8A252] hover:underline pt-2"
                >
                  <span>Explore DJs &amp; Club Nights</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Cocktails & Late-Night Bar */}
      <section className="py-16 md:py-24 max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto overflow-hidden border border-[#F2ECE1]/10">
            <VenueImage
              src={VENUE_IMAGES.cocktails}
              alt="The Moritz Martini and classic Negroni served on the mahogany bar at St Moritz Soho"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-7 space-y-6 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#C8A252]">
                <GlassWater className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Late-Night Bar Soho · VAT Included</span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl text-[#F2ECE1]">
                Precision Cocktails, Champagne &amp; Rare Pours
              </h2>
              <p className="text-sm text-[#B4AA9B] leading-relaxed">
                Whether stopping in for post-theatre drinks off Shaftesbury Avenue or settling into a
                velvet booth until late, our mahogany bar pours signature creations alongside classic serves.
              </p>
            </div>

            <div className="divide-y divide-[#F2ECE1]/10 border-y border-[#F2ECE1]/10">
              {signatureDrinks.map((drink) => (
                <div key={drink.id} className="py-3 flex items-baseline justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-[#F2ECE1]">{drink.name}</p>
                    <p className="text-xs text-[#B4AA9B]">{drink.ingredients}</p>
                  </div>
                  <span className="text-sm font-mono text-[#C8A252] tabular-nums shrink-0">
                    {drink.price}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="/cocktails-and-drinks-menu"
                onClick={(e) => go(e, '/cocktails-and-drinks-menu')}
                className="bg-[#6E1423] hover:bg-[#8E1B2E] text-[#F2ECE1] px-6 py-3 text-sm font-medium transition-colors whitespace-nowrap shrink-0"
              >
                Full Cocktails &amp; Champagne Menu
              </a>
              <a
                href="/post-theatre-drinks"
                onClick={(e) => go(e, '/post-theatre-drinks')}
                className="border border-[#F2ECE1]/20 hover:border-[#C8A252] text-[#F2ECE1] px-6 py-3 text-sm transition-colors whitespace-nowrap shrink-0"
              >
                Post-Theatre Drinks
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Private Events & Celebrations */}
      <section className="py-16 md:py-24 bg-[#121113] border-y border-[#F2ECE1]/10">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 space-y-6 flex flex-col justify-center">
            <div className="space-y-3">
              <p className="text-xs font-mono tracking-widest uppercase text-[#C8A252]">
                Private Hire &amp; Celebrations
              </p>
              <h2 className="font-display text-3xl md:text-4xl text-[#F2ECE1]">
                Your Own Underground Soho Room
              </h2>
              <p className="text-sm text-[#B4AA9B] leading-relaxed">
                Host exclusive buyouts or reserve our burgundy velvet banquettes with bespoke bar
                packages, live band staging, and dedicated vinyl DJs.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: 'Birthday Parties', path: '/birthday-parties', desc: 'Private booths, bottle service & guest-list hosting' },
                { title: 'Corporate & Film Wraps', path: '/corporate-events', desc: 'Steps from Wardour Street post-production houses' },
                { title: 'Christmas Parties', path: '/christmas-parties', desc: 'Festive private buyouts & champagne receptions' },
                { title: 'Promoters & Curators', path: '/venue-hire-for-promoters', desc: 'Live stage, PA & twin-turntable DJ booth' },
              ].map((item) => (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => go(e, item.path)}
                  className="bg-[#09090A] border border-[#F2ECE1]/10 hover:border-[#C8A252]/50 p-4 space-y-1 transition-colors"
                >
                  <p className="font-display text-xl text-[#F2ECE1]">{item.title}</p>
                  <p className="text-xs text-[#B4AA9B]">{item.desc}</p>
                </a>
              ))}
            </div>

            <div>
              <a
                href="/private-hire"
                onClick={(e) => go(e, '/private-hire')}
                className="inline-flex items-center gap-2 text-sm text-[#C8A252] hover:underline"
              >
                <span>Compare Private Hire Options</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto overflow-hidden border border-[#F2ECE1]/10">
            <VenueImage
              src={VENUE_IMAGES.privateLounge}
              alt="Private velvet banquette booth with champagne service inside St Moritz Soho"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 6. Venue Photography Strip */}
      <section className="py-16 md:py-20 max-w-6xl mx-auto px-6 space-y-8">
        <div className="flex items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-mono tracking-widest uppercase text-[#C8A252]">
              Inside 159 Wardour Street
            </p>
            <h2 className="font-display text-3xl text-[#F2ECE1]">Atmosphere &amp; Room</h2>
          </div>
          <a
            href="/gallery"
            onClick={(e) => go(e, '/gallery')}
            className="text-sm text-[#C8A252] hover:underline whitespace-nowrap shrink-0"
          >
            Open Full Gallery →
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {previewGallery.map((photo) => (
            <a
              key={photo.id}
              href="/gallery"
              onClick={(e) => go(e, '/gallery')}
              className="group block bg-[#121113] border border-[#F2ECE1]/10 overflow-hidden"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <VenueImage
                  src={photo.imageUrl}
                  alt={photo.altText}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
              <p className="p-3 text-xs text-[#B4AA9B] truncate">{photo.title}</p>
            </a>
          ))}
        </div>
      </section>

      {/* 7. Heritage & History */}
      <section className="py-16 md:py-24 bg-[#121113] border-y border-[#F2ECE1]/10">
        <div className="max-w-6xl mx-auto px-6 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-mono tracking-widest uppercase text-[#C8A252]">
                Since 1960 · Soho Heritage
              </p>
              <h2 className="font-display text-3xl md:text-4xl text-[#F2ECE1]">
                Six Decades of London Underground History
              </h2>
              <p className="text-sm text-[#B4AA9B] leading-relaxed">
                Opened in 1960 beneath a Swiss restaurant run by Armin “Sweety” Lötscher, St Moritz
                became London’s sanctuary for punk, ska, beat, and rock-and-roll—home for over forty
                years to Gaz’s Rockin’ Blues and Blow Up.
              </p>
              <a
                href="/history-of-st-moritz"
                onClick={(e) => go(e, '/history-of-st-moritz')}
                className="inline-flex items-center gap-2 text-sm text-[#C8A252] hover:underline"
              >
                <span>Read the Full St Moritz Story</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {HERITAGE_TIMELINE.map((item) => (
                <div key={item.year} className="bg-[#09090A] border border-[#F2ECE1]/10 p-6 space-y-2">
                  <span className="text-xs font-mono text-[#C8A252] tabular-nums">{item.year}</span>
                  <h3 className="font-display text-xl text-[#F2ECE1]">{item.title}</h3>
                  <p className="text-xs text-[#B4AA9B] leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Press Coverage & Verified Guest Voices */}
      <section className="py-16 md:py-24 max-w-6xl mx-auto px-6 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-mono tracking-widest uppercase text-[#C8A252]">
                Documented Press Coverage
              </p>
              <h2 className="font-display text-3xl text-[#F2ECE1]">
                Recognised Across London’s Cultural Press
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PRESS_COVERAGE.map((item) => (
                <div key={item.publication} className="bg-[#121113] border border-[#F2ECE1]/10 p-5 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-xl text-[#F2ECE1]">{item.publication}</span>
                    <span className="text-xs text-[#C8A252]">{item.context}</span>
                  </div>
                  <p className="text-xs text-[#B4AA9B] leading-relaxed">{item.excerpt}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 bg-[#121113] border border-[#C8A252]/25 p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#C8A252]">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Verified Google Reviews &amp; Hours</span>
              </div>
              <h3 className="font-display text-2xl text-[#F2ECE1]">Guest Reviews &amp; Visiting</h3>
              <p className="text-xs text-[#B4AA9B] leading-relaxed">
                We never publish fabricated star ratings. Read live verified guest feedback directly
                on Google Business Profile, and review current event-led hours below.
              </p>
            </div>

            <div className="space-y-2 border-t border-[#F2ECE1]/10 pt-4 text-xs">
              <div className="flex items-center justify-between text-[#B4AA9B]">
                <span>Programme Status</span>
                <span className="text-[#F2ECE1]">Curated Relaunch</span>
              </div>
              <div className="flex items-center justify-between text-[#B4AA9B]">
                <span>Dress Code</span>
                <span className="text-[#F2ECE1]">Smart Evening</span>
              </div>
              <div className="flex items-center justify-between text-[#B4AA9B]">
                <span>Admission</span>
                <span className="text-[#F2ECE1]">Public &amp; Members</span>
              </div>
            </div>

            <div className="space-y-2">
              <a
                href="https://www.google.com/search?q=St+Moritz+Soho+159+Wardour+Street+London+reviews"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center border border-[#C8A252]/50 hover:border-[#C8A252] py-2.5 text-xs font-medium text-[#F2ECE1] transition-colors"
              >
                View Verified Google Reviews
              </a>
              <a
                href="https://www.instagram.com/stmoritzsoho/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversion('instagram_click', '/')}
                className="flex items-center justify-center gap-2 w-full bg-[#1A1719] hover:bg-[#242023] py-2.5 text-xs text-[#B4AA9B] hover:text-[#F2ECE1] transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 text-[#C8A252]" aria-hidden="true" />
                <span>Follow {settings.instagramHandle || '@stmoritzsoho'}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Opening Hours, Weekly Suggestions & Booking Form */}
      <section className="py-16 md:py-24 bg-[#121113] border-t border-[#F2ECE1]/10">
        <div className="max-w-6xl mx-auto px-6 space-y-12">
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#F2ECE1]/10 pb-4">
              <div className="space-y-1.5">
                <p className="text-xs font-mono uppercase tracking-widest text-[#C8A252]">
                  Monday – Sunday · Suggested Weekly Rhythm
                </p>
                <h2 className="font-display text-3xl text-[#F2ECE1]">
                  Every Night of the Week — Including Sunday Cocktail Bar Open Late
                </h2>
              </div>
              <a
                href="/cocktails-and-drinks-menu"
                onClick={(e) => go(e, '/cocktails-and-drinks-menu')}
                className="text-xs text-[#C8A252] hover:underline whitespace-nowrap shrink-0"
              >
                Explore Drinks &amp; Cocktails →
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {WEEKLY_SUGGESTIONS.map((item) => (
                <div
                  key={item.day}
                  className={`p-5 border flex flex-col justify-between space-y-3 ${
                    item.featuredLate
                      ? 'bg-[#1A1215] border-[#C8A252]/50 sm:col-span-2 lg:col-span-2'
                      : 'bg-[#09090A] border-[#F2ECE1]/10'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#C8A252]">
                      <span>{item.day}</span>
                      {item.featuredLate && <span>Open Late</span>}
                    </div>
                    <h3 className="font-display text-xl text-[#F2ECE1]">{item.concept}</h3>
                    <p className="text-xs text-[#B4AA9B] leading-relaxed">{item.vibe}</p>
                  </div>
                  <a
                    href={item.linkPath}
                    onClick={(e) => go(e, item.linkPath)}
                    className="text-xs font-medium text-[#C8A252] hover:underline pt-1"
                  >
                    {item.linkLabel} →
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#C8A252]">
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Hours &amp; Admission</span>
                </div>
                <h3 className="font-display text-3xl text-[#F2ECE1]">Weekly Hours Guide</h3>
                <p className="text-xs text-[#B4AA9B] leading-relaxed">{settings.hoursStatusNote}</p>
              </div>

              <div className="divide-y divide-[#F2ECE1]/10 border-y border-[#F2ECE1]/10">
                {settings.openingHours.map((row) => (
                  <div key={row.day} className="py-3 flex items-baseline justify-between gap-4 text-xs">
                    <span className="font-medium text-[#F2ECE1]">{row.day}</span>
                    <div className="text-right">
                      <p className="text-[#F2ECE1]">{row.hours}</p>
                      {row.note && <p className="text-[#B4AA9B]/80">{row.note}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <BookingForm settings={settings} currentPath="/" />
            </div>
          </div>
        </div>
      </section>

      {/* 10. Google Maps Directions & Soho Transit */}
      <LocationSection settings={settings} currentPath="/" />
    </div>
  );
};
