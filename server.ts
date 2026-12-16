import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import {
  DEFAULT_VENUE_SETTINGS,
  INITIAL_REDIRECTS,
} from './src/data/venueData.ts';
import {
  getRouteMeta,
  renderHeadTagsHtml,
  resolveBaseUrl,
  ROUTE_META_MAP,
} from './src/seo/metadata.ts';
import type {
  DrinkItem,
  GalleryPhoto,
  PageOverride,
  RedirectRule,
  VenueEvent,
  VenueSettings,
} from './src/types/venue.ts';

function resolveRootDir(): string {
  const cwd = process.cwd();
  if (
    fs.existsSync(path.resolve(cwd, 'dist/client/index.html')) ||
    fs.existsSync(path.resolve(cwd, 'package.json'))
  ) {
    return cwd;
  }
  return import.meta.dirname;
}

const rootDir = resolveRootDir();
const isVercel = Boolean(process.env.VERCEL);
const isProd = process.env.NODE_ENV === 'production' || isVercel;

interface FirebaseAppletCfg {
  projectId: string;
  apiKey: string;
  firestoreDatabaseId: string;
}

interface CachedFirestorePublicData {
  fetchedAt: number;
  events: VenueEvent[];
  drinks: DrinkItem[];
  gallery: GalleryPhoto[];
  settings: VenueSettings;
  overrides: Record<string, PageOverride>;
  redirects: RedirectRule[];
}

let cache: CachedFirestorePublicData | null = null;

function readFirebaseConfig(): FirebaseAppletCfg | null {
  try {
    const cfgPath = path.resolve(rootDir, 'firebase-applet-config.json');
    if (!fs.existsSync(cfgPath)) return null;
    return JSON.parse(fs.readFileSync(cfgPath, 'utf8')) as FirebaseAppletCfg;
  } catch {
    return null;
  }
}

function decodeFirestoreValue(val: Record<string, unknown> | undefined): unknown {
  if (!val) return undefined;
  if ('stringValue' in val) return val.stringValue;
  if ('booleanValue' in val) return val.booleanValue;
  if ('integerValue' in val) return Number(val.integerValue);
  if ('doubleValue' in val) return Number(val.doubleValue);
  if ('timestampValue' in val) return val.timestampValue;
  if ('arrayValue' in val) {
    const arr = (val.arrayValue as { values?: Array<Record<string, unknown>> })?.values || [];
    return arr.map((item) => decodeFirestoreValue(item));
  }
  if ('mapValue' in val) {
    const fields = (val.mapValue as { fields?: Record<string, Record<string, unknown>> })?.fields || {};
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(fields)) {
      out[k] = decodeFirestoreValue(v);
    }
    return out;
  }
  return undefined;
}

function decodeFirestoreDoc(docObj: { name?: string; fields?: Record<string, Record<string, unknown>> }) {
  const id = docObj.name ? docObj.name.split('/').pop() || '' : '';
  const data: Record<string, unknown> = { id };
  if (docObj.fields) {
    for (const [k, v] of Object.entries(docObj.fields)) {
      data[k] = decodeFirestoreValue(v);
    }
  }
  return data;
}

async function runPublicBooleanQuery(
  cfg: FirebaseAppletCfg,
  collectionId: string,
  fieldPath: string,
): Promise<Array<Record<string, unknown>>> {
  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(cfg.projectId)}/databases/${encodeURIComponent(cfg.firestoreDatabaseId)}/documents:runQuery?key=${encodeURIComponent(cfg.apiKey)}`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 1800);
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        structuredQuery: {
          from: [{ collectionId }],
          where: {
            fieldFilter: {
              field: { fieldPath },
              op: 'EQUAL',
              value: { booleanValue: true },
            },
          },
          limit: 60,
        },
      }),
      signal: controller.signal,
    });
    if (!res.ok) return [];
    const rows = (await res.json()) as Array<{
      document?: { name?: string; fields?: Record<string, Record<string, unknown>> };
    }>;
    return rows.filter((r) => r.document).map((r) => decodeFirestoreDoc(r.document!));
  } catch {
    return [];
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchPublicDoc(
  cfg: FirebaseAppletCfg,
  collectionId: string,
  docId: string,
): Promise<Record<string, unknown> | null> {
  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(cfg.projectId)}/databases/${encodeURIComponent(cfg.firestoreDatabaseId)}/documents/${encodeURIComponent(collectionId)}/${encodeURIComponent(docId)}?key=${encodeURIComponent(cfg.apiKey)}`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 1500);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) return null;
    const docObj = (await res.json()) as {
      name?: string;
      fields?: Record<string, Record<string, unknown>>;
    };
    return docObj.fields ? decodeFirestoreDoc(docObj) : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

