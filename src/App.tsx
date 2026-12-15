import React, { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Layout } from './components/Layout';
import {
  DEFAULT_VENUE_SETTINGS,
  INITIAL_DRINKS,
  INITIAL_EVENTS,
  INITIAL_GALLERY,
  INITIAL_REDIRECTS,
} from './data/venueData';
import {
  fetchPageOverrides,
  fetchPublicDrinks,
  fetchPublicEvents,
  fetchPublicGallery,
  fetchVenueSettings,
} from './lib/venueService';
import {
  CareersPage,
  ContactDirectionsPage,
  FaqPage,
  GalleryPage,
  HIRE_PAGE_CONFIGS,
  HireLandingPage,
  HistoryPage,
  MemberAccessPage,
  MembershipPage,
  NotFoundPage,
  PrivacyPage,
  RequestTablePage,
} from './pages/HireAndClubPages';
import { HomePage } from './pages/HomePage';
import {
  DjClubNightsPage,
  DrinksMenuPage,
  EventDetailPage,
  LateNightBarPage,
  LiveMusicPage,
  PostTheatrePage,
  WhatsOnPage,
} from './pages/ProgrammePages';
import { getRouteMeta } from './seo/metadata';
import type { DrinkItem, GalleryPhoto, PageOverride, VenueEvent, VenueSettings } from './types/venue';

const LazyAdminDashboard = lazy(() =>
  import('./pages/AdminDashboard').then((m) => ({ default: m.AdminDashboard })),
);

export interface AppProps {
  initialPath?: string;
  initialEvents?: VenueEvent[];
  initialDrinks?: DrinkItem[];
  initialGallery?: GalleryPhoto[];
  initialSettings?: VenueSettings;
  initialOverrides?: Record<string, PageOverride>;
}

