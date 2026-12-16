import type {
  DrinkCategory,
  DrinkItem,
  GalleryCategory,
  GalleryPhoto,
  RedirectRule,
  VenueEvent,
  VenueSettings,
} from '../types/venue.ts';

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

export interface CuratedEditorialImage {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  attribution: string;
  category: GalleryCategory;
}

// Verified public Creative Commons / CC0 internet photography (Soho, London & nightlife editorial mood)
export const CURATED_EDITORIAL_IMAGES: Record<
  | 'sohoNight'
  | 'liveStage'
  | 'djDeck'
  | 'djVinyl'
  | 'candleLounge'
  | 'spiritsGlass'
  | 'espressoMartini'
  | 'amberPour',
  CuratedEditorialImage
> = {
  sohoNight: {
    id: 'ed-soho-night',
    src: 'https://live.staticflickr.com/5614/30945945326_80f99fe807_b.jpg',
    alt: 'Monochrome late-night pedestrian passage in London’s West End and Soho',
    title: 'West End After Dark',
    caption: 'Atmospheric monochrome streetscape in London’s West End and Soho at night.',
    attribution: 'Photo: Giuseppe Milo · CC BY 2.0',
    category: 'Heritage',
  },
  liveStage: {
    id: 'ed-live-stage',
    src: 'https://live.staticflickr.com/7375/12154679614_c69f7011a4_b.jpg',
    alt: 'Musicians performing an intimate live acoustic set in low club lighting',
    title: 'Close-Quarters Live Stage',
    caption: 'Intimate live performance lighting reflecting London’s small-room music heritage.',
    attribution: 'Photo: Pat Dryburgh · CC BY 2.0',
    category: 'Live Stage',
  },
  djDeck: {
    id: 'ed-dj-deck',
    src: 'https://live.staticflickr.com/6012/5980831000_07a3659758_b.jpg',
    alt: 'Illuminated amber and crimson rotary mixer next to a spinning vinyl turntable',
    title: 'After-Hours Selectors',
    caption: 'Warm amber booth meters and vinyl playback built for unhurried late sessions.',
    attribution: 'Photo: Dominick Guzzo · CC BY 2.0',
    category: 'Live Stage',
  },
  djVinyl: {
    id: 'ed-dj-vinyl',
    src: 'https://live.staticflickr.com/8229/8429211498_8f8f88586f_b.jpg',
    alt: 'Direct-drive vinyl turntable bathed in crimson club lighting',
    title: 'Vinyl Club Culture',
    caption: 'Analogue vinyl selections in deep red and obsidian club light.',
    attribution: 'Photo: radargeek · CC BY 2.0',
    category: 'The Room',
  },
  candleLounge: {
    id: 'ed-candle-lounge',
    src: 'https://live.staticflickr.com/3808/11038847483_604775666f_b.jpg',
    alt: 'Candlelit etched glass partition and dark timber bar ledge in West End London',
    title: 'Candlelit Evening Lounge',
    caption: 'Warm candlelight against dark timber and etched glass in central London.',
    attribution: 'Photo: pavlinajane · CC BY-SA 2.0',
    category: 'The Room',
  },
  spiritsGlass: {
    id: 'ed-spirits-glass',
    src: 'https://live.staticflickr.com/5060/5553849058_63a3943021_b.jpg',
    alt: 'Cut-crystal rocks glass over clear ice against a deep black background',
    title: 'Late-Night Pours',
    caption: 'Precision glassware and spirits served late beneath Wardour Street.',
    attribution: 'Photo: Drongowski · CC BY 2.0',
    category: 'Bar & Cocktails',
  },
  espressoMartini: {
    id: 'ed-espresso-martini',
    src: 'https://live.staticflickr.com/4261/35207943440_51cbca785b_b.jpg',
    alt: 'Dark espresso martini cocktail served in a chilled coupe glass',
    title: 'Signature Cocktails',
    caption: 'Classic and house-crafted cocktails poured to order.',
    attribution: 'Photo: Wine Dharma · CC0',
    category: 'Bar & Cocktails',
  },
  amberPour: {
    id: 'ed-amber-pour',
    src: 'https://live.staticflickr.com/7005/6717164671_57cbe5dd95_b.jpg',
    alt: 'Golden wine swirling inside a crystal stemmed glass under warm amber light',
    title: 'Wines & Champagne',
    caption: 'Selected bottles and celebratory pours in warm evening light.',
    attribution: 'Photo: Edsel L · CC BY-SA 2.0',
    category: 'Bar & Cocktails',
  },
};

export const CURATED_EDITORIAL_GALLERY: CuratedEditorialImage[] = [
  CURATED_EDITORIAL_IMAGES.sohoNight,
  CURATED_EDITORIAL_IMAGES.liveStage,
  CURATED_EDITORIAL_IMAGES.djDeck,
  CURATED_EDITORIAL_IMAGES.candleLounge,
  CURATED_EDITORIAL_IMAGES.espressoMartini,
  CURATED_EDITORIAL_IMAGES.spiritsGlass,
  CURATED_EDITORIAL_IMAGES.djVinyl,
  CURATED_EDITORIAL_IMAGES.amberPour,
];

