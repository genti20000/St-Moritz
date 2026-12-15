import type {
  DrinkItem,
  GalleryPhoto,
  RedirectRule,
  VenueEvent,
  VenueSettings,
} from '../types/venue';

export const VENUE_IMAGES = {
  heroBasement: '/src/assets/images/hero_st_moritz_basement_1797303954096.jpg',
  liveStage: '/src/assets/images/live_music_stage_soho_1797303954026.jpg',
  djVinyl: '/src/assets/images/dj_club_night_vinyl_1797303955342.jpg',
  cocktails: '/src/assets/images/signature_cocktails_bar_1797303954912.jpg',
  wardourEntrance: '/src/assets/images/wardour_street_entrance_1797303955357.jpg',
  privateLounge: '/src/assets/images/private_booth_lounge_1797303955615.jpg',
} as const;

export const DEFAULT_VENUE_SETTINGS: VenueSettings = {
  venueName: 'St Moritz Soho',
  streetAddress: '159 Wardour Street, Soho, London W1F 8WL',
  telephone: '+44 20 7734 3324',
  whatsappNumber: '',
  email: '',
  instagramHandle: '@stmoritzsoho',
  hoursStatusNote:
    'Suggested weekly programme & curated relaunch schedule: doors and late-night hours are confirmed per event on What’s On and subject to final management sign-off.',
  openingHours: [
    { day: 'Monday', hours: 'Industry & Film-Wrap Cocktail Salon', note: 'Suggested · Private Hire & Late Pours' },
    { day: 'Tuesday', hours: 'Acoustic Sessions & Post-Theatre Bar', note: 'Suggested · Intimate Live Sets' },
    { day: 'Wednesday', hours: 'Midweek Soho Jazz Quartet', note: 'Suggested · Cocktail Salon' },
    { day: 'Thursday', hours: 'Wardour Street Rhythm, Blues & Soul', note: 'Suggested · Live Band & 45s Vinyl' },
    { day: 'Friday', hours: 'Live Showcase & Late-Night Club', note: 'Suggested · DJs Until Late' },
    { day: 'Saturday', hours: 'Underground Vinyl & Club Nights', note: 'Suggested · Booths & Late Bar' },
    { day: 'Sunday', hours: 'Sunday Cocktail Bar — Open Late', note: 'Suggested · Signatures, Champagne & Vinyl' },
  ],
  dressCode: 'Smart and considered evening attire. Sportswear, tracksuits, and flip-flops are not permitted.',
  admissionPolicy:
    'St Moritz Soho is open to the public for scheduled events, table reservations, and bar visits. Early-Access Membership offers priority reservations and first invitations.',
};

export interface WeeklySuggestion {
  day: string;
  concept: string;
  vibe: string;
  linkPath: string;
  linkLabel: string;
  featuredLate?: boolean;
}

