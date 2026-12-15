# St Moritz Soho — Technical SEO & Vercel Deployment Notes

## 1. Architecture & Indexation
- **SSR & Dynamic Metadata:** Server-side renders unique `<title>`, `<meta name="description">`, `<link rel="canonical">`, Open Graph tags, and JSON-LD structured data (`NightClub`/`MusicVenue`, `Organization`, `WebSite`, `BreadcrumbList`, `FAQPage`, and `MusicEvent`/`Event` for confirmed future events) per route.
- **`/robots.txt` & `/sitemap.xml`:** Dynamically served by Express (`server.ts`) disallowing `/admin`, `/member/login`, and `/api/`, while including only public indexable routes and confirmed future events.
- **Noindex Hygiene:** `/admin`, `/member/login`, and 404 responses return `X-Robots-Tag: noindex, nofollow` and `<meta name="robots" content="noindex, nofollow" />`.
- **Legacy Redirects:** Permanent 301 redirects preserve legacy routes (`/events` -> `/whats-on`, `/menu` -> `/cocktails-and-drinks-menu`, `/enquiry` -> `/contact-and-directions`, `/book` -> `/request-a-table`, `/privacy-policy` -> `/privacy`, `/admin/login` -> `/admin`).

---

## 2. Deployment on Vercel (`vercel.json` + `api/index.ts`)
1. **Serverless SSR Entry:** `vercel.json` sets `"framework": null`, packages `dist/**` and `firebase-applet-config.json` into `api/index.ts`, and rewrites incoming requests through Express SSR (`server.ts`).
2. **Environment Variables:** None required—canonical URLs resolve automatically from incoming request headers and Firebase client/REST settings come from `firebase-applet-config.json`.
3. **Build Command:** `bun run build` (runs `vite build --outDir dist/client && vite build --ssr src/entry-server.tsx --outDir dist/server`).
4. **Firebase Console:** Ensure `www.stmoritzsoho.co.uk` and your `.vercel.app` domain are added to **Firebase Authentication -> Settings -> Authorized domains** for `/admin` Google Sign-In.
5. **Search Console:** Submit `https://www.stmoritzsoho.co.uk/sitemap.xml` after cutover.
