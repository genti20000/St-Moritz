import React, { useState } from 'react';
import { ArrowRight, Check, HelpCircle, ShieldCheck, Users } from 'lucide-react';
import { BookingForm } from '../components/BookingForm';
import { LocationSection } from '../components/LocationSection';
import { VenueImage } from '../components/VenueImage';
import {
  FAQ_ITEMS,
  HERITAGE_TIMELINE,
  PRESS_COVERAGE,
  VENUE_IMAGES,
} from '../data/venueData';
import type { EnquiryType, GalleryCategory, GalleryPhoto, PageOverride, VenueSettings } from '../types/venue';

interface HirePageConfig {
  path: string;
  eyebrow: string;
  defaultH1: string;
  lead: string;
  enquiryType: EnquiryType;
  image: string;
  imageAlt: string;
  highlights: Array<{ title: string; detail: string }>;
}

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
              Send {config.enquiryType} Brief
            </a>
            <a
              href="/cocktails-and-drinks-menu"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/cocktails-and-drinks-menu');
              }}
              className="border border-[#F2ECE1]/20 hover:border-[#C8A252] text-[#F2ECE1] px-6 py-3 text-sm"
            >
              View Drinks Menu
            </a>
          </div>
        </div>
        <div className="lg:col-span-6 aspect-[16/10] overflow-hidden border border-[#F2ECE1]/10">
          <VenueImage
            src={config.image}
            alt={config.imageAlt}
            priority={true}
            className="w-full h-full object-cover"
          />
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
          defaultType={config.enquiryType}
          heading={`Enquire About ${config.eyebrow}`}
          subheading="Share your preferred date, estimated guest count, and event vision. Note: St Moritz Soho nightclub hire is independent from Meyhane restaurant."
          settings={settings}
          currentPath={config.path}
        />
      </div>
    </div>
  );
};