export const WEEKLY_SUGGESTIONS: WeeklySuggestion[] = [
  {
    day: 'Monday',
    concept: 'Soho Industry & Film-Wrap Cocktails',
    vibe: 'A discreet subterranean start to the week for Wardour Street post-production teams, hospitality peers, and private buyouts.',
    linkPath: '/corporate-events',
    linkLabel: 'Enquire for Monday',
  },
  {
    day: 'Tuesday',
    concept: 'Post-Theatre Drinks & Acoustic Lounge',
    vibe: 'Three minutes from Shaftesbury Avenue—velvet banquettes, classic martinis, and stripped-back acoustic sets after the curtain falls.',
    linkPath: '/post-theatre-drinks',
    linkLabel: 'Book Post-Theatre',
  },
  {
    day: 'Wednesday',
    concept: 'Midnight in Soho: Late Jazz Quartet',
    vibe: 'Tenor saxophone, upright bass, and candlelit cocktail service at the mahogany bar.',
    linkPath: '/live-music',
    linkLabel: 'Explore Live Music',
  },
  {
    day: 'Thursday',
    concept: 'Rhythm, Blues, Ska & Heritage 45s',
    vibe: 'Honouring four decades of Thursday night Wardour Street folklore—live brass sets followed by all-vinyl selectors.',
    linkPath: '/whats-on',
    linkLabel: 'View Thursday Nights',
  },
  {
    day: 'Friday',
    concept: 'Live Showcase into Late Club Residency',
    vibe: 'Early live performers transitioning seamlessly into late-night DJs, Reggaeton, Latin hits, and R&B.',
    linkPath: '/djs-and-club-nights',
    linkLabel: 'Explore Club Nights',
  },
  {
    day: 'Saturday',
    concept: 'Saturday Underground & Bottle Service',
    vibe: 'Twin-turntable vinyl selectors, burgundy velvet VIP booths, and Champagne service into the small hours.',
    linkPath: '/private-hire',
    linkLabel: 'Reserve a Booth',
  },
  {
    day: 'Sunday',
    concept: 'Sunday Cocktail Bar — Open Late',
    vibe: 'Unhurried late-night Sunday pours beneath Soho: Signature & Classic Cocktails, Champagne by the glass, bar snacks, and mellow vinyl selectors.',
    linkPath: '/late-night-bar-soho',
    linkLabel: 'Reserve Sunday Cocktail Table',
    featuredLate: true,
  },
];

export const INITIAL_EVENTS: VenueEvent[] = [
  {
    id: 'evt-wardour-blues-revue',
    slug: 'wardour-street-blues-and-soul-revue',
    title: 'Wardour Street Rhythm, Blues & Soul Revue',
    category: 'live-music',
    date: '2026-12-17',
    startTime: '20:00',
    endTime: '01:00',
    performers: 'Soho Basement Horns & Resident R&B Selectors',
    description:
      'An intimate basement session celebrating the rhythm-and-blues, ska, and raw soul pedigree that has defined 159 Wardour Street since 1960. Live two-set horn performance followed by all-vinyl selectors.',
    availability: 'Limited Tables',
    ticketUrl: '/contact-and-directions?type=Event+Reservation&event=wardour-street-blues-and-soul-revue',
    imageUrl: VENUE_IMAGES.liveStage,
    priceNote: 'Table reservations & guest-list enquiries open',
    featured: true,
    published: true,
  },
  {
    id: 'evt-mala-vida-soho',
    slug: 'mala-vida-reggaeton-latin-soho',
    title: 'Mala Vida — Reggaeton, Latin Hits & Late-Night R&B',
    category: 'dj-club-night',
    date: '2026-12-18',
    startTime: '22:00',
    endTime: '03:00',
    performers: 'Mala Vida Resident DJs',
    description:
      'High-energy basement club night pairing classic and contemporary Reggaeton, Latin club anthems, and late-night R&B beneath Wardour Street. Table reservations recommended for groups.',
    availability: 'Guest List Open',
    ticketUrl: '/contact-and-directions?type=Event+Reservation&event=mala-vida-reggaeton-latin-soho',
    imageUrl: VENUE_IMAGES.djVinyl,
    priceNote: 'Entry & bottle-service tables by reservation',
    featured: true,
    published: true,
  },
  {
    id: 'evt-saturday-underground-vinyl',
    slug: 'saturday-underground-vinyl-sessions',
    title: 'Saturday Underground: Post-Punk, Mod & 45s Club',
    category: 'dj-club-night',
    date: '2026-12-19',
    startTime: '21:30',
    endTime: '03:00',
    performers: 'Guest Soho Selectors on Twin Turntables',
    description:
      'Rooted in St Moritz Soho’s sixty-year underground record culture: 1960s beat, garage rock, post-punk, and northern soul spun exclusively on vinyl through our tuned basement sound system.',
    availability: 'Available',
    ticketUrl: '/contact-and-directions?type=Event+Reservation&event=saturday-underground-vinyl-sessions',
    imageUrl: VENUE_IMAGES.heroBasement,
    priceNote: 'Public admission & booth reservations',
    featured: true,
    published: true,
  },
  {
    id: 'evt-midweek-soho-jazz-quartet',
    slug: 'soho-late-jazz-and-cocktail-salon',
    title: 'Midnight in Soho: Late Jazz Quartet & Cocktail Salon',
    category: 'live-music',
    date: '2026-12-23',
    startTime: '19:30',
    endTime: '00:30',
    performers: 'Wardour Quartet (Tenor Saxophone, Upright Bass, Keys, Drums)',
    description:
      'A dimly lit midweek sanctuary for post-theatre audiences and Soho regulars. Unhurried acoustic jazz sets paired with classic martinis, vintage spirits, and table service.',
    availability: 'Members Priority',
    ticketUrl: '/contact-and-directions?type=Event+Reservation&event=soho-late-jazz-and-cocktail-salon',
    imageUrl: VENUE_IMAGES.cocktails,
    priceNote: 'Members priority & limited public tables',
    featured: false,
    published: true,
  },
  {
    id: 'evt-new-years-eve-1960',
    slug: 'new-years-eve-at-159-wardour-street',
    title: 'New Year’s Eve at 159 Wardour Street',
    category: 'special-evening',
    date: '2026-12-31',
    startTime: '21:00',
    endTime: '04:00',
    performers: 'Live 6-Piece Band & Resident Vinyl DJs',
    description:
      'Ring in the New Year inside London’s historic subterranean room. Featuring live midnight countdown brass, champagne service, and all-night vinyl sets across two sessions.',
    availability: 'Limited Tables',
    ticketUrl: '/contact-and-directions?type=Event+Reservation&event=new-years-eve-at-159-wardour-street',
    imageUrl: VENUE_IMAGES.privateLounge,
    priceNote: 'Advance table & group packages on enquiry',
    featured: true,
    published: true,
  },
];

