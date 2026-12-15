import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db } from './firebase';
import { handleFirestoreError, OperationType } from './firestoreErrors';
import {
  DEFAULT_VENUE_SETTINGS,
  INITIAL_DRINKS,
  INITIAL_EVENTS,
  INITIAL_GALLERY,
  INITIAL_REDIRECTS,
} from '../data/venueData';
import type {
  AnalyticsRecord,
  DrinkItem,
  EnquiryStatus,
  GalleryPhoto,
  PageOverride,
  RedirectRule,
  VenueEnquiry,
  VenueEvent,
  VenueSettings,
} from '../types/venue';

function makeSafeId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

// --- Public Reads (bounded, fallback to verified baseline data when collection is empty) ---

export async function fetchPublicEvents(): Promise<VenueEvent[]> {
  if (!db) return INITIAL_EVENTS;
  try {
    const q = query(collection(db, 'events'), where('published', '==', true), limit(50));
    const snap = await getDocs(q);
    if (snap.empty) return INITIAL_EVENTS;
    const rows = snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<VenueEvent, 'id'>) }));
    return rows.sort((a, b) => a.date.localeCompare(b.date));
  } catch (err) {
    console.warn('Using baseline events catalogue:', err);
    return INITIAL_EVENTS;
  }
}

export async function fetchPublicDrinks(): Promise<DrinkItem[]> {
  if (!db) return INITIAL_DRINKS;
  try {
    const q = query(collection(db, 'drinks'), where('available', '==', true), limit(100));
    const snap = await getDocs(q);
    if (snap.empty) return INITIAL_DRINKS;
    const rows = snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<DrinkItem, 'id'>) }));
    return rows.sort((a, b) => a.sortOrder - b.sortOrder);
  } catch (err) {
    console.warn('Using baseline drinks menu:', err);
    return INITIAL_DRINKS;
  }
}

export async function fetchPublicGallery(): Promise<GalleryPhoto[]> {
  if (!db) return INITIAL_GALLERY;
  try {
    const q = query(collection(db, 'gallery'), where('published', '==', true), limit(60));
    const snap = await getDocs(q);
    if (snap.empty) return INITIAL_GALLERY;
    const rows = snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<GalleryPhoto, 'id'>) }));
    return rows.sort((a, b) => a.sortOrder - b.sortOrder);
  } catch (err) {
    console.warn('Using baseline gallery:', err);
    return INITIAL_GALLERY;
  }
}

export async function fetchVenueSettings(): Promise<VenueSettings> {
  if (!db) return DEFAULT_VENUE_SETTINGS;
  try {
    const snap = await getDoc(doc(db, 'venueSettings', 'public'));
    if (!snap.exists()) return DEFAULT_VENUE_SETTINGS;
    return snap.data() as VenueSettings;
  } catch {
    return DEFAULT_VENUE_SETTINGS;
  }
}

export async function fetchPageOverrides(): Promise<Record<string, PageOverride>> {
  if (!db) return {};
  try {
    const snap = await getDocs(query(collection(db, 'pageOverrides'), limit(40)));
    const map: Record<string, PageOverride> = {};
    snap.docs.forEach((d) => {
      const data = d.data() as PageOverride;
      if (data.slug) map[data.slug] = data;
    });
    return map;
  } catch {
    return {};
  }
}

// --- Public Enquiry Submission ---

export interface NewEnquiryInput {
  enquiryType: VenueEnquiry['enquiryType'];
  fullName: string;
  email: string;
  phone?: string;
  preferredDate?: string;
  preferredTime?: string;
  guestCount?: string;
  eventSlug?: string;
  message?: string;
  marketingOptIn: boolean;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
}

