import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { db } from './firebase';
import type { AnalyticsEventType } from '../types/venue';

export type ConsentPreference = 'unset' | 'essential' | 'all';

const CONSENT_STORAGE_KEY = 'stmoritz_pecr_consent_v1';
const UTM_STORAGE_KEY = 'stmoritz_utm_attribution_v1';

export interface UtmAttribution {
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
}

export function getConsentPreference(): ConsentPreference {
  if (typeof window === 'undefined') return 'unset';
  const stored = window.localStorage.getItem(CONSENT_STORAGE_KEY);
  if (stored === 'essential' || stored === 'all') return stored;
  return 'unset';
}

export function setConsentPreference(pref: 'essential' | 'all'): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(CONSENT_STORAGE_KEY, pref);
  if (pref === 'all') {
    bootstrapAnalyticsScripts();
  }
}

export function captureAttributionFromUrl(): UtmAttribution {
  if (typeof window === 'undefined') {
    return { utmSource: '', utmMedium: '', utmCampaign: '' };
  }
  const params = new URLSearchParams(window.location.search);
  const src = params.get('utm_source') || '';
  const med = params.get('utm_medium') || '';
  const camp = params.get('utm_campaign') || '';

  // Also infer Instagram / Google Business Profile referral if ref query is present
  const ref = document.referrer || '';
  let inferredSource = src;
  let inferredMedium = med;
  if (!inferredSource && ref) {
    if (ref.includes('instagram.com')) {
      inferredSource = 'instagram';
      inferredMedium = 'social';
    } else if (ref.includes('google.')) {
      inferredSource = 'google';
      inferredMedium = 'organic_or_gbp';
    }
  }

  if (inferredSource || inferredMedium || camp) {
    const payload: UtmAttribution = {
      utmSource: inferredSource.slice(0, 120),
      utmMedium: inferredMedium.slice(0, 120),
      utmCampaign: camp.slice(0, 120),
    };
    window.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(payload));
    return payload;
  }

  try {
    const saved = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    if (saved) return JSON.parse(saved) as UtmAttribution;
  } catch {
    // ignore storage parse failure
  }
  return { utmSource: '', utmMedium: '', utmCampaign: '' };
}

let scriptsLoaded = false;

export function bootstrapAnalyticsScripts(): void {
  if (typeof window === 'undefined' || scriptsLoaded) return;
  if (getConsentPreference() !== 'all') return;
  scriptsLoaded = true;

  const ga4Id = (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_GA4_MEASUREMENT_ID;
  const gtmId = (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_GTM_ID;

  const win = window as unknown as {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  };
  win.dataLayer = win.dataLayer || [];

  if (ga4Id && /^G-[A-Z0-9]+$/i.test(ga4Id)) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`;
    document.head.appendChild(script);
    win.gtag = function gtag(...args: unknown[]) {
      win.dataLayer?.push(args);
    };
    win.gtag('js', new Date());
    win.gtag('config', ga4Id, { anonymize_ip: true });
  }

  if (gtmId && /^GTM-[A-Z0-9]+$/i.test(gtmId)) {
    win.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    const gtmScript = document.createElement('script');
    gtmScript.async = true;
    gtmScript.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
    document.head.appendChild(gtmScript);
  }
}

export async function trackConversion(
  eventType: AnalyticsEventType,
  pagePath: string,
): Promise<void> {
  if (typeof window === 'undefined') return;
  if (getConsentPreference() !== 'all') return;

  const attribution = captureAttributionFromUrl();
  const win = window as unknown as {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  };
  win.dataLayer = win.dataLayer || [];
  win.dataLayer.push({
    event: eventType,
    page_path: pagePath,
    utm_source: attribution.utmSource || undefined,
    utm_medium: attribution.utmMedium || undefined,
    utm_campaign: attribution.utmCampaign || undefined,
  });
  if (typeof win.gtag === 'function') {
    win.gtag('event', eventType, {
      page_path: pagePath,
      utm_source: attribution.utmSource || undefined,
      utm_medium: attribution.utmMedium || undefined,
      utm_campaign: attribution.utmCampaign || undefined,
    });
  }

  if (!db) return;
  try {
    const eventId = `evt-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    await setDoc(doc(db, 'analyticsEvents', eventId), {
      eventType,
      pagePath: pagePath.slice(0, 200) || '/',
      utmSource: attribution.utmSource,
      utmMedium: attribution.utmMedium,
      utmCampaign: attribution.utmCampaign,
      createdAt: serverTimestamp(),
    });
  } catch {
    // Non-blocking conversion telemetry failure must never break UX
  }
}