async function getServerVenueData(): Promise<CachedFirestorePublicData> {
  const now = Date.now();
  if (cache && now - cache.fetchedAt < 30_000) {
    return cache;
  }

  const cfg = readFirebaseConfig();
  if (!cfg || !cfg.projectId || cfg.projectId === 'remixed-project-id') {
    return {
      fetchedAt: now,
      events: [],
      drinks: [],
      gallery: [],
      settings: DEFAULT_VENUE_SETTINGS,
      overrides: {},
      redirects: INITIAL_REDIRECTS,
    };
  }

  const todayIso = new Date().toISOString().slice(0, 10);
  const [rawEvents, rawDrinks, rawGallery, rawSettings, rawRedirects] = await Promise.all([
    runPublicBooleanQuery(cfg, 'events', 'published'),
    runPublicBooleanQuery(cfg, 'drinks', 'available'),
    runPublicBooleanQuery(cfg, 'gallery', 'published'),
    fetchPublicDoc(cfg, 'venueSettings', 'public'),
    runPublicBooleanQuery(cfg, 'redirects', 'active'),
  ]);

  const events: VenueEvent[] = (rawEvents as unknown as VenueEvent[])
    .filter((e) => e.published && typeof e.date === 'string' && e.date >= todayIso)
    .sort((a, b) => a.date.localeCompare(b.date));

  const drinks: DrinkItem[] = (rawDrinks as unknown as DrinkItem[])
    .filter((d) => d.available)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  const gallery: GalleryPhoto[] = (rawGallery as unknown as GalleryPhoto[])
    .filter((g) => g.published)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  const settings: VenueSettings = rawSettings
    ? (rawSettings as unknown as VenueSettings)
    : DEFAULT_VENUE_SETTINGS;

  const redirects: RedirectRule[] =
    rawRedirects.length > 0
      ? (rawRedirects as unknown as RedirectRule[]).filter((r) => r.active)
      : INITIAL_REDIRECTS;

  cache = {
    fetchedAt: now,
    events,
    drinks,
    gallery,
    settings,
    overrides: {},
    redirects,
  };
  return cache;
}

function getBaseUrl(req: express.Request): string {
  const proto = (req.headers['x-forwarded-proto'] as string) || req.protocol || 'https';
  const host = (req.headers['x-forwarded-host'] as string) || req.get('host') || 'www.stmoritzsoho.co.uk';
  return resolveBaseUrl(`${proto}://${host}`);
}