export async function submitEnquiry(input: NewEnquiryInput): Promise<string> {
  if (!db) throw new Error('Database connection unavailable.');
  const id = makeSafeId('enq');
  const path = `enquiries/${id}`;

  const payload = {
    enquiryType: input.enquiryType,
    fullName: input.fullName.trim().slice(0, 120),
    email: input.email.trim().slice(0, 180),
    phone: (input.phone || '').trim().slice(0, 40),
    preferredDate: (input.preferredDate || '').trim().slice(0, 40),
    preferredTime: (input.preferredTime || '').trim().slice(0, 40),
    guestCount: (input.guestCount || '').trim().slice(0, 30),
    eventSlug: (input.eventSlug || '').trim().slice(0, 120),
    message: (input.message || '').trim().slice(0, 2000),
    marketingOptIn: Boolean(input.marketingOptIn),
    status: 'New' as const,
    utmSource: (input.utmSource || '').slice(0, 120),
    utmMedium: (input.utmMedium || '').slice(0, 120),
    utmCampaign: (input.utmCampaign || '').slice(0, 120),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'enquiries', id), payload);
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

// --- Admin Management Operations ---

export async function fetchAllEventsAdmin(): Promise<VenueEvent[]> {
  if (!db) return [];
  try {
    const snap = await getDocs(query(collection(db, 'events'), limit(100)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<VenueEvent, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'events');
  }
}

export async function saveEventAdmin(event: Omit<VenueEvent, 'id'>, existingId?: string): Promise<string> {
  if (!db) throw new Error('Database unavailable');
  const id = existingId || makeSafeId('evt');
  const ref = doc(db, 'events', id);
  const cleanSlug = event.slug
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 120);

  const basePayload = {
    slug: cleanSlug || id,
    title: event.title.trim().slice(0, 160),
    category: event.category,
    date: event.date.slice(0, 10),
    startTime: event.startTime.slice(0, 10),
    endTime: event.endTime.slice(0, 10),
    performers: event.performers.trim().slice(0, 240),
    description: event.description.trim().slice(0, 2000),
    availability: event.availability,
    ticketUrl: (event.ticketUrl || '').trim().slice(0, 500),
    imageUrl: event.imageUrl.trim().slice(0, 500),
    priceNote: (event.priceNote || '').trim().slice(0, 120),
    featured: Boolean(event.featured),
    published: Boolean(event.published),
    updatedAt: serverTimestamp(),
  };

  try {
    if (existingId) {
      await updateDoc(ref, basePayload);
    } else {
      await setDoc(ref, { ...basePayload, createdAt: serverTimestamp() });
    }
    return id;
  } catch (error) {
    handleFirestoreError(error, existingId ? OperationType.UPDATE : OperationType.CREATE, `events/${id}`);
  }
}

export async function deleteEventAdmin(id: string): Promise<void> {
  if (!db) return;
  try {
    await deleteDoc(doc(db, 'events', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `events/${id}`);
  }
}

export async function fetchAllDrinksAdmin(): Promise<DrinkItem[]> {
  if (!db) return [];
  try {
    const snap = await getDocs(query(collection(db, 'drinks'), limit(120)));
    return snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as Omit<DrinkItem, 'id'>) }))
      .sort((a, b) => a.sortOrder - b.sortOrder);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'drinks');
  }
}

export async function saveDrinkAdmin(item: Omit<DrinkItem, 'id'>, existingId?: string): Promise<string> {
  if (!db) throw new Error('Database unavailable');
  const id = existingId || makeSafeId('drk');
  const payload = {
    name: item.name.trim().slice(0, 120),
    category: item.category,
    ingredients: item.ingredients.trim().slice(0, 300),
    price: item.price.trim().slice(0, 40),
    sortOrder: Number(item.sortOrder) || 1,
    available: Boolean(item.available),
    updatedAt: serverTimestamp(),
  };
  try {
    await setDoc(doc(db, 'drinks', id), payload);
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `drinks/${id}`);
  }
}

