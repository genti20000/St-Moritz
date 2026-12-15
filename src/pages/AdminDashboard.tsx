import React, { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  BarChart3,
  Calendar,
  CheckCircle2,
  Clock,
  FileEdit,
  GlassWater,
  Image as ImageIcon,
  Inbox,
  LogOut,
  Plus,
  Route,
  Shield,
  Trash2,
} from 'lucide-react';
import { VENUE_IMAGES } from '../data/venueData';
import { auth, logOut, signInWithGoogle } from '../lib/firebase';
import {
  deleteDrinkAdmin,
  deleteEventAdmin,
  deleteGalleryPhotoAdmin,
  deleteRedirectAdmin,
  fetchAllDrinksAdmin,
  fetchAllEventsAdmin,
  fetchAllGalleryAdmin,
  fetchAnalyticsAdmin,
  fetchEnquiriesAdmin,
  fetchPageOverrides,
  fetchRedirectsAdmin,
  fetchVenueSettings,
  saveDrinkAdmin,
  saveEventAdmin,
  saveGalleryPhotoAdmin,
  savePageOverrideAdmin,
  saveRedirectAdmin,
  saveVenueSettingsAdmin,
  seedInitialCatalogueAdmin,
  updateEnquiryStatusAdmin,
} from '../lib/venueService';
import { ROUTE_META_MAP } from '../seo/metadata';
import type {
  AnalyticsRecord,
  DrinkCategory,
  DrinkItem,
  EnquiryStatus,
  EventAvailability,
  EventCategory,
  GalleryCategory,
  GalleryPhoto,
  PageOverride,
  RedirectRule,
  VenueEnquiry,
  VenueEvent,
  VenueSettings,
} from '../types/venue';

type AdminTab =
  | 'overview'
  | 'events'
  | 'enquiries'
  | 'drinks'
  | 'gallery'
  | 'hours'
  | 'seo'
  | 'redirects';

const TABS: Array<{ id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'overview', label: 'Performance & Audit', icon: BarChart3 },
  { id: 'events', label: 'Events', icon: Calendar },
  { id: 'enquiries', label: 'Enquiries', icon: Inbox },
  { id: 'drinks', label: 'Drinks Menu', icon: GlassWater },
  { id: 'gallery', label: 'Gallery', icon: ImageIcon },
  { id: 'hours', label: 'Hours & Contact', icon: Clock },
  { id: 'seo', label: 'Pages & SEO', icon: FileEdit },
  { id: 'redirects', label: 'Redirects', icon: Route },
];