export const HIRE_PAGE_CONFIGS: Record<string, HirePageConfig> = {
  '/private-hire': {
    path: '/private-hire',
    eyebrow: 'Private Hire Soho',
    defaultH1: 'Private Hire at St Moritz Soho',
    lead: 'Reserve private burgundy velvet banquettes or hire the entire 159 Wardour Street basement nightclub exclusively for milestone parties, industry gatherings, and live music showcases.',
    enquiryType: 'Private Hire',
    image: VENUE_IMAGES.privateLounge,
    imageAlt: 'Private hire banquette lounge inside St Moritz Soho',
    highlights: [
      { title: 'Exclusive Buyouts & Booths', detail: 'Flexible formats from intimate VIP alcove reservations to full basement venue hire with private bar and cloakroom.' },
      { title: 'In-House Stage & Vinyl Booth', detail: 'Equipped for live bands, acoustic sets, speeches, or twin-turntable DJ sets.' },
      { title: 'Tailored Bar Packages', detail: 'Pre-ordered Champagne receptions, signature cocktail tokens, and table bottle service.' },
    ],
  },
  '/birthday-parties': {
    path: '/birthday-parties',
    eyebrow: 'Birthday Parties Soho',
    defaultH1: 'Birthday Parties at St Moritz Soho',
    lead: 'Celebrate in genuine Soho style beneath Wardour Street. Reserve a velvet alcove for close friends or host a private basement party with your own DJs and late-night bar service.',
    enquiryType: 'Birthday Party',
    image: VENUE_IMAGES.privateLounge,
    imageAlt: 'Velvet birthday party booth with champagne service at St Moritz Soho',
    highlights: [
      { title: 'Velvet Booth Packages', detail: 'Dedicated table host, chilled Champagne or spirit bottle service, and priority guest-list entry.' },
      { title: 'Live Music or Club Nights', detail: 'Coincide your celebration with our scheduled Rhythm & Blues, Soul, or Mala Vida club nights.' },
      { title: 'Central Soho Access', detail: 'Five minutes from Oxford Circus and Tottenham Court Road Underground stations.' },
    ],
  },
  '/corporate-events': {
    path: '/corporate-events',
    eyebrow: 'Corporate Events Soho',
    defaultH1: 'Corporate Events & Film Wraps in Soho',
    lead: 'Steps from Wardour Street’s film studios, post-production houses, and creative agencies—St Moritz Soho offers an atmospheric, discreet backdrop for wrap parties, client receptions, and brand launches.',
    enquiryType: 'Corporate Event',
    image: VENUE_IMAGES.heroBasement,
    imageAlt: 'St Moritz Soho main room prepared for corporate reception and film wrap party',
    highlights: [
      { title: 'Film & Agency Heritage', detail: 'Historically frequented by London musicians, writers, and creative directors in the heart of Soho.' },
      { title: 'Turnkey Hospitality', detail: 'Dedicated bar team, signature cocktail menus, bar snacks, and sound engineering support.' },
      { title: 'Discretion Assured', detail: 'Private street-level welcome and self-contained subterranean room away from public passers-by.' },
    ],
  },
  '/christmas-parties': {
    path: '/christmas-parties',
    eyebrow: 'Christmas Parties Soho',
    defaultH1: 'Christmas Parties in Soho',
    lead: 'Avoid sterile hotel ballrooms. Book an authentic Soho basement institution with warm tungsten lighting, burgundy leather booths, Champagne by the glass or bottle, and live bands or vinyl DJs.',
    enquiryType: 'Christmas Party',
    image: VENUE_IMAGES.privateLounge,
    imageAlt: 'Candlelit festive private lounge at St Moritz Soho',
    highlights: [
      { title: 'November & December Dates', detail: 'Early booking recommended for Thursday, Friday, and Saturday festive buyouts or group tables.' },
      { title: 'Live Band & DJ Curation', detail: 'Choose from Soho jazz quartets, R&B horns, or all-vinyl party selectors.' },
      { title: 'Champagne & Cocktails', detail: 'Moët & Chandon, Veuve Clicquot, Ruinart, Dom Pérignon, and seasonal house serves.' },
    ],
  },
  '/venue-hire-for-promoters': {
    path: '/venue-hire-for-promoters',
    eyebrow: 'Promoter & Label Hire',
    defaultH1: 'Venue Hire for Promoters & Curators',
    lead: 'St Moritz Soho welcomes independent club promoters, record labels, and live music curators looking to stage nights in a storied 1960 Wardour Street basement room.',
    enquiryType: 'Promoter Hire',
    image: VENUE_IMAGES.djVinyl,
    imageAlt: 'Twin turntables and rotary mixer in the St Moritz Soho DJ booth',
    highlights: [
      { title: 'Stage & DJ Booth', detail: 'Compact live band stage plus dedicated DJ booth with twin turntables and club PA.' },
      { title: 'Built-In Soho Credibility', detail: 'Decades of rock, punk, ska, and club folklore from Gaz’s Rockin’ Blues to Blow Up.' },
      { title: 'Co-Promoted Calendar Slots', detail: 'Midweek showcase and weekend late-night slots reviewed directly by venue management.' },
    ],
  },
};