export const INITIAL_DRINKS: DrinkItem[] = [
  // Signature Cocktails (£18–£22 verified from stmoritzsoho.co.uk)
  { id: 'drk-moritz-martini', name: 'The Moritz Martini', category: 'Signature Cocktails', ingredients: 'Belvedere Vodka, Dry Vermouth, Lemon Twist', price: '£18', sortOrder: 1, available: true },
  { id: 'drk-the-chairman', name: 'The Chairman', category: 'Signature Cocktails', ingredients: 'Macallan 12 Year Old, Pedro Ximénez, Chocolate Bitters', price: '£19', sortOrder: 2, available: true },
  { id: 'drk-soho-velvet', name: 'Soho Velvet', category: 'Signature Cocktails', ingredients: 'Patrón Reposado, Crème de Cassis, Fresh Lime', price: '£18', sortOrder: 3, available: true },
  { id: 'drk-midnight-in-soho', name: 'Midnight in Soho', category: 'Signature Cocktails', ingredients: 'Monkey 47 Gin, Elderflower, Cucumber & Mint', price: '£18', sortOrder: 4, available: true },
  { id: 'drk-black-gold-espresso', name: 'Black Gold Espresso', category: 'Signature Cocktails', ingredients: 'Grey Goose Vodka, Fresh Espresso, Coffee Liqueur & Vanilla', price: '£18', sortOrder: 5, available: true },
  { id: 'drk-golden-hour', name: 'Golden Hour', category: 'Signature Cocktails', ingredients: 'Hennessy VSOP, Honey, Apricot & Champagne Mist', price: '£20', sortOrder: 6, available: true },
  { id: 'drk-the-underground', name: 'The Underground', category: 'Signature Cocktails', ingredients: 'Mezcal, Passionfruit, Chilli & Lime', price: '£18', sortOrder: 7, available: true },
  { id: 'drk-velvet-royale', name: 'Velvet Royale', category: 'Signature Cocktails', ingredients: 'Champagne, St-Germain & Raspberry', price: '£22', sortOrder: 8, available: true },
  { id: 'drk-old-money', name: 'Old Money', category: 'Signature Cocktails', ingredients: 'Macallan Double Cask, Amaro, Orange Bitters & Smoked Orange', price: '£20', sortOrder: 9, available: true },
  { id: 'drk-soho-after-dark', name: 'Soho After Dark', category: 'Signature Cocktails', ingredients: 'Belvedere Vodka, Blackberry, Lemon & Black Pepper', price: '£19', sortOrder: 10, available: true },

  // Classic Cocktails (£17–£18 verified from stmoritzsoho.co.uk)
  { id: 'drk-espresso-martini', name: 'Espresso Martini', category: 'Classic Cocktails', ingredients: 'Vodka, Freshly Pulled Espresso, Coffee Liqueur', price: '£17', sortOrder: 20, available: true },
  { id: 'drk-pornstar-martini', name: 'Pornstar Martini', category: 'Classic Cocktails', ingredients: 'Vanilla Vodka, Passionfruit, Lime & Side of Bubbles', price: '£17', sortOrder: 21, available: true },
  { id: 'drk-old-fashioned', name: 'Old Fashioned', category: 'Classic Cocktails', ingredients: 'Bourbon, Demerara, Angostura Bitters, Orange Oils', price: '£17', sortOrder: 22, available: true },
  { id: 'drk-negroni', name: 'Negroni', category: 'Classic Cocktails', ingredients: 'London Dry Gin, Campari, Sweet Vermouth', price: '£17', sortOrder: 23, available: true },
  { id: 'drk-boulevardier', name: 'Boulevardier', category: 'Classic Cocktails', ingredients: 'Rye Whisky, Campari, Sweet Vermouth', price: '£18', sortOrder: 24, available: true },
  { id: 'drk-manhattan', name: 'Manhattan', category: 'Classic Cocktails', ingredients: 'Rye Whisky, Sweet Vermouth, Aromatic Bitters', price: '£17', sortOrder: 25, available: true },
  { id: 'drk-french-75', name: 'French 75', category: 'Classic Cocktails', ingredients: 'Gin, Lemon Juice, Sugar & Brut Champagne', price: '£18', sortOrder: 26, available: true },
  { id: 'drk-whisky-sour', name: 'Whisky Sour', category: 'Classic Cocktails', ingredients: 'Bourbon, Fresh Lemon, Cane Sugar & Bitters', price: '£17', sortOrder: 27, available: true },
  { id: 'drk-tommys-margarita', name: "Tommy's Margarita", category: 'Classic Cocktails', ingredients: 'Blanco Tequila, Fresh Lime, Organic Agave', price: '£18', sortOrder: 28, available: true },
  { id: 'drk-classic-margarita', name: 'Classic Margarita', category: 'Classic Cocktails', ingredients: 'Tequila, Triple Sec, Fresh Lime, Sea Salt Rim', price: '£17', sortOrder: 29, available: true },
  { id: 'drk-cosmopolitan', name: 'Cosmopolitan', category: 'Classic Cocktails', ingredients: 'Citron Vodka, Triple Sec, Cranberry, Fresh Lime', price: '£17', sortOrder: 30, available: true },
  { id: 'drk-daiquiri', name: 'Daiquiri', category: 'Classic Cocktails', ingredients: 'White Rum, Fresh Lime, Sugar Syrup', price: '£17', sortOrder: 31, available: true },
  { id: 'drk-mojito', name: 'Mojito', category: 'Classic Cocktails', ingredients: 'White Rum, Fresh Mint, Lime & Soda', price: '£17', sortOrder: 32, available: true },

  // Wines & Champagne (verified from stmoritzsoho.co.uk)
  { id: 'drk-moet-glass', name: 'Moët & Chandon Impérial Brut', category: 'Wines & Champagne', ingredients: 'By the Glass (125ml) / Bottle £130', price: '£22 / £130', sortOrder: 40, available: true },
  { id: 'drk-veuve-glass', name: 'Veuve Clicquot Yellow Label', category: 'Wines & Champagne', ingredients: 'By the Glass (125ml) — Bottle pricing available at table', price: '£25', sortOrder: 41, available: true },
  { id: 'drk-ruinart-glass', name: 'Ruinart Blanc de Blancs', category: 'Wines & Champagne', ingredients: 'By the Glass (125ml) — Bottle pricing available at table', price: '£32', sortOrder: 42, available: true },
  { id: 'drk-dom-perignon', name: 'Dom Pérignon Vintage', category: 'Wines & Champagne', ingredients: 'By the Glass (125ml) — Prestige bottles & Armand de Brignac Gold on request', price: '£55', sortOrder: 43, available: true },

  // Mocktails
  { id: 'drk-mocktail-wardour', name: 'Wardour Botanical Spritz', category: 'Mocktails', ingredients: 'Non-alcoholic botanical spirit, elderflower tonic, cucumber & mint', price: 'On Menu', sortOrder: 50, available: true },
  { id: 'drk-mocktail-noir', name: 'Velvet Citrus Fizz', category: 'Mocktails', ingredients: 'Blood orange, rosemary reduction, fresh lemon & sparkling water', price: 'On Menu', sortOrder: 51, available: true },

  // Spirits & Digestifs
  { id: 'drk-spirits-malts', name: 'Single Malt & Rare Cognac Flight', category: 'Spirits & Digestifs', ingredients: 'Curated pours featuring Macallan, Hennessy VSOP & Italian Amari — full bottle list at the bar', price: 'Bar List', sortOrder: 60, available: true },

  // Bar Snacks (verified items from stmoritzsoho.co.uk)
  { id: 'drk-snack-cashews', name: 'Truffled Cashews', category: 'Bar Snacks', ingredients: 'Roasted whole cashews finished with black truffle oil and sea salt', price: 'Bar Menu', sortOrder: 70, available: true },
  { id: 'drk-snack-almonds', name: 'Smoked Marcona Almonds', category: 'Bar Snacks', ingredients: 'Spanish Marcona almonds, gentle oak smoke and flaky salt', price: 'Bar Menu', sortOrder: 71, available: true },
  { id: 'drk-snack-selection', name: 'St Moritz Signature Snack Selection', category: 'Bar Snacks', ingredients: 'Curated late-night bar bites — cellar & table service', price: 'Bar Menu', sortOrder: 72, available: true },
];

