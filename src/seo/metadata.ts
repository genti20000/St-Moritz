import { DEFAULT_VENUE_SETTINGS, FAQ_ITEMS, INITIAL_EVENTS, VENUE_IMAGES } from '../data/venueData';
import type { PageOverride, VenueEvent } from '../types/venue';

export interface RouteMetaConfig {
  slug: string;
  title: string;
  description: string;
  h1: string;
  breadcrumbName: string;
  parentSlug?: string;
  parentName?: string;
  ogImage: string;
  noindex?: boolean;
}

export const SITE_BASE_URL = 'https://www.stmoritzsoho.co.uk';

export const ROUTE_META_MAP: Record<string, RouteMetaConfig> = {
  '/': {
    slug: '/',
    title: 'St Moritz Soho — London’s Legendary Underground Nightclub & Live Music Venue',
    description:
      'Discover St Moritz Soho at 159 Wardour Street, London W1F 8WL. Established 1960: live music, vinyl DJs, late-night cocktails, membership, and private hire.',
    h1: 'St Moritz Soho — London’s Legendary Underground Nightclub',
    breadcrumbName: 'Home',
    ogImage: VENUE_IMAGES.heroBasement,
  },
  '/whats-on': {
    slug: '/whats-on',
    title: 'What’s On | Live Music & Club Nights at St Moritz Soho',
    description:
      'Upcoming live music, vinyl DJ residencies, and late-night club events at St Moritz Soho, 159 Wardour Street, London W1F 8WL. Book tables or join the guest list.',
    h1: 'What’s On at St Moritz Soho',
    breadcrumbName: 'What’s On',
    ogImage: VENUE_IMAGES.liveStage,
  },
  '/live-music': {
    slug: '/live-music',
    title: 'Live Music Soho | Rhythm, Blues, Soul & Jazz at St Moritz',
    description:
      'Experience intimate live music in Soho beneath 159 Wardour Street. Carrying forward six decades of London blues, jazz, punk, and soul heritage.',
    h1: 'Live Music in Soho Beneath Wardour Street',
    breadcrumbName: 'Live Music',
    ogImage: VENUE_IMAGES.liveStage,
  },
  '/djs-and-club-nights': {
    slug: '/djs-and-club-nights',
    title: 'DJs & Club Nights | Underground Nightclub in Soho, London',
    description:
      'From 45s vinyl selectors to Mala Vida Latin and R&B nights—explore St Moritz Soho’s underground club programme at 159 Wardour Street.',
    h1: 'DJs & Underground Club Nights in Soho',
    breadcrumbName: 'DJs & Club Nights',
    ogImage: VENUE_IMAGES.djVinyl,
  },
  '/late-night-bar-soho': {
    slug: '/late-night-bar-soho',
    title: 'Late-Night Bar Soho | Cocktails & Table Service on Wardour Street',
    description:
      'A discreet subterranean late-night bar in Soho. Signature cocktails, champagne by the glass, and velvet banquette table service at 159 Wardour Street.',
    h1: 'Late-Night Bar in the Heart of Soho',
    breadcrumbName: 'Late-Night Bar Soho',
    ogImage: VENUE_IMAGES.cocktails,
  },
  '/cocktails-and-drinks-menu': {
    slug: '/cocktails-and-drinks-menu',
    title: 'Cocktails & Drinks Menu | St Moritz Soho, Wardour Street',
    description:
      'Explore St Moritz Soho’s signature cocktails, classic serves, Champagne by the glass and bottle, single malts, and late-night bar snacks with transparent pricing.',
    h1: 'Cocktails, Champagne & Drinks Menu',
    breadcrumbName: 'Cocktails & Drinks Menu',
    ogImage: VENUE_IMAGES.cocktails,
  },
  '/private-hire': {
    slug: '/private-hire',
    title: 'Private Hire Soho | Exclusive Nightclub & Party Venue Hire',
    description:
      'Hire London’s legendary Soho basement venue for private celebrations, wrap parties, product launches, and corporate events at 159 Wardour Street.',
    h1: 'Private Hire at St Moritz Soho',
    breadcrumbName: 'Private Hire',
    ogImage: VENUE_IMAGES.privateLounge,
  },
  '/birthday-parties': {
    slug: '/birthday-parties',
    title: 'Birthday Party Venues Soho | Velvet Booths & Private Hire',
    description:
      'Celebrate milestone birthdays in Soho with private velvet banquettes, bottle service, or full basement buyouts at St Moritz, 159 Wardour Street.',
    h1: 'Birthday Parties at St Moritz Soho',
    breadcrumbName: 'Birthday Parties',
    parentSlug: '/private-hire',
    parentName: 'Private Hire',
    ogImage: VENUE_IMAGES.privateLounge,
  },
  '/corporate-events': {
    slug: '/corporate-events',
    title: 'Corporate Event Venues Soho | Film Wraps & Brand Launches',
    description:
      'Host film wrap drinks, agency socials, and private showcases in an authentic Soho music institution steps from Wardour Street post-production houses.',
    h1: 'Corporate Events & Brand Receptions in Soho',
    breadcrumbName: 'Corporate Events',
    parentSlug: '/private-hire',
    parentName: 'Private Hire',
    ogImage: VENUE_IMAGES.heroBasement,
  },
  '/christmas-parties': {
    slug: '/christmas-parties',
    title: 'Christmas Party Venues Soho | Festive Private Hire & Group Tables',
    description:
      'Book your Christmas party in Soho. Live bands, vinyl DJs, champagne packages, and exclusive late-night hire at 159 Wardour Street.',
    h1: 'Christmas Parties in Soho',
    breadcrumbName: 'Christmas Parties',
    parentSlug: '/private-hire',
    parentName: 'Private Hire',
    ogImage: VENUE_IMAGES.privateLounge,
  },
  '/post-theatre-drinks': {
    slug: '/post-theatre-drinks',
    title: 'Post-Theatre Drinks Soho | Late-Night Cocktails Near Shaftesbury Ave',
    description:
      'Minutes from Shaftesbury Avenue and West End theatres—descend to 159 Wardour Street for classic cocktails, velvet booths, and live music after the curtain falls.',
    h1: 'Post-Theatre Drinks in Soho',
    breadcrumbName: 'Post-Theatre Drinks',
    parentSlug: '/late-night-bar-soho',
    parentName: 'Late-Night Bar Soho',
    ogImage: VENUE_IMAGES.cocktails,
  },
  '/venue-hire-for-promoters': {
    slug: '/venue-hire-for-promoters',
    title: 'Venue Hire for Promoters Soho | Basement Stage & Twin Turntables',
    description:
      'Independent club nights and live showcases at 159 Wardour Street. Submit a promoter brief with stage, DJ booth, and production specifications.',
    h1: 'Venue Hire for Promoters & Curators',
    breadcrumbName: 'Venue Hire for Promoters',
    parentSlug: '/private-hire',
    parentName: 'Private Hire',
    ogImage: VENUE_IMAGES.djVinyl,
  },
  '/membership': {
    slug: '/membership',
    title: 'Membership | Priority Reservations & Early Event Access at St Moritz Soho',
    description:
      'St Moritz Soho is open to everyone. Apply for Early-Access Membership for priority table reservations and first invitations to curated Soho nights.',
    h1: 'Early-Access Membership at St Moritz Soho',
    breadcrumbName: 'Membership',
    ogImage: VENUE_IMAGES.wardourEntrance,
  },
  '/history-of-st-moritz': {
    slug: '/history-of-st-moritz',
    title: 'History of St Moritz Soho (Est. 1960) | Historic London Music Venue',
    description:
      'From Armin “Sweety” Lötscher’s 1960 alpine sanctuary to Gaz’s Rockin’ Blues, Blow Up, and rock-and-roll folklore at 159 Wardour Street.',
    h1: 'History of St Moritz Soho — Since 1960',
    breadcrumbName: 'History of St Moritz',
    ogImage: VENUE_IMAGES.wardourEntrance,
  },
  '/gallery': {
    slug: '/gallery',
    title: 'Gallery | Inside St Moritz Soho, 159 Wardour Street',
    description:
      'Atmospheric photography of the subterranean main room, live basement stage, vinyl DJ booth, and cocktail bar at St Moritz Soho.',
    h1: 'Inside St Moritz Soho — Venue Gallery',
    breadcrumbName: 'Gallery',
    ogImage: VENUE_IMAGES.heroBasement,
  },
  '/contact-and-directions': {
    slug: '/contact-and-directions',
    title: 'Contact, Directions & Reservations | St Moritz Soho, 159 Wardour Street',
    description:
      'Book a table, send a private-hire enquiry, call +44 20 7734 3324, or get Google Maps directions to St Moritz Soho, 159 Wardour Street, London W1F 8WL.',
    h1: 'Contact, Directions & Reservations',
    breadcrumbName: 'Contact & Directions',
    ogImage: VENUE_IMAGES.wardourEntrance,
  },
  '/faq': {
    slug: '/faq',
    title: 'Frequently Asked Questions | Admission, Dress Code & Location — St Moritz Soho',
    description:
      'Answers on public admission, membership, dress code, Meyhane separation, opening hours, Underground stations, and private hire at St Moritz Soho.',
    h1: 'Frequently Asked Questions',
    breadcrumbName: 'FAQ',
    ogImage: VENUE_IMAGES.wardourEntrance,
  },
  '/admin': {
    slug: '/admin',
    title: 'Management Console | St Moritz Soho',
    description: 'Internal venue management console for St Moritz Soho.',
    h1: 'St Moritz Soho Management Console',
    breadcrumbName: 'Admin',
    ogImage: VENUE_IMAGES.heroBasement,
    noindex: true,
  },
};

