import React, { useState } from 'react';
import { ArrowRight, Check, HelpCircle, ShieldCheck } from 'lucide-react';
import { BookingForm } from '../components/BookingForm';
import { LocationSection } from '../components/LocationSection';
import { EditorialPhotoFrame, VenueImage } from '../components/VenueImage';
import {
  CURATED_EDITORIAL_GALLERY,
  CURATED_EDITORIAL_IMAGES,
  FAQ_ITEMS,
  HERITAGE_ARTIST_PORTRAITS,
  HERITAGE_CHAPTERS,
} from '../data/venueData';
import { getConsentPreference } from '../lib/analytics';
import type { EnquiryType, GalleryCategory, GalleryPhoto, PageOverride, VenueSettings } from '../types/venue';

interface HirePageConfig {
  path: string;
  eyebrow: string;
  defaultH1: string;
  lead: string;
  enquiryType: EnquiryType;
  motifVariant: 'lounge' | 'hero' | 'stage' | 'wardour';
  highlights: Array<{ title: string; detail: string }>;
}

export const RequestTablePage: React.FC<{
  settings: VenueSettings;
  override?: PageOverride;
  onNavigate: (path: string) => void;
}> = ({ settings, override, onNavigate }) => {
  const params =
    typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const initialEvent = params?.get('event') || '';

  return (
    <div className="max-w-5xl mx-auto px-6 py-14 md:py-20 space-y-10">
      <header className="space-y-3 max-w-3xl">
        <p className="text-xs font-mono uppercase tracking-widest text-[#C8A252]">
          Wardour Street · Soho, London W1
        </p>
        <h1 className="font-display text-4xl md:text-5xl text-[#F2ECE1]">
          {override?.heroHeadline || 'Request a Table'}
        </h1>
        <p className="text-base text-[#B4AA9B] leading-relaxed">
          {override?.introCopy ||
            'Request a table for drinks or an announced evening at St Moritz Soho. All bookings are by request and confirmed only once our team replies by email.'}
        </p>
      </header>

      <BookingForm
        mode="table"
        defaultType="Event Reservation"
        defaultEventSlug={initialEvent}
        settings={settings}
        currentPath="/request-a-table"
        onNavigate={onNavigate}
      />

      <div className="bg-[#121113] border border-[#F2ECE1]/10 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#B4AA9B]">
        <p>Planning an exclusive celebration or full-venue gathering instead?</p>
        <a
          href="/private-hire"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/private-hire');
          }}
          className="text-[#C8A252] hover:underline font-medium whitespace-nowrap"
        >
          Switch to Hire the Venue →
        </a>
      </div>
    </div>
  );
};

export const HireLandingPage: React.FC<{
  config: HirePageConfig;
  settings: VenueSettings;
  override?: PageOverride;
  onNavigate: (path: string) => void;
}> = ({ config, settings, override, onNavigate }) => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-14 md:py-20 space-y-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
          <p className="text-xs font-mono uppercase tracking-widest text-[#C8A252]">
            {config.eyebrow}
          </p>
          <h1 className="font-display text-4xl md:text-5xl text-[#F2ECE1]">
            {override?.heroHeadline || config.defaultH1}
          </h1>
          <p className="text-base text-[#B4AA9B] leading-relaxed">
            {override?.introCopy || config.lead}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#hire-form"
              className="bg-[#6E1423] hover:bg-[#8E1B2E] text-[#F2ECE1] px-6 py-3 text-sm font-medium"
            >
              Send Hire Request
            </a>
            <a
              href="/cocktails-and-drinks-menu"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/cocktails-and-drinks-menu');
              }}
              className="border border-[#F2ECE1]/20 hover:border-[#C8A252] text-[#F2ECE1] px-6 py-3 text-sm"
            >
              Bar Programme
            </a>
          </div>
        </div>
        <div className="lg:col-span-6">
          {(() => {
            const visual =
              config.motifVariant === 'stage'
                ? CURATED_EDITORIAL_IMAGES.liveStage
                : config.motifVariant === 'hero'
                  ? CURATED_EDITORIAL_IMAGES.sohoNight
                  : config.motifVariant === 'wardour'
                    ? CURATED_EDITORIAL_IMAGES.djVinyl
                    : CURATED_EDITORIAL_IMAGES.candleLounge;
            return (
              <EditorialPhotoFrame
                src={visual.src}
                alt={visual.alt}
                eyebrow={config.eyebrow}
                caption="Private Events · Soho W1"
                attribution={visual.attribution}
                priority={true}
                className="min-h-[290px] h-full"
              />
            );
          })()}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-[#F2ECE1]/10 pt-10">
        {config.highlights.map((item) => (
          <div key={item.title} className="bg-[#121113] border border-[#F2ECE1]/10 p-6 space-y-2">
            <h2 className="font-display text-2xl text-[#F2ECE1]">{item.title}</h2>
            <p className="text-sm text-[#B4AA9B] leading-relaxed">{item.detail}</p>
          </div>
        ))}
      </div>

      <div id="hire-form">
        <BookingForm
          mode="hire"
          defaultType={config.enquiryType}
          heading={`Enquire About ${config.eyebrow}`}
          subheading="Share your preferred date, start time, and expected guest count. Enquiries are request-only and subject to availability."
          settings={settings}
          currentPath={config.path}
          onNavigate={onNavigate}
        />
      </div>
    </div>
  );
};