export default function App({
  initialPath,
  initialEvents = INITIAL_EVENTS,
  initialDrinks = INITIAL_DRINKS,
  initialGallery = INITIAL_GALLERY,
  initialSettings = DEFAULT_VENUE_SETTINGS,
  initialOverrides = {},
}: AppProps) {
  const [pathname, setPathname] = useState<string>(() => {
    if (initialPath) return initialPath;
    if (typeof window !== 'undefined') return window.location.pathname || '/';
    return '/';
  });

  const [events, setEvents] = useState<VenueEvent[]>(initialEvents);
  const [drinks, setDrinks] = useState<DrinkItem[]>(initialDrinks);
  const [gallery, setGallery] = useState<GalleryPhoto[]>(initialGallery);
  const [settings, setSettings] = useState<VenueSettings>(initialSettings);
  const [overrides, setOverrides] = useState<Record<string, PageOverride>>(initialOverrides);

  const refreshPublicData = useCallback(async () => {
    const [ev, dr, gal, set, ov] = await Promise.all([
      fetchPublicEvents(),
      fetchPublicDrinks(),
      fetchPublicGallery(),
      fetchVenueSettings(),
      fetchPageOverrides(),
    ]);
    setEvents(ev);
    setDrinks(dr);
    setGallery(gal);
    setSettings(set);
    setOverrides(ov);
  }, []);

  useEffect(() => {
    refreshPublicData();
  }, [refreshPublicData]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onPop = () => {
      setPathname(window.location.pathname || '/');
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const cleanPath = useMemo(() => {
    const base = pathname.split('?')[0];
    return base === '/' ? '/' : base.replace(/\/+$/, '');
  }, [pathname]);

  const navigate = useCallback((to: string) => {
    if (typeof window === 'undefined') return;
    const baseTarget = to.split('?')[0] || '/';
    const redirectMatch = INITIAL_REDIRECTS.find((r) => r.active && r.fromPath === baseTarget);
    const resolvedTo = redirectMatch ? redirectMatch.toPath : to;
    window.history.pushState({}, '', resolvedTo);
    setPathname(resolvedTo.split('?')[0] || '/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const routeInfo = useMemo(
    () =>
      getRouteMeta(
        cleanPath,
        typeof window !== 'undefined' ? window.location.origin : 'https://www.stmoritzsoho.co.uk',
        events,
        overrides,
      ),
    [cleanPath, events, overrides],
  );

  // Sync client-side document title, description, and canonical on SPA transitions
  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.title = routeInfo.meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', routeInfo.meta.description);
    const canonEl = document.querySelector('link[rel="canonical"]');
    if (canonEl) {
      const origin = window.location.origin;
      canonEl.setAttribute('href', `${origin}${cleanPath === '/' ? '' : cleanPath}`);
    }
  }, [routeInfo.meta.title, routeInfo.meta.description, cleanPath]);

  const breadcrumbs = useMemo(() => {
    if (
      cleanPath === '/' ||
      routeInfo.isNotFound ||
      cleanPath === '/admin' ||
      cleanPath === '/member/login'
    ) {
      return undefined;
    }
    const items = [{ label: 'Home', path: '/' }];
    if (routeInfo.meta.parentSlug && routeInfo.meta.parentName) {
      items.push({ label: routeInfo.meta.parentName, path: routeInfo.meta.parentSlug });
    }
    items.push({ label: routeInfo.meta.breadcrumbName, path: cleanPath });
    return items;
  }, [cleanPath, routeInfo]);

  const activeOverride = overrides[cleanPath];

  const renderPage = () => {
    if (cleanPath === '/') {
      return (
        <HomePage
          events={events}
          drinks={drinks}
          settings={settings}
          override={activeOverride}
          onNavigate={navigate}
        />
      );
    }
    if (cleanPath === '/whats-on') {
      return (
        <WhatsOnPage
          events={events}
          drinks={drinks}
          settings={settings}
          override={activeOverride}
          onNavigate={navigate}
        />
      );
    }
    if (cleanPath === '/request-a-table') {
      return (
        <RequestTablePage
          settings={settings}
          override={activeOverride}
          onNavigate={navigate}
        />
      );
    }
    if (cleanPath.startsWith('/events/') && routeInfo.matchedEvent) {
      return (
        <EventDetailPage
          event={routeInfo.matchedEvent}
          settings={settings}
          onNavigate={navigate}
        />
      );
    }
    if (cleanPath === '/live-music') {
      return (
        <LiveMusicPage
          events={events}
          drinks={drinks}
          settings={settings}
          override={activeOverride}
          onNavigate={navigate}
        />
      );
    }
    if (cleanPath === '/djs-and-club-nights') {
      return (
        <DjClubNightsPage
          events={events}
          drinks={drinks}
          settings={settings}
          override={activeOverride}
          onNavigate={navigate}
        />
      );
    }
    if (cleanPath === '/late-night-bar-soho') {
      return (
        <LateNightBarPage
          events={events}
          drinks={drinks}
          settings={settings}
          override={activeOverride}
          onNavigate={navigate}
        />
      );
    }
    if (cleanPath === '/cocktails-and-drinks-menu') {
      return (
        <DrinksMenuPage
          events={events}
          drinks={drinks}
          settings={settings}
          override={activeOverride}
          onNavigate={navigate}
        />
      );
    }
    if (cleanPath === '/post-theatre-drinks') {
      return (
        <PostTheatrePage
          events={events}
          drinks={drinks}
          settings={settings}
          override={activeOverride}
          onNavigate={navigate}
        />
      );
    }
    if (HIRE_PAGE_CONFIGS[cleanPath]) {
      return (
        <HireLandingPage
          config={HIRE_PAGE_CONFIGS[cleanPath]}
          settings={settings}
          override={activeOverride}
          onNavigate={navigate}
        />
      );
    }
    if (cleanPath === '/membership') {
      return <MembershipPage settings={settings} override={activeOverride} onNavigate={navigate} />;
    }
    if (cleanPath === '/member/login') {
      return <MemberAccessPage onNavigate={navigate} />;
    }
    if (cleanPath === '/careers') {
      return <CareersPage onNavigate={navigate} />;
    }
    if (cleanPath === '/privacy') {
      return <PrivacyPage onNavigate={navigate} />;
    }
    if (cleanPath === '/history-of-st-moritz') {
      return <HistoryPage override={activeOverride} onNavigate={navigate} />;
    }
    if (cleanPath === '/gallery') {
      return <GalleryPage gallery={gallery} override={activeOverride} onNavigate={navigate} />;
    }
    if (cleanPath === '/contact-and-directions') {
      return (
        <ContactDirectionsPage
          settings={settings}
          override={activeOverride}
          onNavigate={navigate}
        />
      );
    }
    if (cleanPath === '/faq') {
      return <FaqPage override={activeOverride} onNavigate={navigate} />;
    }
    if (cleanPath === '/admin') {
      if (typeof window === 'undefined') {
        return (
          <div className="max-w-4xl mx-auto px-6 py-24 text-center text-sm text-[#B4AA9B]">
            Loading management console...
          </div>
        );
      }
      return (
        <Suspense
          fallback={
            <div className="max-w-4xl mx-auto px-6 py-24 text-center text-sm text-[#B4AA9B]">
              Loading management console...
            </div>
          }
        >
          <LazyAdminDashboard onPublicDataChanged={refreshPublicData} />
        </Suspense>
      );
    }
    return <NotFoundPage onNavigate={navigate} />;
  };

  return (
    <ErrorBoundary>
      <Layout
        currentPath={cleanPath}
        onNavigate={navigate}
        settings={settings}
        breadcrumbs={breadcrumbs}
      >
        {renderPage()}
      </Layout>
    </ErrorBoundary>
  );
}