export const AdminDashboard: React.FC<{ onPublicDataChanged: () => void }> = ({
  onPublicDataChanged,
}) => {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');

  const [events, setEvents] = useState<VenueEvent[]>([]);
  const [drinks, setDrinks] = useState<DrinkItem[]>([]);
  const [gallery, setGallery] = useState<GalleryPhoto[]>([]);
  const [enquiries, setEnquiries] = useState<VenueEnquiry[]>([]);
  const [settings, setSettings] = useState<VenueSettings | null>(null);
  const [overrides, setOverrides] = useState<Record<string, PageOverride>>({});
  const [redirects, setRedirects] = useState<RedirectRule[]>([]);
  const [analytics, setAnalytics] = useState<AnalyticsRecord[]>([]);

  // Form states
  const [editingEventId, setEditingEventId] = useState<string | null>(null);
  const [evForm, setEvForm] = useState<Omit<VenueEvent, 'id'>>({
    slug: '',
    title: '',
    category: 'live-music',
    date: '2026-12-26',
    startTime: '20:00',
    endTime: '02:00',
    performers: '',
    description: '',
    availability: 'Available',
    ticketUrl: '',
    imageUrl: VENUE_IMAGES.liveStage,
    priceNote: 'Table reservations & guest-list enquiries open',
    featured: false,
    published: true,
  });

  const [drinkForm, setDrinkForm] = useState<Omit<DrinkItem, 'id'>>({
    name: '',
    category: 'Signature Cocktails',
    ingredients: '',
    price: '£18',
    sortOrder: 10,
    available: true,
  });

  const [photoForm, setPhotoForm] = useState<Omit<GalleryPhoto, 'id'>>({
    title: '',
    caption: '',
    altText: '',
    imageUrl: VENUE_IMAGES.heroBasement,
    category: 'The Room',
    sortOrder: 1,
    published: true,
  });

  const [redirectForm, setRedirectForm] = useState<Omit<RedirectRule, 'id'>>({
    fromPath: '',
    toPath: '',
    statusCode: 301,
    notes: '',
    active: true,
  });

  const [selectedPageSlug, setSelectedPageSlug] = useState<string>('/');
  const [seoForm, setSeoForm] = useState<PageOverride>({
    slug: '/',
    seoTitle: ROUTE_META_MAP['/'].title,
    seoDescription: ROUTE_META_MAP['/'].description,
    heroHeadline: ROUTE_META_MAP['/'].h1,
    heroSubcopy: '',
    introCopy: '',
  });

  useEffect(() => {
    if (!auth) {
      setAuthReady(true);
      return;
    }
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const loadAdminData = useCallback(async () => {
    if (!authReady || !user) return;
    setLoading(true);
    setError('');
    try {
      const [ev, dr, gal, enq, set, ov, red, ana] = await Promise.all([
        fetchAllEventsAdmin(),
        fetchAllDrinksAdmin(),
        fetchAllGalleryAdmin(),
        fetchEnquiriesAdmin(),
        fetchVenueSettings(),
        fetchPageOverrides(),
        fetchRedirectsAdmin(),
        fetchAnalyticsAdmin(),
      ]);
      setEvents(ev);
      setDrinks(dr);
      setGallery(gal);
      setEnquiries(enq);
      setSettings(set);
      setOverrides(ov);
      setRedirects(red);
      setAnalytics(ana);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to load management data. Ensure you are signed in with an authorised admin account.',
      );
    } finally {
      setLoading(false);
    }
  }, [authReady, user]);

  useEffect(() => {
    loadAdminData();
  }, [loadAdminData]);

  useEffect(() => {
    const existing = overrides[selectedPageSlug];
    const base = ROUTE_META_MAP[selectedPageSlug];
    if (existing) {
      setSeoForm(existing);
    } else if (base) {
      setSeoForm({
        slug: selectedPageSlug,
        seoTitle: base.title,
        seoDescription: base.description,
        heroHeadline: base.h1,
        heroSubcopy: '',
        introCopy: '',
      });
    }
  }, [selectedPageSlug, overrides]);

  const flashNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(''), 4000);
  };

  if (!authReady) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-24 text-center text-sm text-[#B4AA9B]">
        Verifying management session...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-md mx-auto px-6 py-24">
        <div className="bg-[#121113] border border-[#C8A252]/30 p-8 space-y-5 text-center">
          <Shield className="w-8 h-8 text-[#C8A252] mx-auto" aria-hidden="true" />
          <div className="space-y-2">
            <h1 className="font-display text-3xl text-[#F2ECE1]">St Moritz Soho Management</h1>
            <p className="text-xs text-[#B4AA9B] leading-relaxed">
              Sign in with an authorised Google account to manage events, drinks, gallery assets,
              opening hours, private-hire enquiries, SEO metadata, and URL redirects.
            </p>
          </div>
          {error && (
            <p className="text-xs text-red-300 bg-red-950/30 border border-red-500/30 p-3">
              {error}
            </p>
          )}
          <button
            type="button"
            onClick={async () => {
              setError('');
              try {
                await signInWithGoogle();
              } catch (e) {
                setError(e instanceof Error ? e.message : 'Google Sign-In failed.');
              }
            }}
            className="w-full bg-[#6E1423] hover:bg-[#8E1B2E] text-[#F2ECE1] py-3 text-sm font-medium transition-colors cursor-pointer"
          >
            Sign In with Google
          </button>
        </div>
      </div>
    );
  }

  const countByType = (type: AnalyticsRecord['eventType']) =>
    analytics.filter((a) => a.eventType === type).length;

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 space-y-8">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#F2ECE1]/10 pb-6">
        <div>
          <p className="text-xs font-mono uppercase tracking-widest text-[#C8A252]">
            Administration Console · Noindex
          </p>
          <h1 className="font-display text-3xl text-[#F2ECE1]">St Moritz Soho Management</h1>
          <p className="text-xs text-[#B4AA9B]">Signed in as {user.email}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={async () => {
              setLoading(true);
              try {
                await seedInitialCatalogueAdmin();
                await loadAdminData();
                onPublicDataChanged();
                flashNotice('Synced baseline events, drinks, gallery, hours, and redirects to Firestore.');
              } catch (e) {
                setError(e instanceof Error ? e.message : 'Seed failed.');
              } finally {
                setLoading(false);
              }
            }}
            className="border border-[#C8A252]/50 hover:border-[#C8A252] text-[#F2ECE1] px-4 py-2 text-xs font-medium cursor-pointer"
          >
            Sync Baseline Catalogue to Database
          </button>
          <button
            type="button"
            onClick={() => logOut()}
            className="inline-flex items-center gap-1.5 border border-[#F2ECE1]/20 hover:border-[#C8A252] px-4 py-2 text-xs text-[#B4AA9B] hover:text-[#F2ECE1] cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {notice && (
        <div className="bg-[#121113] border border-[#C8A252] px-4 py-3 text-xs text-[#F2ECE1] flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#C8A252] shrink-0" aria-hidden="true" />
          <span>{notice}</span>
        </div>
      )}

      {error && (
        <div className="bg-red-950/30 border border-red-500/40 px-4 py-3 text-xs text-red-200">
          {error}
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-[#F2ECE1]/10 pb-3">
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#6E1423] text-[#F2ECE1]'
                  : 'bg-[#121113] text-[#B4AA9B] hover:text-[#F2ECE1] border border-[#F2ECE1]/10'
              }`}
            >
              <Icon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {loading && (
        <p className="text-xs font-mono text-[#C8A252]">Loading live Firestore records...</p>
      )}

      {/* 1. OVERVIEW & AUDIT */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Enquiries Logged', value: enquiries.length },
              { label: 'New / Unread', value: enquiries.filter((e) => e.status === 'New').length },
              { label: 'Events in Database', value: events.length },
              { label: 'Active Redirects', value: redirects.filter((r) => r.active).length },
            ].map((stat) => (
              <div key={stat.label} className="bg-[#121113] border border-[#F2ECE1]/10 p-5 space-y-1">
                <p className="text-xs text-[#B4AA9B]">{stat.label}</p>
                <p className="font-display text-3xl text-[#F2ECE1] tabular-nums">{stat.value}</p>
              </div>
            ))}
          </div>

          <div className="bg-[#121113] border border-[#F2ECE1]/10 p-6 space-y-4">
            <h2 className="font-display text-2xl text-[#F2ECE1]">
              Consented Conversion Telemetry (GA4 / PECR)
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 text-xs">
              {[
                { label: 'Bookings', val: countByType('booking_conversion') },
                { label: 'Private Hire', val: countByType('private_hire_enquiry') },
                { label: 'Phone Clicks', val: countByType('telephone_click') },
                { label: 'WhatsApp', val: countByType('whatsapp_click') },
                { label: 'Directions', val: countByType('directions_click') },
                { label: 'Instagram', val: countByType('instagram_click') },
              ].map((m) => (
                <div key={m.label} className="bg-[#09090A] border border-[#F2ECE1]/10 p-3">
                  <p className="text-[#B4AA9B]">{m.label}</p>
                  <p className="font-mono text-xl text-[#C8A252] tabular-nums">{m.val}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#121113] border border-[#C8A252]/30 p-6 space-y-4">
            <h2 className="font-display text-2xl text-[#F2ECE1]">
              Flagged for Management Confirmation
            </h2>
            <ul className="space-y-2 text-xs text-[#B4AA9B] list-disc pl-5">
              <li>
                <strong className="text-[#F2ECE1]">Opening Hours:</strong> Regular day-by-day late-night
                licensing closing times are set to “Curated Relaunch Programme” to avoid fabricating
                unverified hours. Update in the <em>Hours &amp; Contact</em> tab once confirmed.
              </li>
              <li>
                <strong className="text-[#F2ECE1]">WhatsApp Number:</strong> No official WhatsApp number
                was verified on stmoritzsoho.co.uk. Add a verified WhatsApp Business number in{' '}
                <em>Hours &amp; Contact</em> to activate click-to-WhatsApp buttons.
              </li>
              <li>
                <strong className="text-[#F2ECE1]">Google Business Profile &amp; stmoritzclub.co.uk:</strong>{' '}
                Configure 301 domain-level redirect from <code>stmoritzclub.co.uk</code> to{' '}
                <code>https://www.stmoritzsoho.co.uk</code> and link your Google Place ID for live review embeds.
              </li>
            </ul>
          </div>
        </div>
      )}

      {/* 2. EVENTS MANAGER */}
      {activeTab === 'events' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              try {
                await saveEventAdmin(evForm, editingEventId || undefined);
                setEditingEventId(null);
                setEvForm({
                  slug: '',
                  title: '',
                  category: 'live-music',
                  date: '2026-12-26',
                  startTime: '20:00',
                  endTime: '02:00',
                  performers: '',
                  description: '',
                  availability: 'Available',
                  ticketUrl: '',
                  imageUrl: VENUE_IMAGES.liveStage,
                  priceNote: '',
                  featured: false,
                  published: true,
                });
                await loadAdminData();
                onPublicDataChanged();
                flashNotice('Event saved and sitemap.xml updated.');
              } catch (err) {
                setError(err instanceof Error ? err.message : 'Unable to save event.');
              }
            }}
            className="lg:col-span-5 bg-[#121113] border border-[#F2ECE1]/10 p-6 space-y-4"
          >
            <h2 className="font-display text-2xl text-[#F2ECE1]">
              {editingEventId ? 'Edit Event' : 'Create New Event'}
            </h2>
            <input
              type="text"
              required
              placeholder="Event Title *"
              value={evForm.title}
              onChange={(e) => {
                const title = e.target.value;
                setEvForm((f) => ({
                  ...f,
                  title,
                  slug: editingEventId
                    ? f.slug
                    : title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
                }));
              }}
              className="w-full bg-[#09090A] border border-[#F2ECE1]/15 px-3 py-2 text-sm text-[#F2ECE1]"
            />
            <input
              type="text"
              required
              placeholder="URL Slug (e.g. thursday-blues-session)"
              value={evForm.slug}
              onChange={(e) => setEvForm((f) => ({ ...f, slug: e.target.value }))}
              className="w-full bg-[#09090A] border border-[#F2ECE1]/15 px-3 py-2 text-xs font-mono text-[#F2ECE1]"
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                value={evForm.category}
                onChange={(e) => setEvForm((f) => ({ ...f, category: e.target.value as EventCategory }))}
                className="bg-[#09090A] border border-[#F2ECE1]/15 px-3 py-2 text-xs text-[#F2ECE1]"
              >
                <option value="live-music">Live Music</option>
                <option value="dj-club-night">DJ &amp; Club Night</option>
                <option value="special-evening">Special Evening</option>
              </select>
              <select
                value={evForm.availability}
                onChange={(e) =>
                  setEvForm((f) => ({ ...f, availability: e.target.value as EventAvailability }))
                }
                className="bg-[#09090A] border border-[#F2ECE1]/15 px-3 py-2 text-xs text-[#F2ECE1]"
              >
                <option value="Available">Available</option>
                <option value="Limited Tables">Limited Tables</option>
                <option value="Guest List Open">Guest List Open</option>
                <option value="Members Priority">Members Priority</option>
                <option value="Sold Out">Sold Out</option>
              </select>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <input
                type="date"
                required
                value={evForm.date}
                onChange={(e) => setEvForm((f) => ({ ...f, date: e.target.value }))}
                className="bg-[#09090A] border border-[#F2ECE1]/15 px-3 py-2 text-xs font-mono text-[#F2ECE1]"
              />
              <input
                type="text"
                required
                placeholder="Start (20:00)"
                value={evForm.startTime}
                onChange={(e) => setEvForm((f) => ({ ...f, startTime: e.target.value }))}
                className="bg-[#09090A] border border-[#F2ECE1]/15 px-3 py-2 text-xs font-mono text-[#F2ECE1]"
              />
              <input
                type="text"
                required
                placeholder="End (03:00)"
                value={evForm.endTime}
                onChange={(e) => setEvForm((f) => ({ ...f, endTime: e.target.value }))}
                className="bg-[#09090A] border border-[#F2ECE1]/15 px-3 py-2 text-xs font-mono text-[#F2ECE1]"
              />
            </div>
            <input
              type="text"
              required
              placeholder="Performers / Resident DJs *"
              value={evForm.performers}
              onChange={(e) => setEvForm((f) => ({ ...f, performers: e.target.value }))}
              className="w-full bg-[#09090A] border border-[#F2ECE1]/15 px-3 py-2 text-sm text-[#F2ECE1]"
            />
            <textarea
              rows={3}
              required
              placeholder="Event Description (min 10 chars) *"
              value={evForm.description}
              onChange={(e) => setEvForm((f) => ({ ...f, description: e.target.value }))}
              className="w-full bg-[#09090A] border border-[#F2ECE1]/15 px-3 py-2 text-sm text-[#F2ECE1]"
            />
            <select
              value={evForm.imageUrl}
              onChange={(e) => setEvForm((f) => ({ ...f, imageUrl: e.target.value }))}
              className="w-full bg-[#09090A] border border-[#F2ECE1]/15 px-3 py-2 text-xs text-[#F2ECE1]"
            >
              <option value={VENUE_IMAGES.liveStage}>Venue Image: Live Stage</option>
              <option value={VENUE_IMAGES.djVinyl}>Venue Image: Vinyl DJ Booth</option>
              <option value={VENUE_IMAGES.heroBasement}>Venue Image: Basement Main Room</option>
              <option value={VENUE_IMAGES.cocktails}>Venue Image: Cocktails Bar</option>
              <option value={VENUE_IMAGES.privateLounge}>Venue Image: Private Booth Lounge</option>
            </select>
            <input
              type="text"
              placeholder="Admission / Price Note"
              value={evForm.priceNote || ''}
              onChange={(e) => setEvForm((f) => ({ ...f, priceNote: e.target.value }))}
              className="w-full bg-[#09090A] border border-[#F2ECE1]/15 px-3 py-2 text-xs text-[#F2ECE1]"
            />
            <div className="flex items-center gap-6 text-xs text-[#B4AA9B]">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={evForm.published}
                  onChange={(e) => setEvForm((f) => ({ ...f, published: e.target.checked }))}
                />
                <span>Published (in sitemap)</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(evForm.featured)}
                  onChange={(e) => setEvForm((f) => ({ ...f, featured: e.target.checked }))}
                />
                <span>Featured on Home</span>
              </label>
            </div>
            <div className="flex gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 bg-[#6E1423] hover:bg-[#8E1B2E] text-[#F2ECE1] px-5 py-2.5 text-xs font-medium cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{editingEventId ? 'Update Event' : 'Publish Event'}</span>
              </button>
              {editingEventId && (
                <button
                  type="button"
                  onClick={() => setEditingEventId(null)}
                  className="border border-[#F2ECE1]/20 px-4 py-2 text-xs text-[#B4AA9B] cursor-pointer"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="lg:col-span-7 space-y-3">
            <h2 className="font-display text-2xl text-[#F2ECE1]">
              Firestore Events ({events.length})
            </h2>
            {events.length === 0 ? (
              <div className="bg-[#121113] border border-[#F2ECE1]/10 p-6 text-xs text-[#B4AA9B]">
                No events stored in Firestore yet. Click “Sync Baseline Catalogue to Database” above
                or publish a new event on the left.
              </div>
            ) : (
              events.map((ev) => (
                <div
                  key={ev.id}
                  className="bg-[#121113] border border-[#F2ECE1]/10 p-4 flex items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <p className="text-xs font-mono text-[#C8A252] tabular-nums">
                      {ev.date} · {ev.startTime}–{ev.endTime} · {ev.published ? 'Published' : 'Draft'}
                    </p>
                    <p className="font-display text-xl text-[#F2ECE1]">{ev.title}</p>
                    <p className="text-xs text-[#B4AA9B]">/events/{ev.slug}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingEventId(ev.id);
                        setEvForm({ ...ev });
                      }}
                      className="border border-[#F2ECE1]/20 px-3 py-1.5 text-xs text-[#F2ECE1] cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete ${ev.title}`}
                      onClick={async () => {
                        await deleteEventAdmin(ev.id);
                        await loadAdminData();
                        onPublicDataChanged();
                        flashNotice('Event deleted.');
                      }}
                      className="border border-red-500/30 p-1.5 text-red-300 hover:bg-red-950/30 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* 3. ENQUIRIES */}
      {activeTab === 'enquiries' && (
        <div className="space-y-4">
          <h2 className="font-display text-2xl text-[#F2ECE1]">
            Reservations, Private Hire &amp; Membership Applications ({enquiries.length})
          </h2>
          {enquiries.length === 0 ? (
            <div className="bg-[#121113] border border-[#F2ECE1]/10 p-8 text-center text-xs text-[#B4AA9B]">
              No customer enquiries submitted yet. Submissions from any booking or membership form
              appear here immediately.
            </div>
          ) : (
            <div className="space-y-3">
              {enquiries.map((enq) => (
                <div
                  key={enq.id}
                  className="bg-[#121113] border border-[#F2ECE1]/10 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#C8A252] tabular-nums">
                      <span>{enq.enquiryType}</span>
                      <span aria-hidden="true">·</span>
                      <span>{enq.preferredDate || 'Flexible date'}</span>
                      <span aria-hidden="true">·</span>
                      <span>{enq.guestCount ? `${enq.guestCount} guests` : 'Party size TBC'}</span>
                      {enq.utmSource && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>UTM: {enq.utmSource}</span>
                        </>
                      )}
                    </div>
                    <p className="text-sm font-medium text-[#F2ECE1]">
                      {enq.fullName} — {enq.email} {enq.phone ? `· ${enq.phone}` : ''}
                    </p>
                    {enq.message && <p className="text-xs text-[#B4AA9B]">{enq.message}</p>}
                  </div>
                  <select
                    value={enq.status}
                    onChange={async (e) => {
                      await updateEnquiryStatusAdmin(enq.id, e.target.value as EnquiryStatus);
                      await loadAdminData();
                      flashNotice(`Enquiry updated to ${e.target.value}.`);
                    }}
                    className="bg-[#09090A] border border-[#C8A252]/40 px-3 py-2 text-xs text-[#F2ECE1] shrink-0"
                  >
                    <option value="New">New</option>
                    <option value="Reviewed">Reviewed</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Archived">Archived</option>
                  </select>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 4. DRINKS MENU */}
      {activeTab === 'drinks' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              await saveDrinkAdmin(drinkForm);
              setDrinkForm({
                name: '',
                category: 'Signature Cocktails',
                ingredients: '',
                price: '£18',
                sortOrder: 10,
                available: true,
              });
              await loadAdminData();
              onPublicDataChanged();
              flashNotice('Drinks menu item saved.');
            }}
            className="lg:col-span-4 bg-[#121113] border border-[#F2ECE1]/10 p-6 space-y-4"
          >
            <h2 className="font-display text-2xl text-[#F2ECE1]">Add Menu Item</h2>
            <input
              type="text"
              required
              placeholder="Drink Name *"
              value={drinkForm.name}
              onChange={(e) => setDrinkForm((f) => ({ ...f, name: e.target.value }))}
              className="w-full bg-[#09090A] border border-[#F2ECE1]/15 px-3 py-2 text-sm text-[#F2ECE1]"
            />
            <select
              value={drinkForm.category}
              onChange={(e) =>
                setDrinkForm((f) => ({ ...f, category: e.target.value as DrinkCategory }))
              }
              className="w-full bg-[#09090A] border border-[#F2ECE1]/15 px-3 py-2 text-xs text-[#F2ECE1]"
            >
              <option value="Signature Cocktails">Signature Cocktails</option>
              <option value="Classic Cocktails">Classic Cocktails</option>
              <option value="Wines & Champagne">Wines &amp; Champagne</option>
              <option value="Mocktails">Mocktails</option>
              <option value="Spirits & Digestifs">Spirits &amp; Digestifs</option>
              <option value="Bar Snacks">Bar Snacks</option>
            </select>
            <input
              type="text"
              placeholder="Ingredients / Notes"
              value={drinkForm.ingredients}
              onChange={(e) => setDrinkForm((f) => ({ ...f, ingredients: e.target.value }))}
              className="w-full bg-[#09090A] border border-[#F2ECE1]/15 px-3 py-2 text-sm text-[#F2ECE1]"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                required
                placeholder="Price (£18)"
                value={drinkForm.price}
                onChange={(e) => setDrinkForm((f) => ({ ...f, price: e.target.value }))}
                className="bg-[#09090A] border border-[#F2ECE1]/15 px-3 py-2 text-sm font-mono text-[#F2ECE1]"
              />
              <input
                type="number"
                value={drinkForm.sortOrder}
                onChange={(e) => setDrinkForm((f) => ({ ...f, sortOrder: Number(e.target.value) }))}
                className="bg-[#09090A] border border-[#F2ECE1]/15 px-3 py-2 text-sm font-mono text-[#F2ECE1]"
              />
            </div>
            <button
              type="submit"
              className="bg-[#6E1423] hover:bg-[#8E1B2E] text-[#F2ECE1] px-5 py-2.5 text-xs font-medium cursor-pointer"
            >
              Add Drink / Snack
            </button>
          </form>

          <div className="lg:col-span-8 space-y-2">
            {drinks.map((d) => (
              <div
                key={d.id}
                className="bg-[#121113] border border-[#F2ECE1]/10 px-4 py-3 flex items-center justify-between gap-4"
              >
                <div>
                  <p className="text-sm font-medium text-[#F2ECE1]">
                    {d.name} <span className="text-xs text-[#C8A252] ml-2">{d.price}</span>
                  </p>
                  <p className="text-xs text-[#B4AA9B]">
                    {d.category} · {d.ingredients}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await deleteDrinkAdmin(d.id);
                    await loadAdminData();
                    onPublicDataChanged();
                    flashNotice('Menu item removed.');
                  }}
                  className="text-red-300 hover:text-red-200 p-1.5 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. GALLERY */}
      {activeTab === 'gallery' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              await saveGalleryPhotoAdmin(photoForm);
              setPhotoForm({
                title: '',
                caption: '',
                altText: '',
                imageUrl: VENUE_IMAGES.heroBasement,
                category: 'The Room',
                sortOrder: 1,
                published: true,
              });
              await loadAdminData();
              onPublicDataChanged();
              flashNotice('Gallery photograph saved.');
            }}
            className="lg:col-span-4 bg-[#121113] border border-[#F2ECE1]/10 p-6 space-y-4"
          >
            <h2 className="font-display text-2xl text-[#F2ECE1]">Add Venue Photograph</h2>
            <input
              type="text"
              required
              placeholder="Photo Title *"
              value={photoForm.title}
              onChange={(e) => setPhotoForm((f) => ({ ...f, title: e.target.value }))}
              className="w-full bg-[#09090A] border border-[#F2ECE1]/15 px-3 py-2 text-sm text-[#F2ECE1]"
            />
            <input
              type="text"
              required
              placeholder="Descriptive SEO Alt Text (min 5 chars) *"
              value={photoForm.altText}
              onChange={(e) => setPhotoForm((f) => ({ ...f, altText: e.target.value }))}
              className="w-full bg-[#09090A] border border-[#F2ECE1]/15 px-3 py-2 text-xs text-[#F2ECE1]"
            />
            <input
              type="text"
              required
              placeholder="Image URL (/src/assets/... or https://...)"
              value={photoForm.imageUrl}
              onChange={(e) => setPhotoForm((f) => ({ ...f, imageUrl: e.target.value }))}
              className="w-full bg-[#09090A] border border-[#F2ECE1]/15 px-3 py-2 text-xs font-mono text-[#F2ECE1]"
            />
            <select
              value={photoForm.category}
              onChange={(e) =>
                setPhotoForm((f) => ({ ...f, category: e.target.value as GalleryCategory }))
              }
              className="w-full bg-[#09090A] border border-[#F2ECE1]/15 px-3 py-2 text-xs text-[#F2ECE1]"
            >
              <option value="The Room">The Room</option>
              <option value="Live Stage">Live Stage</option>
              <option value="Bar & Cocktails">Bar &amp; Cocktails</option>
              <option value="Heritage">Heritage</option>
            </select>
            <input
              type="text"
              placeholder="Editorial Caption"
              value={photoForm.caption || ''}
              onChange={(e) => setPhotoForm((f) => ({ ...f, caption: e.target.value }))}
              className="w-full bg-[#09090A] border border-[#F2ECE1]/15 px-3 py-2 text-xs text-[#F2ECE1]"
            />
            <button
              type="submit"
              className="bg-[#6E1423] hover:bg-[#8E1B2E] text-[#F2ECE1] px-5 py-2.5 text-xs font-medium cursor-pointer"
            >
              Save Photograph
            </button>
          </form>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {gallery.map((g) => (
              <div key={g.id} className="bg-[#121113] border border-[#F2ECE1]/10 p-4 space-y-2">
                <p className="text-xs font-mono text-[#C8A252]">{g.category}</p>
                <p className="font-display text-xl text-[#F2ECE1]">{g.title}</p>
                <p className="text-xs text-[#B4AA9B] truncate">{g.altText}</p>
                <button
                  type="button"
                  onClick={async () => {
                    await deleteGalleryPhotoAdmin(g.id);
                    await loadAdminData();
                    onPublicDataChanged();
                    flashNotice('Gallery photo removed.');
                  }}
                  className="text-xs text-red-300 hover:underline cursor-pointer"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. HOURS & CONTACT */}
      {activeTab === 'hours' && settings && (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            await saveVenueSettingsAdmin(settings);
            onPublicDataChanged();
            flashNotice('Venue settings and opening hours saved.');
          }}
          className="bg-[#121113] border border-[#F2ECE1]/10 p-6 space-y-5 max-w-4xl"
        >
          <h2 className="font-display text-2xl text-[#F2ECE1]">Opening Hours &amp; Contact Settings</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="block space-y-1 text-xs">
              <span className="text-[#B4AA9B]">Telephone</span>
              <input
                type="text"
                value={settings.telephone || ''}
                onChange={(e) => setSettings({ ...settings, telephone: e.target.value })}
                className="w-full bg-[#09090A] border border-[#F2ECE1]/15 px-3 py-2 text-sm text-[#F2ECE1]"
              />
            </label>
            <label className="block space-y-1 text-xs">
              <span className="text-[#B4AA9B]">Official WhatsApp Number (leave empty until confirmed)</span>
              <input
                type="text"
                placeholder="+44 7..."
                value={settings.whatsappNumber || ''}
                onChange={(e) => setSettings({ ...settings, whatsappNumber: e.target.value })}
                className="w-full bg-[#09090A] border border-[#F2ECE1]/15 px-3 py-2 text-sm text-[#F2ECE1]"
              />
            </label>
          </div>

          <label className="block space-y-1 text-xs">
            <span className="text-[#B4AA9B]">Hours Status Banner Note</span>
            <textarea
              rows={2}
              value={settings.hoursStatusNote}
              onChange={(e) => setSettings({ ...settings, hoursStatusNote: e.target.value })}
              className="w-full bg-[#09090A] border border-[#F2ECE1]/15 px-3 py-2 text-sm text-[#F2ECE1]"
            />
          </label>

          <div className="space-y-2">
            <p className="text-xs font-mono text-[#C8A252]">Weekly Opening Schedule</p>
            {settings.openingHours.map((entry, idx) => (
              <div key={entry.day} className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <span className="text-xs text-[#F2ECE1] py-2">{entry.day}</span>
                <input
                  type="text"
                  value={entry.hours}
                  onChange={(e) => {
                    const next = [...settings.openingHours];
                    next[idx] = { ...next[idx], hours: e.target.value };
                    setSettings({ ...settings, openingHours: next });
                  }}
                  className="bg-[#09090A] border border-[#F2ECE1]/15 px-3 py-1.5 text-xs text-[#F2ECE1]"
                />
                <input
                  type="text"
                  value={entry.note || ''}
                  onChange={(e) => {
                    const next = [...settings.openingHours];
                    next[idx] = { ...next[idx], note: e.target.value };
                    setSettings({ ...settings, openingHours: next });
                  }}
                  className="bg-[#09090A] border border-[#F2ECE1]/15 px-3 py-1.5 text-xs text-[#B4AA9B]"
                />
              </div>
            ))}
          </div>

          <button
            type="submit"
            className="bg-[#6E1423] hover:bg-[#8E1B2E] text-[#F2ECE1] px-6 py-2.5 text-xs font-medium cursor-pointer"
          >
            Save Hours &amp; Contact
          </button>
        </form>
      )}

      {/* 7. PAGES & SEO */}
      {activeTab === 'seo' && (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            await savePageOverrideAdmin(seoForm);
            await loadAdminData();
            onPublicDataChanged();
            flashNotice(`Updated SEO metadata and content for ${seoForm.slug}.`);
          }}
          className="bg-[#121113] border border-[#F2ECE1]/10 p-6 space-y-4 max-w-4xl"
        >
          <h2 className="font-display text-2xl text-[#F2ECE1]">Page Content &amp; SEO Metadata</h2>
          <label className="block space-y-1 text-xs">
            <span className="text-[#B4AA9B]">Select Page Route</span>
            <select
              value={selectedPageSlug}
              onChange={(e) => setSelectedPageSlug(e.target.value)}
              className="w-full bg-[#09090A] border border-[#F2ECE1]/15 px-3 py-2 text-sm text-[#F2ECE1]"
            >
              {Object.keys(ROUTE_META_MAP)
                .filter((s) => s !== '/admin')
                .map((slug) => (
                  <option key={slug} value={slug}>
                    {slug} — {ROUTE_META_MAP[slug].breadcrumbName}
                  </option>
                ))}
            </select>
          </label>
          <label className="block space-y-1 text-xs">
            <span className="text-[#B4AA9B]">SEO Title (10–90 chars)</span>
            <input
              type="text"
              required
              minLength={10}
              maxLength={90}
              value={seoForm.seoTitle}
              onChange={(e) => setSeoForm({ ...seoForm, seoTitle: e.target.value })}
              className="w-full bg-[#09090A] border border-[#F2ECE1]/15 px-3 py-2 text-sm text-[#F2ECE1]"
            />
          </label>
          <label className="block space-y-1 text-xs">
            <span className="text-[#B4AA9B]">Meta Description (30–200 chars)</span>
            <textarea
              rows={2}
              required
              minLength={30}
              maxLength={200}
              value={seoForm.seoDescription}
              onChange={(e) => setSeoForm({ ...seoForm, seoDescription: e.target.value })}
              className="w-full bg-[#09090A] border border-[#F2ECE1]/15 px-3 py-2 text-sm text-[#F2ECE1]"
            />
          </label>
          <label className="block space-y-1 text-xs">
            <span className="text-[#B4AA9B]">H1 Headline Override</span>
            <input
              type="text"
              value={seoForm.heroHeadline || ''}
              onChange={(e) => setSeoForm({ ...seoForm, heroHeadline: e.target.value })}
              className="w-full bg-[#09090A] border border-[#F2ECE1]/15 px-3 py-2 text-sm text-[#F2ECE1]"
            />
          </label>
          <label className="block space-y-1 text-xs">
            <span className="text-[#B4AA9B]">Page Intro Copy Override</span>
            <textarea
              rows={3}
              value={seoForm.introCopy || ''}
              onChange={(e) => setSeoForm({ ...seoForm, introCopy: e.target.value })}
              className="w-full bg-[#09090A] border border-[#F2ECE1]/15 px-3 py-2 text-sm text-[#F2ECE1]"
            />
          </label>
          <button
            type="submit"
            className="bg-[#6E1423] hover:bg-[#8E1B2E] text-[#F2ECE1] px-6 py-2.5 text-xs font-medium cursor-pointer"
          >
            Save Page SEO &amp; Copy
          </button>
        </form>
      )}

      {/* 8. REDIRECTS */}
      {activeTab === 'redirects' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              await saveRedirectAdmin(redirectForm);
              setRedirectForm({ fromPath: '', toPath: '', statusCode: 301, notes: '', active: true });
              await loadAdminData();
              flashNotice('Redirect rule saved.');
            }}
            className="lg:col-span-4 bg-[#121113] border border-[#F2ECE1]/10 p-6 space-y-4"
          >
            <h2 className="font-display text-2xl text-[#F2ECE1]">Add Redirect Rule</h2>
            <input
              type="text"
              required
              placeholder="From Path (e.g. /old-page)"
              value={redirectForm.fromPath}
              onChange={(e) => setRedirectForm((f) => ({ ...f, fromPath: e.target.value }))}
              className="w-full bg-[#09090A] border border-[#F2ECE1]/15 px-3 py-2 text-xs font-mono text-[#F2ECE1]"
            />
            <input
              type="text"
              required
              placeholder="To Path (e.g. /whats-on)"
              value={redirectForm.toPath}
              onChange={(e) => setRedirectForm((f) => ({ ...f, toPath: e.target.value }))}
              className="w-full bg-[#09090A] border border-[#F2ECE1]/15 px-3 py-2 text-xs font-mono text-[#F2ECE1]"
            />
            <select
              value={redirectForm.statusCode}
              onChange={(e) =>
                setRedirectForm((f) => ({ ...f, statusCode: Number(e.target.value) as 301 | 302 }))
              }
              className="w-full bg-[#09090A] border border-[#F2ECE1]/15 px-3 py-2 text-xs text-[#F2ECE1]"
            >
              <option value={301}>301 Permanent</option>
              <option value={302}>302 Temporary</option>
            </select>
            <input
              type="text"
              placeholder="Migration notes"
              value={redirectForm.notes || ''}
              onChange={(e) => setRedirectForm((f) => ({ ...f, notes: e.target.value }))}
              className="w-full bg-[#09090A] border border-[#F2ECE1]/15 px-3 py-2 text-xs text-[#F2ECE1]"
            />
            <button
              type="submit"
              className="bg-[#6E1423] hover:bg-[#8E1B2E] text-[#F2ECE1] px-5 py-2.5 text-xs font-medium cursor-pointer"
            >
              Save Redirect
            </button>
          </form>

          <div className="lg:col-span-8 space-y-2">
            {redirects.map((r) => (
              <div
                key={r.id}
                className="bg-[#121113] border border-[#F2ECE1]/10 px-4 py-3 flex items-center justify-between gap-4"
              >
                <div className="space-y-0.5">
                  <p className="text-xs font-mono text-[#F2ECE1]">
                    <span className="text-[#C8A252] mr-2">{r.statusCode}</span>
                    {r.fromPath} → {r.toPath}
                  </p>
                  {r.notes && <p className="text-xs text-[#B4AA9B]">{r.notes}</p>}
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await deleteRedirectAdmin(r.id);
                    await loadAdminData();
                    flashNotice('Redirect removed.');
                  }}
                  className="text-red-300 p-1.5 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