// User-provided concise era summaries
export const HERITAGE_CHAPTERS = [
  {
    era: '1960s',
    title: 'Swiss Roots & ‘The Pit’',
    body: 'Opened in 1960 beneath London’s oldest Swiss restaurant, St Moritz began as a late-night members’ lounge serving Soho until 3:30 AM. By the late 1960s, Swiss proprietor Armin “Sweety” Loetscher turned the cellar—nicknamed “The Pit”—into a lively hub for live music, dancing, and Swiss celebrations.',
  },
  {
    era: '1970s–1980s',
    title: 'Live Stages & After-Hours Soho',
    body: 'Just up the street from the original Marquee Club, its intimate stage hosted early shows by The Kinks, Episode Six, Joe Strummer & The 101ers, and Iron Maiden alongside Lou Reed, U2, and Peter Gabriel. Offstage, the bar became a late-night haunt for rock and punk regulars, including Lemmy Kilmister.',
  },
  {
    era: '1990s',
    title: 'Landmark Club Nights',
    body: 'Gaz’s Rockin’ Blues made St Moritz its permanent Thursday home in 1995, bringing ska, R&B, and reggae legends like Lee “Scratch” Perry to the basement. Alongside it, Blow Up cemented the cellar’s place in 1990s Britpop, soul, and garage club culture.',
  },
  {
    era: 'Today',
    title: 'Wardour Street Underground',
    body: 'More than sixty years on, St Moritz still anchors the basement beneath 159 Wardour Street. Armin’s lifelong friend Ali Aksu carries forward the late-night energy, intimate live feel, and independent spirit of classic Soho.',
  },
];

export interface HeritageArtistPortrait {
  id: string;
  name: string;
  role: string;
  era: string;
  src: string;
  alt: string;
  attribution: string;
  objectPosition?: 'object-top' | 'object-center';
}

// Verified public Creative Commons artist concert & portrait photography
export const HERITAGE_ARTIST_PORTRAITS: HeritageArtistPortrait[] = [
  {
    id: 'artist-ray-davies',
    name: 'Ray Davies (The Kinks)',
    role: 'Early St Moritz stage',
    era: '1970s–1980s',
    src: 'https://live.staticflickr.com/60/186846595_87ce14e012_b.jpg',
    alt: 'Ray Davies of The Kinks singing into a stage microphone in warm stage lighting',
    attribution: 'Photo: ultomatt · CC BY 2.0',
    objectPosition: 'object-top',
  },
  {
    id: 'artist-joe-strummer',
    name: 'Joe Strummer',
    role: 'Joe Strummer & The 101ers',
    era: '1970s–1980s',
    src: 'https://live.staticflickr.com/91/242643388_1be522d7c2_b.jpg',
    alt: 'Joe Strummer smiling with concertgoers after a performance',
    attribution: 'Photo: Anders Ljungberg · CC BY 2.0',
    objectPosition: 'object-top',
  },
  {
    id: 'artist-lemmy',
    name: 'Lemmy Kilmister',
    role: 'After-hours bar regular',
    era: '1970s–1980s',
    src: 'https://live.staticflickr.com/3813/11002796195_f235f43c6b_b.jpg',
    alt: 'Lemmy Kilmister performing live with bass guitar under crimson stage lights in 1982',
    attribution: 'Photo: PSParrot · CC BY 2.0',
    objectPosition: 'object-top',
  },
  {
    id: 'artist-lou-reed',
    name: 'Lou Reed',
    role: 'Live on the St Moritz stage',
    era: '1970s–1980s',
    src: 'https://live.staticflickr.com/5273/5900378749_414bac5e53_b.jpg',
    alt: 'Lou Reed performing with electric guitar against a dark backdrop',
    attribution: 'Photo: Man Alive! · CC BY 2.0',
    objectPosition: 'object-top',
  },
  {
    id: 'artist-iron-maiden',
    name: 'Iron Maiden',
    role: 'Early intimate London shows',
    era: '1970s–1980s',
    src: 'https://live.staticflickr.com/8308/7784676820_c1c031f229_b.jpg',
    alt: 'Iron Maiden performing live in dramatic blue stage lighting',
    attribution: 'Photo: CDOM Photography · CC BY-SA 2.0',
    objectPosition: 'object-center',
  },
  {
    id: 'artist-u2',
    name: 'U2',
    role: 'St Moritz stage alumni',
    era: '1970s–1980s',
    src: 'https://live.staticflickr.com/9/76676872_8312c76522_b.jpg',
    alt: 'U2 performing live on stage beneath overhead spotlights',
    attribution: 'Photo: Matt McGee · CC BY-ND 2.0',
    objectPosition: 'object-center',
  },
  {
    id: 'artist-peter-gabriel',
    name: 'Peter Gabriel',
    role: 'St Moritz stage alumni',
    era: '1970s–1980s',
    src: 'https://live.staticflickr.com/8011/7431710260_06725c6990_b.jpg',
    alt: 'Peter Gabriel singing into a microphone against a dark stage backdrop',
    attribution: 'Photo: DrabikPany · CC BY 2.0',
    objectPosition: 'object-top',
  },
  {
    id: 'artist-lee-perry',
    name: 'Lee “Scratch” Perry',
    role: 'Gaz’s Rockin’ Blues at St Moritz',
    era: '1990s',
    src: 'https://live.staticflickr.com/7253/7430036324_68a26f73ec_b.jpg',
    alt: 'Lee Scratch Perry performing live on stage under deep magenta club light',
    attribution: 'Photo: marianne muegenburg cothern · CC BY-SA 2.0',
    objectPosition: 'object-top',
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