export function resolveBaseUrl(appUrl?: string): string {
  if (appUrl && appUrl.startsWith('http')) {
    return appUrl.replace(/\/+$/, '');
  }
  return SITE_BASE_URL;
}

export function getRouteMeta(
  pathname: string,
  baseUrl: string,
  events: VenueEvent[] = INITIAL_EVENTS,
  overrides: Record<string, PageOverride> = {},
): {
  meta: RouteMetaConfig;
  isNotFound: boolean;
  matchedEvent?: VenueEvent;
  jsonLd: Record<string, unknown>[];
} {
  const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');

  // Check individual event page /events/:slug
  if (cleanPath.startsWith('/events/')) {
    const slug = cleanPath.replace('/events/', '');
    const matchedEvent = events.find((e) => e.slug === slug && e.published);
    if (matchedEvent) {
      const meta: RouteMetaConfig = {
        slug: cleanPath,
        title: `${matchedEvent.title} | St Moritz Soho`,
        description: matchedEvent.description.slice(0, 158),
        h1: matchedEvent.title,
        breadcrumbName: matchedEvent.title,
        parentSlug: '/whats-on',
        parentName: 'What’s On',
        ogImage: matchedEvent.imageUrl || VENUE_IMAGES.liveStage,
      };
      const jsonLd = buildJsonLd(cleanPath, baseUrl, meta, matchedEvent);
      return { meta, isNotFound: false, matchedEvent, jsonLd };
    }
    return buildNotFoundResult(cleanPath, baseUrl);
  }

  const baseMeta = ROUTE_META_MAP[cleanPath];
  if (!baseMeta) {
    return buildNotFoundResult(cleanPath, baseUrl);
  }

  const override = overrides[cleanPath];
  const mergedMeta: RouteMetaConfig = override
    ? {
        ...baseMeta,
        title: override.seoTitle || baseMeta.title,
        description: override.seoDescription || baseMeta.description,
        h1: override.heroHeadline || baseMeta.h1,
      }
    : baseMeta;

  const jsonLd = mergedMeta.noindex ? [] : buildJsonLd(cleanPath, baseUrl, mergedMeta);
  return { meta: mergedMeta, isNotFound: false, jsonLd };
}