export async function deleteDrinkAdmin(id: string): Promise<void> {
  if (!db) return;
  try {
    await deleteDoc(doc(db, 'drinks', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `drinks/${id}`);
  }
}

export async function fetchAllGalleryAdmin(): Promise<GalleryPhoto[]> {
  if (!db) return [];
  try {
    const snap = await getDocs(query(collection(db, 'gallery'), limit(80)));
    return snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as Omit<GalleryPhoto, 'id'>) }))
      .sort((a, b) => a.sortOrder - b.sortOrder);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'gallery');
  }
}

export async function saveGalleryPhotoAdmin(
  photo: Omit<GalleryPhoto, 'id'>,
  existingId?: string,
): Promise<string> {
  if (!db) throw new Error('Database unavailable');
  const id = existingId || makeSafeId('gal');
  const ref = doc(db, 'gallery', id);
  const payload = {
    title: photo.title.trim().slice(0, 140),
    caption: (photo.caption || '').trim().slice(0, 400),
    altText: photo.altText.trim().slice(0, 240),
    imageUrl: photo.imageUrl.trim().slice(0, 500),
    category: photo.category,
    sortOrder: Number(photo.sortOrder) || 1,
    published: Boolean(photo.published),
  };
  try {
    if (existingId) {
      await updateDoc(ref, payload);
    } else {
      await setDoc(ref, { ...payload, createdAt: serverTimestamp() });
    }
    return id;
  } catch (error) {
    handleFirestoreError(error, existingId ? OperationType.UPDATE : OperationType.CREATE, `gallery/${id}`);
  }
}