export const HIRE_PAGE_CONFIGS: Record<string, HirePageConfig> = {
  '/private-hire': {
    path: '/private-hire',
    eyebrow: 'Hire the Venue · Soho W1',
    defaultH1: 'Hire the Venue at St Moritz Soho',
    lead: 'St Moritz Soho is available for exclusive private hire beneath Wardour Street—ideal for product launches, celebrations, corporate evenings, and intimate gatherings.',
    enquiryType: 'Private Hire',
    motifVariant: 'lounge',
    highlights: [
      {
        title: 'Exclusive Evenings',
        detail: 'Private use of the subterranean room for curated celebrations, launches, and bespoke hospitality.',
      },
      {
        title: 'Tailored Bar Service',
        detail: 'Signature cocktails, mocktails, wines, Champagne, and spirits shaped around your guest list.',
      },
      {
        title: 'Direct Events Planning',
        detail: 'Work directly with our Soho team to coordinate timings, music direction, and reception flow.',
      },
    ],
  },
  '/birthday-parties': {
    path: '/birthday-parties',
    eyebrow: 'Birthday Celebrations',
    defaultH1: 'Birthday Celebrations at St Moritz Soho',
    lead: 'Host a milestone birthday beneath Wardour Street in London W1—with reserved tables or private venue hire tailored to your guests.',
    enquiryType: 'Birthday Party',
    motifVariant: 'lounge',
    highlights: [
      {
        title: 'Private Room or Tables',
        detail: 'Request an intimate table for close friends or enquire about full exclusive evening hire.',
      },
      {
        title: 'Celebratory Pours',
        detail: 'Enjoy Champagne, signature cocktails, and attentive table service throughout your evening.',
      },
      {
        title: 'Central Soho Location',
        detail: 'A discreet West End setting beneath Wardour Street for late-night celebrations.',
      },
    ],
  },
  '/corporate-events': {
    path: '/corporate-events',
    eyebrow: 'Corporate Events',
    defaultH1: 'Corporate Events & Receptions in Soho',
    lead: 'A discreet subterranean setting in London W1 for client hospitality, company celebrations, wrap gatherings, and private brand evenings.',
    enquiryType: 'Corporate Event',
    motifVariant: 'hero',
    highlights: [
      {
        title: 'Discreet Hospitality',
        detail: 'A self-contained Soho room away from street-level footfall for private company evenings.',
      },
      {
        title: 'Bespoke Drinks Planning',
        detail: 'Curated reception serves, cocktails, and non-alcoholic pairings prepared in advance.',
      },
      {
        title: 'Custom Music Direction',
        detail: 'Accommodate ambient vinyl, DJ sets, or live accompaniment tailored to your brief.',
      },
    ],
  },
  '/christmas-parties': {
    path: '/christmas-parties',
    eyebrow: 'Christmas Parties',
    defaultH1: 'Christmas Parties in Soho',
    lead: 'Step away from sterile banqueting halls. Enquire early for festive private hire and seasonal group gatherings at St Moritz Soho.',
    enquiryType: 'Christmas Party',
    motifVariant: 'lounge',
    highlights: [
      {
        title: 'Seasonal Dates',
        detail: 'Request preferred November or December dates early for private hire or group tables.',
      },
      {
        title: 'Warm Subterranean Character',
        detail: 'An established 1960 Soho institution suited to candlelit winter hospitality.',
      },
      {
        title: 'Bespoke Group Briefs',
        detail: 'Share your headcount, timing, and drinks preferences so our team can tailor a proposal.',
      },
    ],
  },
  '/venue-hire-for-promoters': {
    path: '/venue-hire-for-promoters',
    eyebrow: 'Promoters & Curators',
    defaultH1: 'Venue Hire for Promoters & Curators',
    lead: 'Independent live music curators and club promoters are invited to submit programming proposals for evenings beneath Wardour Street.',
    enquiryType: 'Promoter Hire',
    motifVariant: 'stage',
    highlights: [
      {
        title: 'Music-First Culture',
        detail: 'A room rooted in over sixty years of Soho live performance and late-night music.',
      },
      {
        title: 'Programming Proposals',
        detail: 'Share your concept, prospective dates, and artist line-up directly with management.',
      },
      {
        title: 'Flexible Formats',
        detail: 'Suitable for curated showcases, album launches, listening sessions, and late club nights.',
      },
    ],
  },
};

