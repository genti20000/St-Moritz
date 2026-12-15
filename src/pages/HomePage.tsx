import React from 'react';
import { ArrowRight, Calendar, GlassWater, Music, Users } from 'lucide-react';
import { EditorialPhotoFrame, VenueImage } from '../components/VenueImage';
import {
  CURATED_EDITORIAL_IMAGES,
  HERITAGE_ARTIST_PORTRAITS,
  HERITAGE_CHAPTERS,
  VERIFIED_DRINK_CATEGORIES,
} from '../data/venueData';
import type { DrinkItem, PageOverride, VenueEvent, VenueSettings } from '../types/venue';

interface HomePageProps {
  events: VenueEvent[];
  drinks: DrinkItem[];
  settings: VenueSettings;
  override?: PageOverride;
  onNavigate: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  events,
  drinks,
  settings,
  override,
  onNavigate,
}) => {
  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const featuredEvents = events.slice(0, 4);

  return (
    <div className="bg-[#09090A]">
      {/* 1. Architectural Hero */}
      <section className="relative border-b border-[#C8A252]/20 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-mono tracking-[0.22em] uppercase text-[#C8A252]">
                Beneath Wardour Street Since 1960
              </p>
              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-normal text-[#F2ECE1] leading-[1.03]">
                {override?.heroHeadline || 'St Moritz Soho'}
              </h1>
              <p className="font-display text-2xl sm:text-3xl text-[#C8A252] italic font-normal">
                Live Music · Cocktails · Late Nights
              </p>
              <p className="text-sm md:text-base text-[#B4AA9B] max-w-xl leading-relaxed pt-1">
                {override?.heroSubcopy ||
                  'At the heart of London’s most storied neighbourhood for over sixty years—a discreet Soho room shaped for live music, considered cocktails, and unhurried late evenings.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="/whats-on"
                onClick={(e) => go(e, '/whats-on')}
                className="inline-flex items-center gap-2 border border-[#F2ECE1]/25 hover:border-[#C8A252] text-[#F2ECE1] px-6 py-3.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0"
              >
                <span>What’s On</span>
              </a>
              <a
                href="/request-a-table"
                onClick={(e) => go(e, '/request-a-table')}
                className="inline-flex items-center gap-2 bg-[#6E1423] hover:bg-[#8E1B2E] text-[#F2ECE1] px-6 py-3.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0"
              >
                <span>Request a Table</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="/private-hire"
                onClick={(e) => go(e, '/private-hire')}
                className="inline-flex items-center gap-2 border border-[#C8A252]/60 hover:border-[#C8A252] text-[#C8A252] px-6 py-3.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0"
              >
                <span>Hire the Venue</span>
              </a>
            </div>

            <div className="pt-4 border-t border-[#F2ECE1]/10 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#B4AA9B]">
              <span>Open to everyone</span>
              <span aria-hidden="true">·</span>
              <a
                href="/membership"
                onClick={(e) => go(e, '/membership')}
                className="text-[#C8A252] hover:underline"
              >
                Early-Access Membership
              </a>
              <span aria-hidden="true">·</span>
              <span>Soho, London W1</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <EditorialPhotoFrame
              src={CURATED_EDITORIAL_IMAGES.sohoNight.src}
              alt={CURATED_EDITORIAL_IMAGES.sohoNight.alt}
              eyebrow="Est. 1960 · Soho W1"
              caption="Live Music · Cocktails · Late Nights"
              attribution={CURATED_EDITORIAL_IMAGES.sohoNight.attribution}
              priority={true}
              className="min-h-[340px] lg:min-h-[420px]"
            />
          </div>
        </div>
      </section>

      {/* 2. Confirmed Upcoming Nights (strictly real future events, graceful empty state otherwise) */}
      <section className="py-16 md:py-20 max-w-6xl mx-auto px-6 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#F2ECE1]/10 pb-5">
          <div className="space-y-1.5">
            <p className="text-xs font-mono tracking-widest uppercase text-[#C8A252]">Programme</p>
            <h2 className="font-display text-3xl md:text-4xl text-[#F2ECE1]">
              Upcoming Nights
            </h2>
          </div>
          <a
            href="/whats-on"
            onClick={(e) => go(e, '/whats-on')}
            className="inline-flex items-center gap-2 text-sm text-[#C8A252] hover:underline whitespace-nowrap shrink-0"
          >
            <span>View What’s On</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {featuredEvents.length === 0 ? (
          <div className="bg-[#121113] border border-[#C8A252]/20 p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#C8A252]">
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Upcoming Dates Announced Shortly</span>
              </div>
              <h3 className="font-display text-2xl text-[#F2ECE1]">
                A Curated Programme Worth Dressing For
              </h3>
              <p className="text-sm text-[#B4AA9B] leading-relaxed">
                Confirmed public dates are published here as each evening is announced. To register
                for Early-Access Membership invitations, request a table, or enquire about private
                hire, contact our team below.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href="/request-a-table"
                onClick={(e) => go(e, '/request-a-table')}
                className="bg-[#6E1423] hover:bg-[#8E1B2E] text-[#F2ECE1] px-5 py-3 text-xs font-medium whitespace-nowrap"
              >
                Request a Table
              </a>
              <a
                href="/membership"
                onClick={(e) => go(e, '/membership')}
                className="border border-[#F2ECE1]/20 hover:border-[#C8A252] text-[#F2ECE1] px-5 py-3 text-xs whitespace-nowrap"
              >
                Membership
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredEvents.map((ev) => (
              <article
                key={ev.id}
                className="bg-[#121113] border border-[#F2ECE1]/10 hover:border-[#C8A252]/40 transition-colors p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#C8A252] tabular-nums">
                    <span>{ev.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {ev.startTime}–{ev.endTime}
                    </span>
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
                  <p className="text-xs font-medium text-[#F2ECE1]/85">{ev.performers}</p>
                  <p className="text-sm text-[#B4AA9B] line-clamp-2 leading-relaxed">
                    {ev.description}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#F2ECE1]/10 flex items-center justify-between gap-4">
                  <span className="text-xs text-[#B4AA9B]">{ev.priceNote || 'Table requests open'}</span>
                  <a
                    href={`/events/${ev.slug}`}
                    onClick={(e) => go(e, `/events/${ev.slug}`)}
                    className="text-xs font-medium text-[#C8A252] hover:underline whitespace-nowrap shrink-0"
                  >
                    Details &amp; Request →
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* 3. Live Music & The Bar */}
      <section className="py-16 md:py-20 bg-[#121113] border-y border-[#F2ECE1]/10">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-[#09090A] border border-[#F2ECE1]/10 flex flex-col justify-between overflow-hidden">
            <div className="relative aspect-[16/9] overflow-hidden border-b border-[#F2ECE1]/10">
              <VenueImage
                src={CURATED_EDITORIAL_IMAGES.liveStage.src}
                alt={CURATED_EDITORIAL_IMAGES.liveStage.alt}
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#09090A]/80 via-transparent to-transparent"
              />
              <span className="absolute bottom-2.5 right-3 text-[10px] font-mono text-[#B4AA9B]/85">
                {CURATED_EDITORIAL_IMAGES.liveStage.attribution}
              </span>
            </div>
            <div className="p-7 md:p-9 flex-1 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#C8A252]">
                  <Music className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Live Music &amp; Late Nights</span>
                </div>
                <h2 className="font-display text-3xl text-[#F2ECE1]">
                  An Intimate Soho Room
                </h2>
                <p className="text-sm text-[#B4AA9B] leading-relaxed">
                  Designed around close-quarters live music and late-night atmosphere beneath Wardour
                  Street—welcoming performers, selectors, and guests who value character over spectacle.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 pt-2 border-t border-[#F2ECE1]/10 text-xs">
                <a
                  href="/live-music"
                  onClick={(e) => go(e, '/live-music')}
                  className="text-[#C8A252] hover:underline font-medium"
                >
                  Live Music →
                </a>
                <a
                  href="/djs-and-club-nights"
                  onClick={(e) => go(e, '/djs-and-club-nights')}
                  className="text-[#C8A252] hover:underline font-medium"
                >
                  DJs &amp; Club Nights →
                </a>
              </div>
            </div>
          </div>

          <div className="bg-[#09090A] border border-[#F2ECE1]/10 flex flex-col justify-between overflow-hidden">
            <div className="relative aspect-[16/9] overflow-hidden border-b border-[#F2ECE1]/10">
              <VenueImage
                src={CURATED_EDITORIAL_IMAGES.espressoMartini.src}
                alt={CURATED_EDITORIAL_IMAGES.espressoMartini.alt}
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#09090A]/80 via-transparent to-transparent"
              />
              <span className="absolute bottom-2.5 right-3 text-[10px] font-mono text-[#B4AA9B]/85">
                {CURATED_EDITORIAL_IMAGES.espressoMartini.attribution}
              </span>
            </div>
            <div className="p-7 md:p-9 flex-1 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#C8A252]">
                  <GlassWater className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>The Bar Programme</span>
                </div>
                <h2 className="font-display text-3xl text-[#F2ECE1]">
                  Crafted for Precision &amp; Pleasure
                </h2>
                <p className="text-sm text-[#B4AA9B] leading-relaxed">
                  Every pour is considered—from timeless classics to house creations carrying the spirit
                  of Soho.
                </p>
                <div className="grid grid-cols-2 gap-3 pt-2">
                  {VERIFIED_DRINK_CATEGORIES.map((item) => (
                    <div key={item.category} className="border-l border-[#C8A252]/40 pl-3 py-0.5">
                      <p className="text-xs font-medium text-[#F2ECE1]">{item.category}</p>
                    </div>
                  ))}
                </div>
                {drinks.length > 0 && (
                  <p className="text-xs font-mono text-[#C8A252] pt-1">
                    {drinks.length} seasonal pours published on our drinks list.
                  </p>
                )}
              </div>
              <div className="flex flex-wrap gap-4 pt-2 border-t border-[#F2ECE1]/10 text-xs">
                <a
                  href="/cocktails-and-drinks-menu"
                  onClick={(e) => go(e, '/cocktails-and-drinks-menu')}
                  className="text-[#C8A252] hover:underline font-medium"
                >
                  View Bar Programme →
                </a>
                <a
                  href="/late-night-bar-soho"
                  onClick={(e) => go(e, '/late-night-bar-soho')}
                  className="text-[#C8A252] hover:underline font-medium"
                >
                  Late-Night Bar →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Private Hire & Heritage */}
      <section className="py-16 md:py-20 max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#C8A252]">
            <Users className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Private Events &amp; Gatherings</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl text-[#F2ECE1]">
            Hire St Moritz Soho
          </h2>
          <p className="text-sm text-[#B4AA9B] leading-relaxed">
            Available for exclusive venue hire, milestone celebrations, corporate evenings, product
            launches, and curated music nights beneath Wardour Street.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href="/private-hire"
              onClick={(e) => go(e, '/private-hire')}
              className="bg-[#6E1423] hover:bg-[#8E1B2E] text-[#F2ECE1] px-5 py-3 text-xs font-medium whitespace-nowrap"
            >
              Hire the Venue
            </a>
            <a
              href="/request-a-table"
              onClick={(e) => go(e, '/request-a-table')}
              className="border border-[#F2ECE1]/20 hover:border-[#C8A252] text-[#F2ECE1] px-5 py-3 text-xs whitespace-nowrap"
            >
              Request a Table
            </a>
          </div>
          <div className="pt-4 border-t border-[#F2ECE1]/10 space-y-2 text-xs text-[#B4AA9B]">
            <p className="text-[#F2ECE1] font-medium">Hours &amp; Dress</p>
            <p>{settings.hoursStatusNote}</p>
            <p>{settings.dressCode}</p>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between gap-4 border-b border-[#F2ECE1]/10 pb-3">
            <p className="text-xs font-mono uppercase tracking-widest text-[#C8A252]">
              Heritage Since 1960
            </p>
            <a
              href="/history-of-st-moritz"
              onClick={(e) => go(e, '/history-of-st-moritz')}
              className="text-xs text-[#C8A252] hover:underline"
            >
              Read Our Story →
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {HERITAGE_CHAPTERS.map((chapter) => (
              <div key={chapter.era} className="bg-[#121113] border border-[#F2ECE1]/10 p-5 space-y-1.5">
                <span className="text-[11px] font-mono text-[#C8A252]">{chapter.era}</span>
                <h3 className="font-display text-xl text-[#F2ECE1]">{chapter.title}</h3>
                <p className="text-xs text-[#B4AA9B] leading-relaxed">{chapter.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-12 pt-6 border-t border-[#F2ECE1]/10 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-[#C8A252]">
                Archive &amp; Stage Alumni
              </p>
              <h3 className="font-display text-2xl md:text-3xl text-[#F2ECE1]">
                Icons Beneath Wardour Street
              </h3>
            </div>
            <p className="text-xs text-[#B4AA9B]">
              Performance &amp; portrait archive of musicians and regulars from St Moritz’s story.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {HERITAGE_ARTIST_PORTRAITS.map((artist) => (
              <a
                key={artist.id}
                href="/history-of-st-moritz"
                onClick={(e) => go(e, '/history-of-st-moritz')}
                className="group bg-[#121113] border border-[#F2ECE1]/10 hover:border-[#C8A252]/40 transition-colors overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#09090A]">
                  <VenueImage
                    src={artist.src}
                    alt={artist.alt}
                    className={`w-full h-full object-cover ${artist.objectPosition || 'object-top'} grayscale-[25%] group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-300`}
                  />
                </div>
                <div className="p-3.5 space-y-0.5 flex-1">
                  <p className="font-display text-base text-[#F2ECE1] leading-snug">{artist.name}</p>
                  <p className="text-[11px] text-[#C8A252]">{artist.role}</p>
                  <p className="text-[10px] font-mono text-[#B4AA9B]/70 pt-0.5">{artist.attribution}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