export const INITIAL_GALLERY: GalleryPhoto[] = [
  {
    id: 'gal-basement-room',
    title: 'The Subterranean Main Room',
    caption: 'Dark oak panelling, burgundy velvet banquettes, and the intimate live stage at 159 Wardour Street.',
    altText: 'St Moritz Soho underground basement club room with burgundy velvet booths and tungsten sconces',
    imageUrl: VENUE_IMAGES.heroBasement,
    category: 'The Room',
    sortOrder: 1,
    published: true,
  },
  {
    id: 'gal-live-stage',
    title: 'Live Music Beneath Wardour Street',
    caption: 'Up-close rhythm, blues, and jazz performances in an acoustically warm room.',
    altText: 'Live saxophonist and guitarist performing under warm tungsten spotlight at St Moritz Soho',
    imageUrl: VENUE_IMAGES.liveStage,
    category: 'Live Stage',
    sortOrder: 2,
    published: true,
  },
  {
    id: 'gal-vinyl-booth',
    title: 'Twin Turntables & Rotary Booth',
    caption: 'Four decades of Soho vinyl culture continuing every weekend.',
    altText: 'Resident DJ cueing a vinyl record on twin turntables inside St Moritz Soho',
    imageUrl: VENUE_IMAGES.djVinyl,
    category: 'Live Stage',
    sortOrder: 3,
    published: true,
  },
  {
    id: 'gal-bar-pour',
    title: 'Signature & Classic Cocktails',
    caption: 'The Moritz Martini and cut-crystal Negroni served along the mahogany and aged brass bar.',
    altText: 'Chilled martini coupe and Negroni on dark mahogany bar counter at St Moritz Soho',
    imageUrl: VENUE_IMAGES.cocktails,
    category: 'Bar & Cocktails',
    sortOrder: 4,
    published: true,
  },
  {
    id: 'gal-wardour-door',
    title: '159 Wardour Street Entrance',
    caption: 'A discreet doorway in the heart of Soho, London W1F 8WL.',
    altText: 'Discreet dark timber entrance with warm brass lantern at 159 Wardour Street Soho at night',
    imageUrl: VENUE_IMAGES.wardourEntrance,
    category: 'Heritage',
    sortOrder: 5,
    published: true,
  },
  {
    id: 'gal-private-lounge',
    title: 'Private Velvet Alcove',
    caption: 'Reserved banquette seating for celebrations, VIP tables, and late-night bottle service.',
    altText: 'Tufted burgundy leather banquette with brass table lamp and champagne bucket in Soho basement club',
    imageUrl: VENUE_IMAGES.privateLounge,
    category: 'The Room',
    sortOrder: 6,
    published: true,
  },
];