export const MembershipPage: React.FC<{
  settings: VenueSettings;
  override?: PageOverride;
}> = ({ settings, override }) => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-14 md:py-20 space-y-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-7 space-y-5 flex flex-col justify-center">
          <p className="text-xs font-mono uppercase tracking-widest text-[#C8A252]">
            Early-Access Membership · Est. 1960
          </p>
          <h1 className="font-display text-4xl md:text-5xl text-[#F2ECE1]">
            {override?.heroHeadline || 'Early-Access Membership at St Moritz Soho'}
          </h1>
          <p className="text-base text-[#B4AA9B] leading-relaxed">
            {override?.introCopy ||
              'St Moritz Soho is open to everyone. Membership is for those who want priority access to our reservations system before tables open generally, alongside personal invitations to curated nights before public release. It is not a closed bar—it is simply the best way to be here.'}
          </p>
        </div>
        <div className="lg:col-span-5 aspect-[3/4] max-h-[420px] overflow-hidden border border-[#F2ECE1]/10">
          <VenueImage
            src={VENUE_IMAGES.wardourEntrance}
            alt="Discreet Wardour Street entrance to St Moritz Soho"
            priority={true}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-[#F2ECE1]/10 pt-10">
        {[
          { title: 'Early Reservations Access', body: 'Book your table before general release—priority access to every date.' },
          { title: 'Priority Event Invitations', body: 'Personal invitations to launch nights, anniversaries, and intimate showcases announced to members first.' },
          { title: 'Guest Privileges & Discretion', body: 'Extend priority access to guests in your party. Member lists and bookings remain strictly confidential.' },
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
        defaultType="Membership Application"
        heading="Apply for Membership"
        subheading="Membership is by selection and subject to an annual fee; places are reviewed on a rolling basis. Please tell us a little about yourself and any referral in the notes below."
        settings={settings}
        currentPath="/membership"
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
          1960–Present · 159 Wardour Street
        </p>
        <h1 className="font-display text-4xl md:text-5xl text-[#F2ECE1]">
          {override?.heroHeadline || 'History of St Moritz Soho — Since 1960'}
        </h1>
        <p className="text-base text-[#B4AA9B] leading-relaxed">
          {override?.introCopy ||
            'An authentic record of one of Soho’s longest-surviving independent music and nightlife institutions.'}
        </p>
      </header>

      <div className="aspect-[16/9] overflow-hidden border border-[#F2ECE1]/10">
        <VenueImage
          src={VENUE_IMAGES.heroBasement}
          alt="Historic underground basement room of St Moritz Soho at 159 Wardour Street"
          priority={true}
          className="w-full h-full object-cover"
        />
      </div>

      <section className="space-y-6">
        {HERITAGE_TIMELINE.map((entry) => (
          <div key={entry.year} className="bg-[#121113] border border-[#F2ECE1]/10 p-6 md:p-8 space-y-2">
            <span className="text-xs font-mono text-[#C8A252] tabular-nums">{entry.year}</span>
            <h2 className="font-display text-2xl md:text-3xl text-[#F2ECE1]">{entry.title}</h2>
            <p className="text-sm text-[#B4AA9B] leading-relaxed">{entry.body}</p>
          </div>
        ))}
      </section>

      <section className="bg-[#121113] border border-[#C8A252]/30 p-6 space-y-3">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#C8A252]">
          <ShieldCheck className="w-4 h-4" aria-hidden="true" />
          <span>Brand Distinction: St Moritz Soho &amp; Meyhane</span>
        </div>
        <p className="text-sm text-[#B4AA9B] leading-relaxed">
          Following recent transitions at 159 Wardour Street, the street-level dining space now
          operates independently as Meyhane restaurant. St Moritz Soho remains the dedicated
          subterranean nightclub, live music venue, and late-night cocktail bar downstairs.
        </p>
      </section>

      <section className="space-y-5">
        <h2 className="font-display text-3xl text-[#F2ECE1]">Press Archive</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PRESS_COVERAGE.map((p) => (
            <div key={p.publication} className="bg-[#121113] border border-[#F2ECE1]/10 p-5 space-y-2">
              <p className="font-display text-xl text-[#F2ECE1]">{p.publication}</p>
              <p className="text-xs text-[#C8A252]">{p.context}</p>
              <p className="text-xs text-[#B4AA9B] leading-relaxed">{p.excerpt}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="pt-2">
        <a
          href="/whats-on"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/whats-on');
          }}
          className="inline-flex items-center gap-2 bg-[#6E1423] hover:bg-[#8E1B2E] text-[#F2ECE1] px-6 py-3 text-sm font-medium"
        >
          <span>Explore Upcoming Nights</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
};

export const GalleryPage: React.FC<{ gallery: GalleryPhoto[]; override?: PageOverride }> = ({
  gallery,
  override,
}) => {
  const categories: Array<'All' | GalleryCategory> = [
    'All',
    'The Room',
    'Live Stage',
    'Bar & Cocktails',
    'Heritage',
  ];
  const [cat, setCat] = useState<'All' | GalleryCategory>('All');
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);

  const filtered = cat === 'All' ? gallery : gallery.filter((g) => g.category === cat);

  return (
    <div className="max-w-6xl mx-auto px-6 py-14 md:py-20 space-y-10">
      <header className="space-y-3 max-w-2xl">
        <p className="text-xs font-mono uppercase tracking-widest text-[#C8A252]">
          159 Wardour Street · Soho
        </p>
        <h1 className="font-display text-4xl md:text-5xl text-[#F2ECE1]">
          {override?.heroHeadline || 'Inside St Moritz Soho — Venue Gallery'}
        </h1>
        <p className="text-base text-[#B4AA9B]">
          {override?.introCopy ||
            'Genuine atmosphere from our subterranean main room, live basement stage, vinyl booth, and mahogany bar.'}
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
            className="text-left group bg-[#121113] border border-[#F2ECE1]/10 hover:border-[#C8A252]/40 transition-colors overflow-hidden cursor-pointer"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <VenueImage
                src={photo.imageUrl}
                alt={photo.altText}
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
              />
            </div>
            <div className="p-4 space-y-1">
              <p className="text-xs font-mono text-[#C8A252]">{photo.category}</p>
              <h2 className="font-display text-xl text-[#F2ECE1]">{photo.title}</h2>
              {photo.caption && <p className="text-xs text-[#B4AA9B]">{photo.caption}</p>}
            </div>
          </button>
        ))}
      </div>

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
}> = ({ settings, override }) => {
  const params =
    typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const initialType = (params?.get('type') as EnquiryType) || 'Event Reservation';
  const initialEvent = params?.get('event') || '';

  return (
    <div>
      <div className="max-w-6xl mx-auto px-6 pt-14 md:pt-20 pb-12 space-y-10">
        <header className="space-y-3 max-w-3xl">
          <p className="text-xs font-mono uppercase tracking-widest text-[#C8A252]">
            159 Wardour Street · Soho, London W1F 8WL
          </p>
          <h1 className="font-display text-4xl md:text-5xl text-[#F2ECE1]">
            {override?.heroHeadline || 'Contact, Directions & Reservations'}
          </h1>
          <p className="text-base text-[#B4AA9B]">
            {override?.introCopy ||
              'Book a table, arrange private hire, or contact our Soho floor desk directly.'}
          </p>
        </header>

        <BookingForm
          defaultType={initialType}
          defaultEventSlug={initialEvent}
          settings={settings}
          currentPath="/contact-and-directions"
        />
      </div>

      <LocationSection settings={settings} currentPath="/contact-and-directions" />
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
          Everything you need to know before descending beneath 159 Wardour Street.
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
        <div className="flex items-center gap-3">
          <Users className="w-5 h-5 text-[#C8A252]" aria-hidden="true" />
          <p className="text-sm text-[#F2ECE1]">Still have a question for our bookings team?</p>
        </div>
        <a
          href="/contact-and-directions"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/contact-and-directions');
          }}
          className="bg-[#6E1423] hover:bg-[#8E1B2E] text-[#F2ECE1] px-5 py-2.5 text-xs font-medium"
        >
          Contact St Moritz Soho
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
        This Room Could Not Be Found
      </h1>
      <p className="text-sm text-[#B4AA9B] max-w-md mx-auto leading-relaxed">
        The page you requested has moved or does not exist. Explore What’s On or return to 159
        Wardour Street.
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
          href="/whats-on"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/whats-on');
          }}
          className="border border-[#F2ECE1]/20 hover:border-[#C8A252] text-[#F2ECE1] px-6 py-3 text-sm"
        >
          Browse What’s On
        </a>
      </div>
    </div>
  );
};
