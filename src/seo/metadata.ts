import {
  CURATED_EDITORIAL_IMAGES,
  DEFAULT_VENUE_SETTINGS,
  FAQ_ITEMS,
  INITIAL_EVENTS,
} from '../data/venueData.ts';
import type { PageOverride, VenueEvent } from '../types/venue.ts';

export interface RouteMetaConfig {
  slug: string;
  title: string;
  description: string;
  h1: string;
  breadcrumbName: string;
  parentSlug?: string;
  parentName?: string;
  ogImage?: string;
  noindex?: boolean;
}

export const SITE_BASE_URL = 'https://www.stmoritzsoho.co.uk';

export const ROUTE_META_MAP: Record<string, RouteMetaConfig> = {
  '/': {
    slug: '/',
    title: 'St Moritz Soho — Beneath Wardour Street Since 1960',
    description:
      'St Moritz Soho beneath Wardour Street in Soho, London W1. Established 1960: live music, cocktails, late nights, membership, table requests, and private hire.',
    h1: 'St Moritz Soho',
    breadcrumbName: 'Home',
    ogImage: CURATED_EDITORIAL_IMAGES.sohoNight.src,
  },
  '/whats-on': {
    slug: '/whats-on',
    title: 'What’s On | St Moritz Soho, Wardour Street',
    description:
      'Confirmed upcoming evenings at St Moritz Soho beneath Wardour Street, London W1. Request a table or enquire about forthcoming live music and club nights.',
    h1: 'What’s On at St Moritz Soho',
    breadcrumbName: 'What’s On',
  },
  '/request-a-table': {
    slug: '/request-a-table',
    title: 'Request a Table | St Moritz Soho, Wardour Street W1',
    description:
      'Submit a table request for drinks, live music, or late-night evenings at St Moritz Soho beneath Wardour Street, London W1.',
    h1: 'Request a Table at St Moritz Soho',
    breadcrumbName: 'Request a Table',
  },
  '/live-music': {
    slug: '/live-music',
    title: 'Live Music Soho | St Moritz Soho, Wardour Street',
    description:
      'Six decades of live music beneath Wardour Street in Soho, London W1. View confirmed live evenings or submit a booking or artist brief.',
    h1: 'Live Music Beneath Wardour Street',
    breadcrumbName: 'Live Music',
    ogImage: CURATED_EDITORIAL_IMAGES.liveStage.src,
  },
  '/djs-and-club-nights': {
    slug: '/djs-and-club-nights',
    title: 'DJs & Club Nights | St Moritz Soho, London W1',
    description:
      'Late-night club sessions and vinyl-led evenings beneath Wardour Street in Soho. Explore confirmed dates or request a table.',
    h1: 'DJs & Late-Night Club Culture in Soho',
    breadcrumbName: 'DJs & Club Nights',
    ogImage: CURATED_EDITORIAL_IMAGES.djDeck.src,
  },
  '/late-night-bar-soho': {
    slug: '/late-night-bar-soho',
    title: 'Late-Night Bar Soho | Cocktails & Table Requests — St Moritz Soho',
    description:
      'A discreet subterranean bar beneath Wardour Street, Soho W1. Signature cocktails, mocktails, wines, Champagne, and late-night hospitality.',
    h1: 'Late-Night Bar Beneath Wardour Street',
    breadcrumbName: 'Late-Night Bar Soho',
    ogImage: CURATED_EDITORIAL_IMAGES.spiritsGlass.src,
  },
  '/cocktails-and-drinks-menu': {
    slug: '/cocktails-and-drinks-menu',
    title: 'Cocktails & Drinks | St Moritz Soho, London W1',
    description:
      'Our bar programme is built around precision, provenance, and pleasure: signature cocktails, mocktails, wines & Champagne, spirits, and digestifs.',
    h1: 'Cocktails & Drinks Programme',
    breadcrumbName: 'Cocktails & Drinks',
    ogImage: CURATED_EDITORIAL_IMAGES.espressoMartini.src,
  },
  '/private-hire': {
    slug: '/private-hire',
    title: 'Hire the Venue | Private Events at St Moritz Soho, London W1',
    description:
      'Enquire about hiring St Moritz Soho beneath Wardour Street for private celebrations, product launches, corporate evenings, and intimate gatherings.',
    h1: 'Hire the Venue at St Moritz Soho',
    breadcrumbName: 'Hire the Venue',
    ogImage: CURATED_EDITORIAL_IMAGES.candleLounge.src,
  },
  '/birthday-parties': {
    slug: '/birthday-parties',
    title: 'Birthday Parties | Private Celebrations at St Moritz Soho',
    description:
      'Host a birthday celebration beneath Wardour Street in Soho, London W1. Submit a private hire or group table request.',
    h1: 'Birthday Celebrations at St Moritz Soho',
    breadcrumbName: 'Birthday Parties',
    parentSlug: '/private-hire',
    parentName: 'Hire the Venue',
  },
  '/corporate-events': {
    slug: '/corporate-events',
    title: 'Corporate Events & Receptions | St Moritz Soho, London W1',
    description:
      'Private hospitality beneath Wardour Street for company gatherings, wrap evenings, and bespoke receptions in Soho.',
    h1: 'Corporate Events at St Moritz Soho',
    breadcrumbName: 'Corporate Events',
    parentSlug: '/private-hire',
    parentName: 'Hire the Venue',
  },
  '/christmas-parties': {
    slug: '/christmas-parties',
    title: 'Christmas Parties | Festive Hire at St Moritz Soho',
    description:
      'Enquire about festive group hospitality and exclusive hire dates at St Moritz Soho beneath Wardour Street, London W1.',
    h1: 'Christmas Parties at St Moritz Soho',
    breadcrumbName: 'Christmas Parties',
    parentSlug: '/private-hire',
    parentName: 'Hire the Venue',
  },
  '/post-theatre-drinks': {
    slug: '/post-theatre-drinks',
    title: 'Post-Theatre Drinks Soho | St Moritz Soho, Wardour Street',
    description:
      'A calm late-night refuge in Soho W1 for cocktails, Champagne, and conversation after the curtain falls.',
    h1: 'Post-Theatre Drinks in Soho',
    breadcrumbName: 'Post-Theatre Drinks',
    parentSlug: '/late-night-bar-soho',
    parentName: 'Late-Night Bar Soho',
  },
  '/venue-hire-for-promoters': {
    slug: '/venue-hire-for-promoters',
    title: 'Venue Hire for Promoters & Curators | St Moritz Soho',
    description:
      'Independent club nights and live music proposals at St Moritz Soho beneath Wardour Street. Submit your programming brief to our team.',
    h1: 'Venue Hire for Promoters & Curators',
    breadcrumbName: 'Promoters & Curators',
    parentSlug: '/private-hire',
    parentName: 'Hire the Venue',
  },
  '/membership': {
    slug: '/membership',
    title: 'Early-Access Membership | St Moritz Soho, London W1',
    description:
      'St Moritz Soho is open to everyone. Apply for Early-Access Membership for priority table requests and personal event invitations.',
    h1: 'Early-Access Membership',
    breadcrumbName: 'Membership',
  },
  '/history-of-st-moritz': {
    slug: '/history-of-st-moritz',
    title: 'Heritage Since 1960 | History of St Moritz Soho',
    description:
      'Established 1960 beneath Wardour Street in Soho, London W1—more than sixty years of discreet late-night culture and live music heritage.',
    h1: 'Beneath Wardour Street Since 1960',
    breadcrumbName: 'Heritage',
    ogImage: CURATED_EDITORIAL_IMAGES.sohoNight.src,
  },
  '/gallery': {
    slug: '/gallery',
    title: 'Inside the Room | St Moritz Soho Gallery',
    description:
      'Visual archive and room photography from St Moritz Soho beneath Wardour Street, London W1.',
    h1: 'Inside St Moritz Soho',
    breadcrumbName: 'Gallery',
    ogImage: CURATED_EDITORIAL_IMAGES.candleLounge.src,
  },
  '/contact-and-directions': {
    slug: '/contact-and-directions',
    title: 'Contact & Enquiries | St Moritz Soho, Wardour Street W1',
    description:
      'Send a table request, private hire brief, or general enquiry to the St Moritz Soho team in Soho, London W1.',
    h1: 'Contact & Enquiries',
    breadcrumbName: 'Contact & Enquiries',
  },
  '/faq': {
    slug: '/faq',
    title: 'Frequently Asked Questions | St Moritz Soho',
    description:
      'Answers on public admission, Early-Access Membership, dress code, request-only bookings, and private hire at St Moritz Soho.',
    h1: 'Frequently Asked Questions',
    breadcrumbName: 'FAQ',
  },
  '/careers': {
    slug: '/careers',
    title: 'Careers | Hospitality Enquiries — St Moritz Soho',
    description:
      'Register your interest in hospitality roles with the team at St Moritz Soho in Soho, London W1.',
    h1: 'Careers at St Moritz Soho',
    breadcrumbName: 'Careers',
  },
  '/privacy': {
    slug: '/privacy',
    title: 'Privacy & Cookie Notice | St Moritz Soho',
    description:
      'How St Moritz Soho handles table requests, private hire enquiries, membership applications, and optional PECR analytics consent.',
    h1: 'Privacy & Cookie Notice',
    breadcrumbName: 'Privacy Notice',
  },
  '/member/login': {
    slug: '/member/login',
    title: 'Member Access Information | St Moritz Soho',
    description:
      'Member enquiry and Early-Access Membership information for St Moritz Soho.',
    h1: 'Member Access',
    breadcrumbName: 'Member Access',
    noindex: true,
  },
  '/admin': {
    slug: '/admin',
    title: 'Management Console | St Moritz Soho',
    description: 'Internal venue management console for St Moritz Soho.',
    h1: 'St Moritz Soho Management Console',
    breadcrumbName: 'Admin',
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
  const todayIso = new Date().toISOString().slice(0, 10);

  if (cleanPath.startsWith('/events/')) {
    const slug = cleanPath.replace('/events/', '');
    const matchedEvent = events.find((e) => e.slug === slug && e.published && e.date >= todayIso);
    if (matchedEvent) {
      const meta: RouteMetaConfig = {
        slug: cleanPath,
        title: `${matchedEvent.title} | St Moritz Soho`,
        description: matchedEvent.description.slice(0, 158),
        h1: matchedEvent.title,
        breadcrumbName: matchedEvent.title,
        parentSlug: '/whats-on',
        parentName: 'What’s On',
        ogImage: matchedEvent.imageUrl || undefined,
      };
      const jsonLd = buildJsonLd(cleanPath, baseUrl, meta, matchedEvent);
      return { meta, isNotFound: false, matchedEvent, jsonLd };
    }
    return buildNotFoundResult(cleanPath);
  }

  const baseMeta = ROUTE_META_MAP[cleanPath];
  if (!baseMeta) {
    return buildNotFoundResult(cleanPath);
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

function buildNotFoundResult(cleanPath: string) {
  const meta: RouteMetaConfig = {
    slug: cleanPath,
    title: 'Page Not Found (404) | St Moritz Soho',
    description: 'The requested page could not be found on St Moritz Soho.',
    h1: '404 — Page Not Found',
    breadcrumbName: '404',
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

  if (cleanPath === '/' || cleanPath === '/contact-and-directions' || cleanPath === '/history-of-st-moritz') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': ['NightClub', 'MusicVenue'],
      '@id': `${baseUrl}/#venue`,
      name: DEFAULT_VENUE_SETTINGS.venueName,
      url: baseUrl,
      foundingDate: '1960',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Wardour Street',
        addressLocality: 'Soho, London',
        postalCode: 'W1',
        addressCountry: 'GB',
      },
      description:
        'St Moritz Soho beneath Wardour Street, London W1. Established 1960: live music, cocktails, and late nights.',
    });

    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': `${baseUrl}/#organization`,
      name: 'St Moritz Soho',
      url: baseUrl,
      foundingDate: '1960',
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

  if (matchedEvent) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': matchedEvent.category === 'live-music' ? 'MusicEvent' : 'Event',
      name: matchedEvent.title,
      startDate: `${matchedEvent.date}T${matchedEvent.startTime}:00`,
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      eventStatus: 'https://schema.org/EventScheduled',
      location: {
        '@type': 'Place',
        name: 'St Moritz Soho',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Wardour Street',
          addressLocality: 'Soho, London',
          postalCode: 'W1',
          addressCountry: 'GB',
        },
      },
      ...(matchedEvent.imageUrl
        ? {
            image: [
              matchedEvent.imageUrl.startsWith('http')
                ? matchedEvent.imageUrl
                : `${baseUrl}${matchedEvent.imageUrl}`,
            ],
          }
        : {}),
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
  const { meta, isNotFound, jsonLd } = getRouteMeta(pathname, baseUrl, events, overrides);
  const canonicalUrl = `${baseUrl}${pathname === '/' ? '' : pathname.replace(/\/+$/, '')}`;
  const ogImageUrl = meta.ogImage
    ? meta.ogImage.startsWith('http')
      ? meta.ogImage
      : `${baseUrl}${meta.ogImage}`
    : '';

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
    ogImageUrl ? `<meta property="og:image" content="${esc(ogImageUrl)}" />` : '',
    `<meta name="twitter:card" content="${ogImageUrl ? 'summary_large_image' : 'summary'}" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    ogImageUrl ? `<meta name="twitter:image" content="${esc(ogImageUrl)}" />` : '',
  ];

  for (const schema of jsonLd) {
    lines.push(`<script type="application/ld+json">${JSON.stringify(schema)}</script>`);
  }

  return lines.filter(Boolean).join('\n    ');
}