function buildNotFoundResult(cleanPath: string, baseUrl: string) {
  const meta: RouteMetaConfig = {
    slug: cleanPath,
    title: 'Page Not Found (404) | St Moritz Soho',
    description: 'The page you requested could not be found at St Moritz Soho, 159 Wardour Street.',
    h1: '404 — Room Not Found',
    breadcrumbName: '404',
    ogImage: VENUE_IMAGES.wardourEntrance,
    noindex: true,
  };
  return { meta, isNotFound: true, jsonLd: [] };
}

function buildJsonLd(
  cleanPath: string,
  baseUrl: string,
  meta: RouteMetaConfig,
  matchedEvent?: VenueEvent,
): Record<string, unknown>[] {
  const schemas: Record<string, unknown>[] = [];

  const canonicalUrl = `${baseUrl}${cleanPath === '/' ? '' : cleanPath}`;

  // Organization + NightClub / LocalBusiness (only verified facts—never fabricate aggregateRating or unverified hours)
  if (cleanPath === '/' || cleanPath === '/contact-and-directions' || cleanPath === '/history-of-st-moritz') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': ['NightClub', 'LocalBusiness', 'MusicVenue'],
      '@id': `${baseUrl}/#venue`,
      name: DEFAULT_VENUE_SETTINGS.venueName,
      url: baseUrl,
      telephone: DEFAULT_VENUE_SETTINGS.telephone,
      image: `${baseUrl}${VENUE_IMAGES.heroBasement}`,
      foundingDate: '1960',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '159 Wardour Street',
        addressLocality: 'Soho, London',
        addressRegion: 'Greater London',
        postalCode: 'W1F 8WL',
        addressCountry: 'GB',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 51.5146,
        longitude: -0.1338,
      },
      sameAs: ['https://www.instagram.com/stmoritzsoho/'],
      description:
        'Historic London underground nightclub, live music venue, and late-night cocktail bar beneath 159 Wardour Street in Soho, established in 1960.',
    });

    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': `${baseUrl}/#organization`,
      name: 'St Moritz Soho',
      url: baseUrl,
      foundingDate: '1960',
      sameAs: ['https://www.instagram.com/stmoritzsoho/'],
    });
  }

  if (cleanPath === '/') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${baseUrl}/#website`,
      url: baseUrl,
      name: 'St Moritz Soho',
      publisher: { '@id': `${baseUrl}/#organization` },
    });
  }

  // BreadcrumbList
  const breadcrumbItems: Array<Record<string, unknown>> = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: baseUrl,
    },
  ];
  if (cleanPath !== '/') {
    if (meta.parentSlug && meta.parentName) {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: meta.parentName,
        item: `${baseUrl}${meta.parentSlug}`,
      });
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 3,
        name: meta.breadcrumbName,
        item: canonicalUrl,
      });
    } else {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: meta.breadcrumbName,
        item: canonicalUrl,
      });
    }
  }
  schemas.push({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems,
  });

  // Event / MusicEvent JSON-LD for individual event pages
  if (matchedEvent) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': matchedEvent.category === 'live-music' ? 'MusicEvent' : 'Event',
      name: matchedEvent.title,
      startDate: `${matchedEvent.date}T${matchedEvent.startTime}:00+00:00`,
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      eventStatus: 'https://schema.org/EventScheduled',
      location: {
        '@type': 'Place',
        name: 'St Moritz Soho',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '159 Wardour Street',
          addressLocality: 'Soho, London',
          postalCode: 'W1F 8WL',
          addressCountry: 'GB',
        },
      },
      image: [`${baseUrl}${matchedEvent.imageUrl}`],
      description: matchedEvent.description,
      performer: {
        '@type': 'MusicGroup',
        name: matchedEvent.performers,
      },
      organizer: {
        '@type': 'Organization',
        name: 'St Moritz Soho',
        url: baseUrl,
      },
    });
  }

  // FAQPage JSON-LD
  if (cleanPath === '/faq') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });
  }

  return schemas;
}