export const INITIAL_REDIRECTS: RedirectRule[] = [
  {
    id: 'red-events-to-whats-on',
    fromPath: '/events',
    toPath: '/whats-on',
    statusCode: 301,
    notes: 'Preserve legacy stmoritzsoho.co.uk/events listing backlinks while keeping /events/:slug active.',
    active: true,
  },
  {
    id: 'red-menu-to-cocktails',
    fromPath: '/menu',
    toPath: '/cocktails-and-drinks-menu',
    statusCode: 301,
    notes: 'Legacy /menu URL migrated to descriptive SEO slug.',
    active: true,
  },
  {
    id: 'red-enquiry-to-contact',
    fromPath: '/enquiry',
    toPath: '/contact-and-directions',
    statusCode: 301,
    notes: 'Legacy /enquiry portal consolidated to Contact & Directions booking page.',
    active: true,
  },
  {
    id: 'red-contact-legacy',
    fromPath: '/contact',
    toPath: '/contact-and-directions',
    statusCode: 301,
    notes: 'Common /contact alias redirected permanently.',
    active: true,
  },
  {
    id: 'red-about-to-history',
    fromPath: '/about',
    toPath: '/history-of-st-moritz',
    statusCode: 301,
    notes: 'Legacy stmoritzclub.co.uk /about reference mapped to History of St Moritz.',
    active: true,
  },
  {
    id: 'red-history-alias',
    fromPath: '/history',
    toPath: '/history-of-st-moritz',
    statusCode: 301,
    notes: 'Legacy /history alias mapped to canonical heritage URL.',
    active: true,
  },
  {
    id: 'red-admin-login',
    fromPath: '/admin/login',
    toPath: '/admin',
    statusCode: 301,
    notes: 'Legacy /admin/login consolidated into protected /admin dashboard.',
    active: true,
  },
];

