# St Moritz Soho — Technical SEO Audit, GBP Strategy & Deployment Guide

## 1. Competitor Benchmark Summary
| Venue | Key Strength Identified | Applied & Improved for St Moritz Soho |
| :--- | :--- | :--- |
| **Ronnie Scott’s** | Deep artist/event schema & dedicated event URLs | Every event has its own SSR `/events/:slug` page with `MusicEvent` JSON-LD, performers, availability, and direct reservation form. |
| **SOMA Soho** | Clean subterranean bar positioning & reservation flow | Dedicated `/late-night-bar-soho` & `/post-theatre-drinks` landing pages with immediate mobile reservation capture. |
| **Louche Soho** | Multi-occasion private hire & live music positioning | Separate indexable intent pages (`/private-hire`, `/birthday-parties`, `/corporate-events`, `/christmas-parties`, `/venue-hire-for-promoters`). |
| **The Social** | Independent heritage + grassroots music credibility | Editorial 1960–present timeline (`/history-of-st-moritz`) celebrating Armin “Sweety” Lötscher, *Gaz’s Rockin’ Blues*, and *Blow Up*. |
| **Ain’t Nothin’ But** | Unambiguous door & admission clarity | Explicit upfront notice: open to the public for scheduled nights & tables, with optional Early-Access Membership. |
| **The Box Soho** | Discretion & VIP table enquiry workflow | Streamlined booth/bottle enquiry capture with zero clutter and discreet Wardour Street editorial tone. |
| **100 Club** | Historic London venue authority & press archive | Documented press attributions (*Time Out*, *Evening Standard*, *VICE*, *Resident Advisor*) without fabricated reviews. |

---

## 2. Before-and-After SEO Audit (`stmoritzsoho.co.uk`)
| Audit Area | Previous `stmoritzsoho.co.uk` State | Redesigned Build |
| :--- | :--- | :--- |
| **Architecture & Indexation** | 6 URLs in sitemap (`/`, `/events`, `/membership`, `/menu`, `/enquiry`, `/careers`); `/menu` rendered empty client-side text in raw HTML. | 18+ individually indexable SSR pages + individual `/events/:slug` routes with full HTML content on initial server response. |
| **`robots.txt`** | Syntax error (`User-agent: *Allow: /Sitemap: ...` concatenated onto one line). | Valid multi-line `robots.txt` allowing `/` and blocking `/admin` & `/api/`, referencing dynamic `/sitemap.xml`. |
| **Admin Isolation** | `/admin/login` linked in footer without explicit `noindex` header. | `/admin` enforces `<meta name="robots" content="noindex, nofollow" />` and HTTP `X-Robots-Tag: noindex, nofollow`. |
| **Structured Data** | No `NightClub`, `MusicEvent`, `BreadcrumbList`, or `FAQPage` JSON-LD. | Server-injected JSON-LD: `NightClub`/`LocalBusiness`/`MusicVenue`, `Organization`, `WebSite`, `BreadcrumbList`, `MusicEvent`, and `FAQPage`. |
| **URL & Redirect Hygiene** | Generic `/menu` and `/enquiry` slugs. | Descriptive SEO slugs (`/cocktails-and-drinks-menu`, `/contact-and-directions`, `/whats-on`) with 301 permanent redirects from legacy paths. |
| **Brand Protection** | Ambiguity around upstairs dining vs. club. | Explicit distinction across Homepage, Heritage, FAQ, and Location: St Moritz Soho (downstairs nightclub) operates independently from Meyhane restaurant. |

---

## 3. Google Business Profile (GBP) Optimisation Plan
- **Primary Category:** `Night club`
- **Secondary Categories:** `Live music venue`, `Cocktail bar`, `Event venue`, `Bar`
- **Consistent NAP:**
  - **Name:** `St Moritz Soho`
  - **Address:** `159 Wardour Street, Soho, London W1F 8WL`
  - **Telephone:** `+44 20 7734 3324`
  - **Website:** `https://www.stmoritzsoho.co.uk/?utm_source=google&utm_medium=organic&utm_campaign=gbp`
- **Services to List:** Live Music Nights, Vinyl DJ Club Nights, Late-Night Cocktails, Private Venue Hire, Birthday Booth Reservations, Corporate & Film Wrap Events, Promoter Venue Hire.
- **Photos & Event Posts:** Upload high-resolution interior, stage, vinyl booth, entrance, and cocktail photography; publish weekly GBP Event Posts linking directly to `/events/<slug>?utm_source=gbp&utm_medium=post`.

---

## 4. `stmoritzclub.co.uk` Permanent Redirect Migration Strategy
If the business retains DNS/hosting control over `stmoritzclub.co.uk`:
1. Configure a **301 Moved Permanently** rule at the DNS/edge level preserving path equity:
   - `https://stmoritzclub.co.uk/` → `https://www.stmoritzsoho.co.uk/` (301)
   - `https://www.stmoritzclub.co.uk/` → `https://www.stmoritzsoho.co.uk/` (301)
   - `/about*` or `/history*` → `https://www.stmoritzsoho.co.uk/history-of-st-moritz` (301)
   - `/events*` or `/listings*` → `https://www.stmoritzsoho.co.uk/whats-on` (301)
   - `/contact*` → `https://www.stmoritzsoho.co.uk/contact-and-directions` (301)
   - Wildcard fallback `/*` → `https://www.stmoritzsoho.co.uk/` (301)
2. Ensure valid SSL certificates for both apex and `www` on `stmoritzclub.co.uk` so HTTPS backlinks never trigger browser security warnings prior to redirect.
3. Verify both properties in Google Search Console and use the Change of Address tool if `stmoritzclub.co.uk` remains verified.

---

## 5. Missing Information Flagged for Management Approval
1. **Regular Weekly Licensing / Closing Hours:** Currently framed as event-led relaunch timings (`What’s On`). Update day-by-day hours in `/admin` → *Hours & Contact* once confirmed.
2. **Official WhatsApp Business Number:** Left empty until management confirms an official number in `/admin` → *Hours & Contact*.
3. **Google Place ID:** Required to embed verified live GBP star ratings and review excerpts via Places API rather than external links.

---

## 6. Deployment Instructions (Vercel / Node SSR)
1. **Environment Variables:** Set `APP_URL=https://www.stmoritzsoho.co.uk`, plus optional `VITE_GA4_MEASUREMENT_ID` and `VITE_GTM_ID`.
2. **Build Command:** `npm run build` (outputs `dist/client` and SSR bundle `dist/server`).
3. **Start Command:** `npm run start` (`node server.ts` on Node 22+ serving Express SSR on `process.env.PORT || 3000`).
4. **Firebase Rules:** Deploy `firestore.rules` via Firebase CLI (`firebase deploy --only firestore:rules`) and add your production domain (`www.stmoritzsoho.co.uk`) to Firebase Authentication → Authorized Domains.
5. **Search Console:** Submit `https://www.stmoritzsoho.co.uk/sitemap.xml` after DNS cutover.