export function renderHeadTagsHtml(
  pathname: string,
  baseUrl: string,
  events: VenueEvent[] = INITIAL_EVENTS,
  overrides: Record<string, PageOverride> = {},
): string {
  const { meta, isNotFound } = getRouteMeta(pathname, baseUrl, events, overrides);
  const { jsonLd } = getRouteMeta(pathname, baseUrl, events, overrides);
  const canonicalUrl = `${baseUrl}${pathname === '/' ? '' : pathname.replace(/\/+$/, '')}`;
  const ogImageUrl = meta.ogImage.startsWith('http') ? meta.ogImage : `${baseUrl}${meta.ogImage}`;

  const esc = (str: string) =>
    str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const lines: string[] = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    meta.noindex || isNotFound
      ? `<meta name="robots" content="noindex, nofollow" />`
      : `<meta name="robots" content="index, follow" />`,
    !isNotFound && !meta.noindex ? `<link rel="canonical" href="${esc(canonicalUrl)}" />` : '',
    `<meta property="og:type" content="${pathname.startsWith('/events/') ? 'article' : 'website'}" />`,
    `<meta property="og:site_name" content="St Moritz Soho" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${esc(canonicalUrl)}" />`,
    `<meta property="og:image" content="${esc(ogImageUrl)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${esc(ogImageUrl)}" />`,
  ];

  for (const schema of jsonLd) {
    lines.push(`<script type="application/ld+json">${JSON.stringify(schema)}</script>`);
  }

  return lines.filter(Boolean).join('\n    ');
}