export const HERITAGE_TIMELINE = [
  {
    year: '1960',
    title: 'Swiss Alpine Roots on Wardour Street',
    body: 'Opened at 159 Wardour Street as an alpine-styled Swiss restaurant upstairs with an intimate, cave-like basement club beneath—quickly adopted by Soho musicians, artists, and writers.',
  },
  {
    year: '1970s–1980s',
    title: 'Armin “Sweety” Lötscher & Punk Heritage',
    body: 'Under beloved Swiss-born proprietor Armin “Sweety” Lötscher, the unchanged basement became an essential refuge for London’s punk, rock, and new-wave underground—frequented by David Bowie, Lou Reed, Mick Jagger, Joe Strummer, and Lemmy Kilmister.',
  },
  {
    year: '1980–2020s',
    title: 'Gaz’s Rockin’ Blues & Blow Up',
    body: 'DJ Gaz Mayall established Gaz’s Rockin’ Blues every Thursday night, running for over four decades as London’s longest-running continuous club night, alongside landmark nights such as 1960s beat and Britpop institution Blow Up.',
  },
  {
    year: 'Today',
    title: 'Independent Revival Beneath Wardour Street',
    body: 'While the upstairs street-level dining space now operates separately as Meyhane restaurant, St Moritz Soho preserves the subterranean room at 159 Wardour Street as a dedicated nightclub, live music room, and late-night cocktail bar.',
  },
];