export const MembershipPage: React.FC<{
  settings: VenueSettings;
  override?: PageOverride;
  onNavigate?: (path: string) => void;
}> = ({ settings, override, onNavigate }) => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-14 md:py-20 space-y-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-7 space-y-5 flex flex-col justify-center">
          <p className="text-xs font-mono uppercase tracking-widest text-[#C8A252]">
            Early-Access Membership · Est. 1960
          </p>
          <h1 className="font-display text-4xl md:text-5xl text-[#F2ECE1]">
            {override?.heroHeadline || 'Early-Access Membership'}
          </h1>
          <p className="text-base text-[#B4AA9B] leading-relaxed">
            {override?.introCopy ||
              'St Moritz Soho is open to everyone. Membership is for those who want priority access to our reservations before tables open generally, alongside personal invitations to events announced to members first. It is not a private bar—it is simply the best way to be here.'}
          </p>
        </div>
        <div className="lg:col-span-5">
          <EditorialPhotoFrame
            src={CURATED_EDITORIAL_IMAGES.candleLounge.src}
            alt={CURATED_EDITORIAL_IMAGES.candleLounge.alt}
            eyebrow="First In. Always."
            caption="Early-Access Membership"
            attribution={CURATED_EDITORIAL_IMAGES.candleLounge.attribution}
            priority={true}
            className="min-h-[280px] h-full"
          />
        </div>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-[#F2ECE1]/10 pt-10">
        {[
          {
            title: 'Early Reservations Access',
            body: 'Request your table before reservations open more widely.',
          },
          {
            title: 'Priority Event Invitations',
            body: 'Receive personal invitations to evenings announced to members first.',
          },
          {
            title: 'Discretion as Standard',
            body: 'We do not publish member lists or share your personal details.',
          },
        ].map((item) => (
          <div key={item.title} className="bg-[#121113] border border-[#F2ECE1]/10 p-6 space-y-2">
            <div className="flex items-center gap-2 text-[#C8A252]">
              <Check className="w-4 h-4" aria-hidden="true" />
              <h2 className="font-display text-2xl text-[#F2ECE1]">{item.title}</h2>
            </div>
            <p className="text-sm text-[#B4AA9B] leading-relaxed">{item.body}</p>
          </div>
        ))}
      </section>

      <BookingForm
        mode="general"
        defaultType="Membership Application"
        heading="Apply for Membership"
        subheading="We review every application personally. Tell us a little about yourself and how you heard about St Moritz Soho."
        settings={settings}
        currentPath="/membership"
        onNavigate={onNavigate}
      />
    </div>
  );
};