export async function createApp(): Promise<express.Express> {
  const app = express();
  app.set('trust proxy', true);

  let vite: Awaited<ReturnType<typeof import('vite')['createServer']>> | null = null;
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);
  } else {
    const clientDir = path.resolve(rootDir, 'dist/client');
    app.use(
      '/assets',
      express.static(path.resolve(clientDir, 'assets'), {
        maxAge: '1y',
        immutable: true,
      }),
    );
    app.use(express.static(clientDir, { index: false }));
    app.use('/src/assets', express.static(path.resolve(clientDir, 'src/assets')));
  }

  app.get('/robots.txt', (req, res) => {
    const baseUrl = getBaseUrl(req);
    res.type('text/plain').send(
      [
        'User-agent: *',
        'Allow: /',
        'Disallow: /admin',
        'Disallow: /member/login',
        'Disallow: /api/',
        '',
        `Sitemap: ${baseUrl}/sitemap.xml`,
        '',
      ].join('\n'),
    );
  });

  app.get('/sitemap.xml', async (req, res) => {
    const baseUrl = getBaseUrl(req);
    const data = await getServerVenueData();
    const today = new Date().toISOString().slice(0, 10);

    const staticUrls = Object.values(ROUTE_META_MAP)
      .filter((r) => !r.noindex)
      .map((r) => ({
        loc: `${baseUrl}${r.slug === '/' ? '' : r.slug}`,
        lastmod: today,
        changefreq: r.slug === '/' || r.slug === '/whats-on' ? 'daily' : 'weekly',
        priority: r.slug === '/' ? '1.0' : r.slug === '/whats-on' ? '0.9' : '0.8',
      }));

    const eventUrls = data.events
      .filter((e) => e.published && e.date >= today)
      .map((e) => ({
        loc: `${baseUrl}/events/${e.slug}`,
        lastmod: today,
        changefreq: 'daily',
        priority: '0.85',
      }));

    const allUrls = [...staticUrls, ...eventUrls];
    const xml = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...allUrls.map(
        (u) =>
          `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`,
      ),
      '</urlset>',
    ].join('\n');

    res.set('Cache-Control', 'public, max-age=300');
    res.type('application/xml').send(xml);
  });

  app.use('*', async (req, res, next) => {
    const url = req.originalUrl;
    const cleanPath = url.split('?')[0] || '/';
    const normalizedPath = cleanPath === '/' ? '/' : cleanPath.replace(/\/+$/, '');

    try {
      const data = await getServerVenueData();

      const redirect = data.redirects.find(
        (r) => r.active && r.fromPath === normalizedPath,
      );
      if (redirect && (redirect.toPath.startsWith('/') || redirect.toPath.startsWith('https://'))) {
        return res.redirect(redirect.statusCode === 302 ? 302 : 301, redirect.toPath);
      }

      const baseUrl = getBaseUrl(req);
      let template: string;
      let renderFn: (url: string, initialData: Record<string, unknown>) => string;

      if (!isProd && vite) {
        template = fs.readFileSync(path.resolve(rootDir, 'index.html'), 'utf8');
        template = await vite.transformIndexHtml(url, template);
        const mod = await vite.ssrLoadModule('/src/entry-server.tsx');
        renderFn = mod.render;
      } else {
        template = fs.readFileSync(path.resolve(rootDir, 'dist/client/index.html'), 'utf8');
        const entryServerUrl = pathToFileURL(path.resolve(rootDir, 'dist/server/entry-server.js')).href;
        const mod = await import(entryServerUrl);
        renderFn = mod.render;
      }

      const routeInfo = getRouteMeta(normalizedPath, baseUrl, data.events, data.overrides);
      const headTags = renderHeadTagsHtml(normalizedPath, baseUrl, data.events, data.overrides);
      const appHtml = renderFn(normalizedPath, {
        initialEvents: data.events,
        initialDrinks: data.drinks,
        initialGallery: data.gallery,
        initialSettings: data.settings,
        initialOverrides: data.overrides,
      });

      const html = template
        .replace('<!--ssr-head-->', headTags)
        .replace('<!--ssr-outlet-->', appHtml);

      if (routeInfo.meta.noindex || routeInfo.isNotFound) {
        res.set('X-Robots-Tag', 'noindex, nofollow');
      } else {
        res.set('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
      }

      const status = routeInfo.isNotFound ? 404 : 200;
      res.status(status).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(html);
    } catch (err) {
      if (!isProd && vite) {
        vite.ssrFixStacktrace(err as Error);
      }
      next(err);
    }
  });

  return app;
}

let appPromise: Promise<express.Express> | null = null;

export default async function handler(req: express.Request, res: express.Response) {
  if (!appPromise) {
    appPromise = createApp();
  }
  const app = await appPromise;
  return app(req, res);
}

if (!isVercel) {
  createApp().then((app) => {
    const port = Number(process.env.PORT) || 3000;
    app.listen(port, '0.0.0.0', () => {
      console.log(`St Moritz Soho server listening on http://0.0.0.0:${port}`);
    });
  });
}