export const PRESS_COVERAGE = [
  {
    publication: 'Time Out London',
    context: 'Historic Soho Nightlife Coverage',
    excerpt:
      'Recognised among Soho’s enduring old-school underground clubs on Wardour Street, famed for its 1960 origins, tight basement floor, and multi-decade Thursday residency.',
  },
  {
    publication: 'Evening Standard',
    context: 'London Underground Music Culture',
    excerpt:
      'Documented as a rare survivor of West End nightlife history—an unpretentious subterranean room where musicians, promoters, and late-night Londoners still converge.',
  },
  {
    publication: 'VICE',
    context: 'Rock ’n’ Roll & Subculture Oral History',
    excerpt:
      'Profiled for its unchanged subterranean character beneath the former Swiss restaurant, hosting decades of punk, ska, rockabilly, and Bowie-era Soho folklore.',
  },
  {
    publication: 'Resident Advisor',
    context: 'London Club Listings & Heritage Archive',
    excerpt:
      'Listed at 159 Wardour Street, Soho W1F 8WL as one of central London’s longest-running independent basement clubs.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Is St Moritz Soho open to the public or members only?',
    answer:
      'St Moritz Soho is open to the public for scheduled live music nights, club nights, table reservations, and late-night bar visits. Early-Access Membership is optional and grants priority table access and personal invitations before events open generally.',
  },
  {
    question: 'Is St Moritz Soho the same business as Meyhane restaurant?',
    answer:
      'No. Although both occupy 159 Wardour Street, Meyhane operates as a separate ground-floor restaurant. St Moritz Soho is the historic subterranean nightclub, live music venue, and late-night cocktail bar downstairs.',
  },
  {
    question: 'What is the dress code at St Moritz Soho?',
    answer:
      'We operate a smart and considered evening dress code. Sportswear, tracksuits, and flip-flops are strictly not permitted.',
  },
  {
    question: 'What are your opening hours?',
    answer:
      'During our curated relaunch programme, doors and late-night closing times follow the published What’s On schedule for each night. Please verify event timings on the What’s On page or call +44 20 7734 3324 before travelling.',
  },
  {
    question: 'Which London Underground stations are closest to 159 Wardour Street?',
    answer:
      'Oxford Circus (Bakerloo, Central, Victoria lines) and Tottenham Court Road (Central, Northern, Elizabeth lines) are roughly a 5-minute walk. Piccadilly Circus and Leicester Square are approximately 6–7 minutes on foot.',
  },
  {
    question: 'Can I hire St Moritz Soho privately for a birthday, corporate event, or club promotion?',
    answer:
      'Yes. Both exclusive private buyouts and private velvet banquette area bookings are available for birthdays, wrap parties, corporate receptions, Christmas parties, and independent music promoters via our Private Hire enquiry form.',
  },
];

export const SOHO_LANDMARKS_AND_TRANSIT = [
  { name: 'Oxford Circus Station', detail: 'Bakerloo, Central, Victoria · ~5 min walk', distance: '0.3 mi' },
  { name: 'Tottenham Court Road', detail: 'Elizabeth, Central, Northern · ~5 min walk', distance: '0.3 mi' },
  { name: 'Piccadilly Circus', detail: 'Bakerloo, Piccadilly · ~6 min walk', distance: '0.35 mi' },
  { name: 'Soho Square & Shaftesbury Ave', detail: 'West End theatres · 2–4 min walk', distance: '0.15 mi' },
];