export const HistoryPage: React.FC<{ override?: PageOverride; onNavigate: (path: string) => void }> = ({
  override,
  onNavigate,
}) => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-14 md:py-20 space-y-14">
      <header className="space-y-4">
        <p className="text-xs font-mono uppercase tracking-widest text-[#C8A252]">
          Est. 1960 · Soho, London W1
        </p>
        <h1 className="font-display text-4xl md:text-5xl text-[#F2ECE1]">
          {override?.heroHeadline || 'Beneath Wardour Street Since 1960'}
        </h1>
        <p className="text-base text-[#B4AA9B] leading-relaxed">
          {override?.introCopy ||
            'For over sixty years, St Moritz Soho has stood at the heart of London’s most storied neighbourhood.'}
        </p>
      </header>

      <EditorialPhotoFrame
        src={CURATED_EDITORIAL_IMAGES.sohoNight.src}
        alt={CURATED_EDITORIAL_IMAGES.sohoNight.alt}
        eyebrow="Est. 1960 · Over 60 Years in Soho"
        caption="A Discreet Venue. A Living Legacy."
        attribution={CURATED_EDITORIAL_IMAGES.sohoNight.attribution}
        priority={true}
        className="min-h-[260px] sm:min-h-[320px]"
      />

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {HERITAGE_CHAPTERS.map((entry) => (
          <div key={entry.era} className="bg-[#121113] border border-[#F2ECE1]/10 p-6 md:p-8 space-y-2">
            <span className="text-xs font-mono text-[#C8A252]">{entry.era}</span>
            <h2 className="font-display text-2xl md:text-3xl text-[#F2ECE1]">{entry.title}</h2>
            <p className="text-sm text-[#B4AA9B] leading-relaxed">{entry.body}</p>
          </div>
        ))}
      </section>

      <section className="space-y-6 border-t border-[#F2ECE1]/10 pt-10">
        <div className="space-y-1.5">
          <p className="text-xs font-mono uppercase tracking-widest text-[#C8A252]">
            Stage Alumni &amp; Regulars
          </p>
          <h2 className="font-display text-3xl text-[#F2ECE1]">
            Famous Faces of St Moritz Soho
          </h2>
          <p className="text-sm text-[#B4AA9B] max-w-2xl leading-relaxed">
            Archival live concert and portrait photographs of musicians and regulars woven into six
            decades beneath Wardour Street.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
          {HERITAGE_ARTIST_PORTRAITS.map((artist) => (
            <figure
              key={artist.id}
              className="bg-[#121113] border border-[#F2ECE1]/10 overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#09090A]">
                <VenueImage
                  src={artist.src}
                  alt={artist.alt}
                  className={`w-full h-full object-cover ${artist.objectPosition || 'object-top'}`}
                />
              </div>
              <figcaption className="p-4 space-y-1 flex-1">
                <p className="text-[11px] font-mono text-[#C8A252]">{artist.era}</p>
                <p className="font-display text-lg text-[#F2ECE1] leading-snug">{artist.name}</p>
                <p className="text-xs text-[#B4AA9B]">{artist.role}</p>
                <p className="text-[10px] font-mono text-[#B4AA9B]/75 pt-1">{artist.attribution}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap gap-3 pt-2">
        <a
          href="/whats-on"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/whats-on');
          }}
          className="inline-flex items-center gap-2 bg-[#6E1423] hover:bg-[#8E1B2E] text-[#F2ECE1] px-6 py-3 text-sm font-medium"
        >
          <span>View What’s On</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </a>
        <a
          href="/request-a-table"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/request-a-table');
          }}
          className="border border-[#F2ECE1]/20 hover:border-[#C8A252] text-[#F2ECE1] px-6 py-3 text-sm"
        >
          Request a Table
        </a>
      </div>
    </div>
  );
};