export async function deleteGalleryPhotoAdmin(id: string): Promise<void> {
  if (!db) return;
  try {
    await deleteDoc(doc(db, 'gallery', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `gallery/${id}`);
  }
}

export async function fetchEnquiriesAdmin(): Promise<VenueEnquiry[]> {
  if (!db) return [];
  try {
    const snap = await getDocs(
      query(collection(db, 'enquiries'), orderBy('createdAt', 'desc'), limit(100)),
    );
    return snap.docs.map((d) => {
      const raw = d.data() as Record<string, unknown>;
      const ts = raw.createdAt as { toDate?: () => Date } | undefined;
      return {
        id: d.id,
        enquiryType: raw.enquiryType as VenueEnquiry['enquiryType'],
        fullName: String(raw.fullName || ''),
        email: String(raw.email || ''),
        phone: String(raw.phone || ''),
        preferredDate: String(raw.preferredDate || ''),
        preferredTime: String(raw.preferredTime || ''),
        guestCount: String(raw.guestCount || ''),
        eventSlug: String(raw.eventSlug || ''),
        message: String(raw.message || ''),
        marketingOptIn: Boolean(raw.marketingOptIn),
        status: (raw.status as EnquiryStatus) || 'New',
        utmSource: String(raw.utmSource || ''),
        utmMedium: String(raw.utmMedium || ''),
        utmCampaign: String(raw.utmCampaign || ''),
        createdAt: ts?.toDate ? ts.toDate().toISOString() : '',
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'enquiries');
  }
}

export async function updateEnquiryStatusAdmin(id: string, status: EnquiryStatus): Promise<void> {
  if (!db) return;
  try {
    await updateDoc(doc(db, 'enquiries', id), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `enquiries/${id}`);
  }
}

export async function saveVenueSettingsAdmin(settings: VenueSettings): Promise<void> {
  if (!db) return;
  try {
    await setDoc(doc(db, 'venueSettings', 'public'), {
      venueName: settings.venueName.trim().slice(0, 120),
      streetAddress: settings.streetAddress.trim().slice(0, 200),
      telephone: (settings.telephone || '').trim().slice(0, 40),
      whatsappNumber: (settings.whatsappNumber || '').trim().slice(0, 40),
      email: (settings.email || '').trim().slice(0, 180),
      instagramHandle: (settings.instagramHandle || '').trim().slice(0, 80),
      hoursStatusNote: settings.hoursStatusNote.trim().slice(0, 400),
      openingHours: settings.openingHours.slice(0, 7),
      dressCode: (settings.dressCode || '').trim().slice(0, 300),
      admissionPolicy: (settings.admissionPolicy || '').trim().slice(0, 400),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'venueSettings/public');
  }
}

export async function savePageOverrideAdmin(override: PageOverride): Promise<void> {
  if (!db) return;
  const key =
    override.slug === '/'
      ? 'home'
      : override.slug.replace(/^\/+/, '').replace(/[^a-zA-Z0-9_-]+/g, '-').slice(0, 120);
  try {
    await setDoc(doc(db, 'pageOverrides', key), {
      slug: override.slug.slice(0, 120),
      seoTitle: override.seoTitle.trim().slice(0, 90),
      seoDescription: override.seoDescription.trim().slice(0, 200),
      heroHeadline: (override.heroHeadline || '').trim().slice(0, 180),
      heroSubcopy: (override.heroSubcopy || '').trim().slice(0, 500),
      introCopy: (override.introCopy || '').trim().slice(0, 3000),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `pageOverrides/${key}`);
  }
}

export async function fetchRedirectsAdmin(): Promise<RedirectRule[]> {
  if (!db) return INITIAL_REDIRECTS;
  try {
    const snap = await getDocs(query(collection(db, 'redirects'), limit(60)));
    if (snap.empty) return [];
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<RedirectRule, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'redirects');
  }
}

export async function saveRedirectAdmin(rule: Omit<RedirectRule, 'id'>, existingId?: string): Promise<string> {
  if (!db) throw new Error('Database unavailable');
  const id = existingId || makeSafeId('red');
  try {
    await setDoc(doc(db, 'redirects', id), {
      fromPath: rule.fromPath.trim().slice(0, 200),
      toPath: rule.toPath.trim().slice(0, 200),
      statusCode: rule.statusCode === 302 ? 302 : 301,
      notes: (rule.notes || '').trim().slice(0, 300),
      active: Boolean(rule.active),
      updatedAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `redirects/${id}`);
  }
}

export async function deleteRedirectAdmin(id: string): Promise<void> {
  if (!db) return;
  try {
    await deleteDoc(doc(db, 'redirects', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `redirects/${id}`);
  }
}

export async function fetchAnalyticsAdmin(): Promise<AnalyticsRecord[]> {
  if (!db) return [];
  try {
    const snap = await getDocs(
      query(collection(db, 'analyticsEvents'), orderBy('createdAt', 'desc'), limit(200)),
    );
    return snap.docs.map((d) => {
      const raw = d.data() as Record<string, unknown>;
      const ts = raw.createdAt as { toDate?: () => Date } | undefined;
      return {
        id: d.id,
        eventType: raw.eventType as AnalyticsRecord['eventType'],
        pagePath: String(raw.pagePath || '/'),
        utmSource: String(raw.utmSource || ''),
        utmMedium: String(raw.utmMedium || ''),
        utmCampaign: String(raw.utmCampaign || ''),
        createdAt: ts?.toDate ? ts.toDate().toISOString() : '',
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'analyticsEvents');
  }
}

export async function seedInitialCatalogueAdmin(): Promise<void> {
  if (!db) return;
  await saveVenueSettingsAdmin(DEFAULT_VENUE_SETTINGS);
  for (const ev of INITIAL_EVENTS) {
    const { id, ...rest } = ev;
    await setDoc(doc(db, 'events', id), {
      ...rest,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }
  for (const gal of INITIAL_GALLERY) {
    const { id, ...rest } = gal;
    await setDoc(doc(db, 'gallery', id), {
      ...rest,
      createdAt: serverTimestamp(),
    });
  }
  for (const red of INITIAL_REDIRECTS) {
    const { id, ...rest } = red;
    await setDoc(doc(db, 'redirects', id), {
      ...rest,
      updatedAt: serverTimestamp(),
    });
  }
  for (const drk of INITIAL_DRINKS) {
    const { id, ...rest } = drk;
    await setDoc(doc(db, 'drinks', id), {
      ...rest,
      updatedAt: serverTimestamp(),
    });
  }
}
