import type {
  DrinkCategory,
  DrinkItem,
  GalleryPhoto,
  RedirectRule,
  VenueEvent,
  VenueSettings,
} from '../types/venue';

export const DEFAULT_VENUE_SETTINGS: VenueSettings = {
  venueName: 'St Moritz Soho',
  streetAddress: 'Wardour Street, Soho, London W1',
  telephone: '',
  whatsappNumber: '',
  email: '',
  instagramHandle: '',
  hoursStatusNote:
    'Opening hours are confirmed per announced evening and advance reservation request.',
  openingHours: [],
  dressCode: 'Smart and considered evening attire.',
  admissionPolicy:
    'St Moritz Soho welcomes guests for announced evenings, table requests, and private hire. Early-Access Membership offers priority table requests and invitations.',
};

// Strictly empty unless real, confirmed future events are published by management in Firestore
export const INITIAL_EVENTS: VenueEvent[] = [];

// Verified bar programme categories from stmoritzsoho.co.uk (items & prices added only when published)
export const VERIFIED_DRINK_CATEGORIES: Array<{
  category: DrinkCategory;
  note: string;
}> = [
  {
    category: 'Signature Cocktails',
    note: 'House creations shaped with precision, provenance, and pleasure.',
  },
  {
    category: 'Mocktails',
    note: 'Zero-proof botanical and citrus serves crafted to the same standard.',
  },
  {
    category: 'Wines & Champagne',
    note: 'Considered wines and celebratory bottles for the room and booths.',
  },
  {
    category: 'Spirits & Digestifs',
    note: 'Aged malts, rare pours, and classic digestifs served late.',
  },
];

export const INITIAL_DRINKS: DrinkItem[] = [];

// Strictly empty unless authentic venue photography is uploaded and published by management
export const INITIAL_GALLERY: GalleryPhoto[] = [];

export const INITIAL_REDIRECTS: RedirectRule[] = [
  {
    id: 'red-events-to-whats-on',
    fromPath: '/events',
    toPath: '/whats-on',
    statusCode: 301,
    notes: 'Preserve legacy /events route while keeping /events/:slug active.',
    active: true,
  },
  {
    id: 'red-menu-to-cocktails',
    fromPath: '/menu',
    toPath: '/cocktails-and-drinks-menu',
    statusCode: 301,
    notes: 'Legacy /menu route mapped to cocktails and drinks menu.',
    active: true,
  },
  {
    id: 'red-enquiry-to-contact',
    fromPath: '/enquiry',
    toPath: '/contact-and-directions',
    statusCode: 301,
    notes: 'Legacy /enquiry route mapped to Contact & Enquiries.',
    active: true,
  },
  {
    id: 'red-contact-legacy',
    fromPath: '/contact',
    toPath: '/contact-and-directions',
    statusCode: 301,
    notes: 'Alias /contact redirected permanently.',
    active: true,
  },
  {
    id: 'red-about-to-history',
    fromPath: '/about',
    toPath: '/history-of-st-moritz',
    statusCode: 301,
    notes: 'Legacy /about route mapped to heritage page.',
    active: true,
  },
  {
    id: 'red-history-alias',
    fromPath: '/history',
    toPath: '/history-of-st-moritz',
    statusCode: 301,
    notes: 'Alias /history mapped to History of St Moritz.',
    active: true,
  },
  {
    id: 'red-book-alias',
    fromPath: '/book',
    toPath: '/request-a-table',
    statusCode: 301,
    notes: 'Direct table request alias.',
    active: true,
  },
  {
    id: 'red-privacy-alias',
    fromPath: '/privacy-policy',
    toPath: '/privacy',
    statusCode: 301,
    notes: 'Canonical privacy notice route.',
    active: true,
  },
  {
    id: 'red-admin-login',
    fromPath: '/admin/login',
    toPath: '/admin',
    statusCode: 301,
    notes: 'Legacy /admin/login consolidated into protected /admin console.',
    active: true,
  },
];

// Grounded strictly in verified 1960 heritage statements
export const HERITAGE_CHAPTERS = [
  {
    era: 'Est. 1960',
    title: 'At the Heart of Soho Since 1960',
    body: 'St Moritz Soho has stood beneath Wardour Street in London W1 for more than sixty years—born in an era when Soho was the beating pulse of British culture, artists, writers, and musicians.',
  },
  {
    era: 'Over Six Decades',
    title: 'A Room Apart From the Noise',
    body: 'Through every reinvention London has undergone, St Moritz has remained a constant late-night gathering place—an underground room defined by discretion, warmth, and live music.',
  },
  {
    era: 'Today',
    title: 'Live Music · Cocktails · Late Nights',
    body: 'Welcoming guests beneath Wardour Street for scheduled evenings, early-access membership gatherings, classic and signature cocktails, and private venue hire.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Is St Moritz Soho open to the public or members only?',
    answer:
      'St Moritz Soho is open to everyone. Early-Access Membership is optional and provides priority table request access and personal invitations to announced nights before general release.',
  },
  {
    question: 'How do table requests and private hire enquiries work?',
    answer:
      'All website forms submit a request directly to the St Moritz Soho team. Submitting a request does not confirm a booking—reservations and private hire dates are only confirmed once our team replies by email.',
  },
  {
    question: 'What is the dress code?',
    answer:
      'We encourage smart, considered evening attire suited to a discreet Soho late-night room.',
  },
  {
    question: 'When is St Moritz Soho open?',
    answer:
      'Public opening evenings and hours are confirmed per event on What’s On and upon reservation request.',
  },
  {
    question: 'Where is St Moritz Soho located?',
    answer:
      'St Moritz Soho sits beneath Wardour Street in Soho, London W1. Confirmed reservation and private hire guests receive full arrival guidance directly from our team.',
  },
  {
    question: 'Can we hire the venue for a private celebration or corporate event?',
    answer:
      'Yes. Use our Hire the Venue form to share your preferred date, estimated guest count, and format—whether a private celebration, corporate reception, Christmas gathering, or promoter brief.',
  },
];