export const GalleryPage: React.FC<{
  gallery: GalleryPhoto[];
  override?: PageOverride;
  onNavigate?: (path: string) => void;
}> = ({ gallery, override, onNavigate }) => {
  const categories: Array<'All' | GalleryCategory> = [
    'All',
    'The Room',
    'Live Stage',
    'Bar & Cocktails',
    'Heritage',
  ];
  const [cat, setCat] = useState<'All' | GalleryCategory>('All');
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);

  const combinedGallery: Array<GalleryPhoto & { attribution?: string }> =
    gallery.length > 0
      ? gallery
      : CURATED_EDITORIAL_GALLERY.map((item, idx) => ({
          id: item.id,
          title: item.title,
          category: item.category,
          imageUrl: item.src,
          altText: item.alt,
          caption: item.caption,
          attribution: item.attribution,
          sortOrder: idx + 1,
          published: true,
        }));

  const filtered = cat === 'All' ? combinedGallery : combinedGallery.filter((g) => g.category === cat);

  return (
    <div className="max-w-6xl mx-auto px-6 py-14 md:py-20 space-y-10">
      <header className="space-y-3 max-w-2xl">
        <p className="text-xs font-mono uppercase tracking-widest text-[#C8A252]">
          Wardour Street · Soho W1
        </p>
        <h1 className="font-display text-4xl md:text-5xl text-[#F2ECE1]">
          {override?.heroHeadline || 'Inside St Moritz Soho'}
        </h1>
        <p className="text-base text-[#B4AA9B]">
          {override?.introCopy ||
            'An intimate late-night room beneath Wardour Street, established in 1960.'}
        </p>
      </header>

      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={`px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
              cat === c
                ? 'bg-[#6E1423] text-[#F2ECE1]'
                : 'bg-[#121113] text-[#B4AA9B] border border-[#F2ECE1]/10 hover:text-[#F2ECE1]'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((photo) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setActivePhoto(photo)}
            className="text-left group bg-[#121113] border border-[#F2ECE1]/10 hover:border-[#C8A252]/40 transition-colors overflow-hidden cursor-pointer flex flex-col"
          >
            <div className="aspect-[4/3] overflow-hidden w-full">
              <VenueImage
                src={photo.imageUrl}
                alt={photo.altText}
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
              />
            </div>
            <div className="p-4 space-y-1 flex-1">
              <p className="text-xs font-mono text-[#C8A252]">{photo.category}</p>
              <h2 className="font-display text-xl text-[#F2ECE1]">{photo.title}</h2>
              {photo.caption && <p className="text-xs text-[#B4AA9B]">{photo.caption}</p>}
              {photo.attribution && (
                <p className="text-[10px] font-mono text-[#B4AA9B]/75 pt-1">{photo.attribution}</p>
              )}
            </div>
          </button>
        ))}
      </div>

      {(cat === 'All' || cat === 'Heritage') && (
        <section className="space-y-5 pt-4 border-t border-[#F2ECE1]/10">
          <div className="space-y-1">
            <p className="text-xs font-mono uppercase tracking-widest text-[#C8A252]">
              Heritage &amp; Stage Alumni
            </p>
            <h2 className="font-display text-2xl md:text-3xl text-[#F2ECE1]">
              Musicians &amp; Regulars of St Moritz
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
            {HERITAGE_ARTIST_PORTRAITS.map((artist) => (
              <button
                key={artist.id}
                type="button"
                onClick={() =>
                  setActivePhoto({
                    id: artist.id,
                    title: artist.name,
                    category: 'Heritage',
                    imageUrl: artist.src,
                    altText: artist.alt,
                    caption: `${artist.role} (${artist.era}) · ${artist.attribution}`,
                    sortOrder: 0,
                    published: true,
                  })
                }
                className="text-left group bg-[#121113] border border-[#F2ECE1]/10 hover:border-[#C8A252]/40 transition-colors overflow-hidden cursor-pointer flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden w-full bg-[#09090A]">
                  <VenueImage
                    src={artist.src}
                    alt={artist.alt}
                    className={`w-full h-full object-cover ${artist.objectPosition || 'object-top'} group-hover:scale-[1.03] transition-transform duration-300`}
                  />
                </div>
                <div className="p-4 space-y-1 flex-1">
                  <p className="text-[11px] font-mono text-[#C8A252]">{artist.era}</p>
                  <h3 className="font-display text-lg text-[#F2ECE1] leading-snug">{artist.name}</h3>
                  <p className="text-xs text-[#B4AA9B]">{artist.role}</p>
                  <p className="text-[10px] font-mono text-[#B4AA9B]/75 pt-0.5">{artist.attribution}</p>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {gallery.length === 0 && (
        <div className="bg-[#121113] border border-[#F2ECE1]/10 p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-2xl text-[#F2ECE1]">Curated Soho &amp; Nightlife Imagery</h2>
            <p className="text-xs text-[#B4AA9B] leading-relaxed max-w-2xl">
              Showing curated Creative Commons Soho and nightlife photography above alongside full
              photographer credits. Venue-specific photographs published by management also appear
              here automatically. For private hire walkthroughs, contact our team.
            </p>
          </div>
          <a
            href="/private-hire"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate('/private-hire');
              }
            }}
            className="bg-[#6E1423] hover:bg-[#8E1B2E] text-[#F2ECE1] px-5 py-2.5 text-xs font-medium whitespace-nowrap shrink-0"
          >
            Hire the Venue
          </a>
        </div>
      )}

      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setActivePhoto(null)}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full bg-[#121113] border border-[#C8A252]/30 overflow-hidden"
          >
            <VenueImage
              src={activePhoto.imageUrl}
              alt={activePhoto.altText}
              className="w-full max-h-[70vh] object-contain bg-black"
            />
            <div className="p-5 flex items-center justify-between gap-4">
              <div>
                <p className="font-display text-2xl text-[#F2ECE1]">{activePhoto.title}</p>
                {activePhoto.caption && <p className="text-xs text-[#B4AA9B]">{activePhoto.caption}</p>}
              </div>
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                className="border border-[#F2ECE1]/20 px-4 py-2 text-xs text-[#F2ECE1] hover:border-[#C8A252] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const ContactDirectionsPage: React.FC<{
  settings: VenueSettings;
  override?: PageOverride;
  onNavigate?: (path: string) => void;
}> = ({ settings, override, onNavigate }) => {
  const params =
    typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const initialType = (params?.get('type') as EnquiryType) || 'General Enquiry';
  const initialEvent = params?.get('event') || '';

  return (
    <div>
      <div className="max-w-6xl mx-auto px-6 pt-14 md:pt-20 pb-12 space-y-10">
        <header className="space-y-3 max-w-3xl">
          <p className="text-xs font-mono uppercase tracking-widest text-[#C8A252]">
            Wardour Street · Soho, London W1
          </p>
          <h1 className="font-display text-4xl md:text-5xl text-[#F2ECE1]">
            {override?.heroHeadline || 'Contact & Enquiries'}
          </h1>
          <p className="text-base text-[#B4AA9B]">
            {override?.introCopy ||
              'Submit a table request, private hire brief, membership enquiry, or general question to the St Moritz Soho team.'}
          </p>
        </header>

        <BookingForm
          mode="general"
          defaultType={initialType}
          defaultEventSlug={initialEvent}
          settings={settings}
          currentPath="/contact-and-directions"
          onNavigate={onNavigate}
        />
      </div>

      <LocationSection settings={settings} onNavigate={onNavigate} />
    </div>
  );
};

export const FaqPage: React.FC<{ override?: PageOverride; onNavigate: (path: string) => void }> = ({
  override,
  onNavigate,
}) => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-14 md:py-20 space-y-10">
      <header className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#C8A252]">
          <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Guest Information</span>
        </div>
        <h1 className="font-display text-4xl md:text-5xl text-[#F2ECE1]">
          {override?.heroHeadline || 'Frequently Asked Questions'}
        </h1>
        <p className="text-base text-[#B4AA9B]">
          Key information for planning a visit or private evening at St Moritz Soho.
        </p>
      </header>

      <div className="divide-y divide-[#F2ECE1]/10 border-y border-[#F2ECE1]/10">
        {FAQ_ITEMS.map((item) => (
          <div key={item.question} className="py-6 space-y-2">
            <h2 className="font-display text-2xl text-[#F2ECE1]">{item.question}</h2>
            <p className="text-sm text-[#B4AA9B] leading-relaxed">{item.answer}</p>
          </div>
        ))}
      </div>

      <div className="bg-[#121113] border border-[#F2ECE1]/10 p-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-[#F2ECE1]">Need help with a specific request?</p>
        <a
          href="/contact-and-directions"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/contact-and-directions');
          }}
          className="bg-[#6E1423] hover:bg-[#8E1B2E] text-[#F2ECE1] px-5 py-2.5 text-xs font-medium"
        >
          Send an Enquiry
        </a>
      </div>
    </div>
  );
};

export const PrivacyPage: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  const consentPref = getConsentPreference();

  return (
    <div className="max-w-4xl mx-auto px-6 py-14 md:py-20 space-y-10">
      <header className="space-y-3 border-b border-[#F2ECE1]/10 pb-8">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#C8A252]">
          <ShieldCheck className="w-4 h-4" aria-hidden="true" />
          <span>UK GDPR &amp; PECR Transparency</span>
        </div>
        <h1 className="font-display text-4xl md:text-5xl text-[#F2ECE1]">
          Privacy &amp; Cookie Notice
        </h1>
        <p className="text-sm text-[#B4AA9B] leading-relaxed">
          This notice explains how this website collects, stores, and handles personal data when
          you submit a request or browse St Moritz Soho.
        </p>
      </header>

      <div className="space-y-8 text-sm text-[#B4AA9B] leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-display text-2xl text-[#F2ECE1]">1. Data Submitted Through Forms</h2>
          <p>
            When you submit a Table Request, Hire the Venue brief, Membership Application, or
            General Enquiry, the details you enter—your name, email address, optional telephone
            number, preferred date, preferred arrival time, guest count, message notes, and whether
            you opt into programme updates—are stored securely in Google Cloud Firestore for review
            by authorised St Moritz Soho management.
          </p>
          <p>
            If campaign parameters (such as <code>utm_source</code>, <code>utm_medium</code>, or{' '}
            <code>utm_campaign</code>) or an Instagram/Google referrer were present when you opened
            the site, those attribution labels are held temporarily in your browser{' '}
            <code>sessionStorage</code> (<code>stmoritz_utm_attribution_v1</code>) and attached to
            submitted enquiries.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-2xl text-[#F2ECE1]">2. Why We Use Your Data</h2>
          <p>
            Your enquiry details are used solely to review and respond to your request (or, if you
            explicitly ticked the opt-in box, to send future St Moritz Soho invitations and news).
            Submitting a form sends a request only and does not create an automated payment or
            guaranteed booking.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-2xl text-[#F2ECE1]">
            3. Browser Storage, Cookies &amp; Optional Analytics
          </h2>
          <p>
            We record your privacy choice in <code>localStorage</code> under{' '}
            <code>stmoritz_pecr_consent_v1</code> (either <em>Essential Only</em> or{' '}
            <em>Analytics On</em>). Current setting on this browser:{' '}
            <span className="font-mono text-[#C8A252]">{consentPref}</span>.
          </p>
          <p>
            Optional conversion events (recording form submission type and page path in Firestore{' '}
            <code>analyticsEvents</code>, plus optional Google Analytics 4 / Google Tag Manager
            scripts when configured by the site owner) only run if you select{' '}
            <strong>Accept Analytics</strong>. If you select <strong>Essential Only</strong> or make
            no selection, optional analytics remain disabled.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-2xl text-[#F2ECE1]">4. Management Access &amp; Your Rights</h2>
          <p>
            Submitted enquiries are restricted by Firestore security rules so only authenticated,
            authorised venue administrators can view or update them. Under UK data protection law,
            you may request access to, correction of, or deletion of your submitted details at any
            time by contacting our team via the{' '}
            <a
              href="/contact-and-directions?type=General+Enquiry"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact-and-directions?type=General+Enquiry');
              }}
              className="text-[#C8A252] underline"
            >
              Enquiries page
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
};

export const MemberAccessPage: React.FC<{ onNavigate: (path: string) => void }> = ({
  onNavigate,
}) => {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16 md:py-24 space-y-8">
      <div className="bg-[#121113] border border-[#C8A252]/30 p-8 md:p-10 space-y-5">
        <p className="text-xs font-mono uppercase tracking-widest text-[#C8A252]">
          Member Pathway · St Moritz Soho
        </p>
        <h1 className="font-display text-3xl md:text-4xl text-[#F2ECE1]">Member Access</h1>
        <p className="text-sm text-[#B4AA9B] leading-relaxed">
          Early-Access Membership invitations and priority table requests are coordinated directly
          with the St Moritz Soho team rather than via a public self-service login on this preview
          site.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href="/membership"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/membership');
            }}
            className="bg-[#6E1423] hover:bg-[#8E1B2E] text-[#F2ECE1] px-5 py-3 text-xs font-medium"
          >
            Apply for Early-Access Membership
          </a>
          <a
            href="/request-a-table"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/request-a-table');
            }}
            className="border border-[#F2ECE1]/20 hover:border-[#C8A252] text-[#F2ECE1] px-5 py-3 text-xs"
          >
            Request a Table
          </a>
        </div>
      </div>
    </div>
  );
};

export const CareersPage: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-14 md:py-20 space-y-8">
      <header className="space-y-3">
        <p className="text-xs font-mono uppercase tracking-widest text-[#C8A252]">
          Hospitality · Soho, London W1
        </p>
        <h1 className="font-display text-4xl md:text-5xl text-[#F2ECE1]">Careers at St Moritz Soho</h1>
        <p className="text-base text-[#B4AA9B] leading-relaxed max-w-2xl">
          St Moritz Soho is built on hospitality, craft, and discretion. If you are an experienced
          bartender, host, or floor professional interested in working with our team, please share
          your details via our general enquiry form.
        </p>
      </header>

      <div className="bg-[#121113] border border-[#F2ECE1]/10 p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="font-display text-2xl text-[#F2ECE1]">Register Hospitality Interest</h2>
          <p className="text-xs text-[#B4AA9B]">
            No specific vacancies are advertised publicly at this moment; speculative introductions
            are welcomed.
          </p>
        </div>
        <a
          href="/contact-and-directions?type=General+Enquiry"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/contact-and-directions?type=General+Enquiry');
          }}
          className="bg-[#6E1423] hover:bg-[#8E1B2E] text-[#F2ECE1] px-5 py-3 text-xs font-medium whitespace-nowrap shrink-0"
        >
          Send Introduction
        </a>
      </div>
    </div>
  );
};

export const NotFoundPage: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  return (
    <div className="max-w-3xl mx-auto px-6 py-24 text-center space-y-6">
      <p className="text-xs font-mono uppercase tracking-widest text-[#C8A252]">HTTP 404</p>
      <h1 className="font-display text-4xl md:text-5xl text-[#F2ECE1]">
        This Page Could Not Be Found
      </h1>
      <p className="text-sm text-[#B4AA9B] max-w-md mx-auto leading-relaxed">
        The link may have moved or no longer exists. Explore What’s On or return to St Moritz Soho.
      </p>
      <div className="flex flex-wrap justify-center gap-4 pt-2">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="bg-[#6E1423] hover:bg-[#8E1B2E] text-[#F2ECE1] px-6 py-3 text-sm font-medium"
        >
          Return Home
        </a>
        <a
          href="/request-a-table"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/request-a-table');
          }}
          className="border border-[#F2ECE1]/20 hover:border-[#C8A252] text-[#F2ECE1] px-6 py-3 text-sm"
        >
          Request a Table
        </a>
      </div>
    </div>
  );
};
