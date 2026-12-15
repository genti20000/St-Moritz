export type EventCategory = 'live-music' | 'dj-club-night' | 'special-evening';

export type EventAvailability =
  | 'Available'
  | 'Limited Tables'
  | 'Guest List Open'
  | 'Sold Out'
  | 'Members Priority';

export interface VenueEvent {
  id: string;
  slug: string;
  title: string;
  category: EventCategory;
  date: string; // YYYY-MM-DD
  startTime: string;
  endTime: string;
  performers: string;
  description: string;
  availability: EventAvailability;
  ticketUrl?: string;
  imageUrl: string;
  priceNote?: string;
  featured?: boolean;
  published: boolean;
}

export type DrinkCategory =
  | 'Signature Cocktails'
  | 'Classic Cocktails'
  | 'Mocktails'
  | 'Wines & Champagne'
  | 'Spirits & Digestifs'
  | 'Bar Snacks';

export interface DrinkItem {
  id: string;
  name: string;
  category: DrinkCategory;
  ingredients: string;
  price: string;
  sortOrder: number;
  available: boolean;
}

export type GalleryCategory = 'The Room' | 'Live Stage' | 'Bar & Cocktails' | 'Heritage';

export interface GalleryPhoto {
  id: string;
  title: string;
  caption?: string;
  altText: string;
  imageUrl: string;
  category: GalleryCategory;
  sortOrder: number;
  published: boolean;
}

export type EnquiryType =
  | 'Event Reservation'
  | 'Private Hire'
  | 'Birthday Party'
  | 'Corporate Event'
  | 'Christmas Party'
  | 'Promoter Hire'
  | 'Membership Application'
  | 'General Enquiry';

export type EnquiryStatus = 'New' | 'Reviewed' | 'Confirmed' | 'Archived';

export interface VenueEnquiry {
  id: string;
  enquiryType: EnquiryType;
  fullName: string;
  email: string;
  phone?: string;
  preferredDate?: string;
  preferredTime?: string;
  guestCount?: string;
  eventSlug?: string;
  message?: string;
  marketingOptIn: boolean;
  status: EnquiryStatus;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  createdAt?: string;
}

export interface OpeningHourEntry {
  day: string;
  hours: string;
  note?: string;
}

export interface VenueSettings {
  venueName: string;
  streetAddress: string;
  telephone?: string;
  whatsappNumber?: string;
  email?: string;
  instagramHandle?: string;
  hoursStatusNote: string;
  openingHours: OpeningHourEntry[];
  dressCode?: string;
  admissionPolicy?: string;
}

export interface PageOverride {
  slug: string;
  seoTitle: string;
  seoDescription: string;
  heroHeadline?: string;
  heroSubcopy?: string;
  introCopy?: string;
}

export interface RedirectRule {
  id: string;
  fromPath: string;
  toPath: string;
  statusCode: 301 | 302;
  notes?: string;
  active: boolean;
}

export type AnalyticsEventType =
  | 'booking_conversion'
  | 'private_hire_enquiry'
  | 'telephone_click'
  | 'whatsapp_click'
  | 'directions_click'
  | 'instagram_click';

export interface AnalyticsRecord {
  id: string;
  eventType: AnalyticsEventType;
  pagePath: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  createdAt?: string;
}
