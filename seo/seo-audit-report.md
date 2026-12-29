# Vetical Builds Pvt Ltd — Complete Technical SEO Audit Report

**Website**: https://www.veticalbuilds.com/
**Stack**: Next.js 16.3.0 (App Router), React 19.2.8, Sanity CMS (`2uh77idu` / `production`), Vercel
**Audit Scope**: Full codebase, Sanity live catalog (21 projects), routes, rendering, schema, sitemaps, robots, canonicals, internal linking, and Core Web Vitals signals.

---

## 1. Existing URL Inventory (Before Optimization)

| Route | Status Before | Issues Identified |
|---|---|---|
| `/` | HTTP 200 | Placeholder schema address/phone/email, missing `/og-image.jpg` (404), fake `YOUR_SEARCH_CONSOLE_CODE`, 2s blocking preloader, `template.js` hid SSR content at `opacity: 0` |
| `/projects` | HTTP 200 | Cards linked only to `/gallery?project=<slug>#gallery`, no individual project pages, no Breadcrumbs, no `ItemList` schema |
| `/gallery` | HTTP 200 | Empty `<h2>` tag, `<h4>` before `<h1>`, missing canonical when `?project=<slug>` was present |
| `/about` | HTTP 200 | Thin placeholder (`"Content for About Us page coming soon."`), broken hardcoded CSS module hash class |
| `/construction-services` | HTTP 200 | Thin placeholder (`"Content for Construction Services page coming soon."`), broken hardcoded CSS module hash class |
| `/contact` | HTTP 200 | Missing Breadcrumbs, missing `ContactPage` JSON-LD, no contextual links to Projects/Services |
| `/privacy-policy` | **HTTP 404** | Linked from Footer & MobileFooter (broken internal link) |
| `/terms-conditions` | **HTTP 404** | Linked from MobileFooter (broken internal link) |
| `/projects/[slug]` | **Did Not Exist** | Zero dedicated crawlable pages for the 21 live Sanity projects |
| `/sitemap.xml` | Broken URLs | Used non-www `https://veticalbuilds.com` (every URL 301-redirected!), missing all 21 project pages, fake `new Date()` timestamps |
| `/robots.txt` | HTTP 200 | Valid base rules, verified sitemap reference |
| `/og-image.jpg` | **HTTP 404** | Referenced in `layout.js` Twitter Card metadata, file missing from `public/` |

---

## 2. Root Causes Why Individual Pages Were Not Appearing on Google

1. **No dedicated `/projects/[slug]` routes** — all 21 projects were only viewable inside a client-side `useSearchParams()` gallery switcher on `/gallery?project=<slug>`.
2. **Sitemap pointed to redirecting non-www URLs and omitted all projects** — Google saw 6 redirecting URLs instead of 29 canonical `www` URLs.
3. **Thin placeholder pages on `/about` and `/construction-services`** — `"coming soon"` pages offer zero indexable value.
4. **Placeholder & conflicting structured data** — `layout.js` contained `"APNA ASLI STREET ADDRESS"`, `"5600XX"`, wrong phone `+919135537575`, wrong email `info@veticalbuilds.com`, wrong Instagram handle, and unverified LinkedIn link.
5. **Broken internal links** — `/privacy-policy`, `/terms-conditions`, and ignored `/projects?category=residential` / `commercial` links.
6. **LCP / rendering friction** — `template.js` rendered initial SSR HTML at `opacity: 0` and `Preloader.jsx` covered the entire viewport for 2 seconds on every page visit.

---

## 3. Changes Implemented

- **Centralized SEO Library (`src/lib/seo.js`)**: Single source of truth for `SITE_URL`, verified NAP (`COMPANY_INFO`), Sanity queries with `revalidate: 300`, text normalization (trimming trailing spaces from Sanity fields like `"Habulus tranquil "` and `"Oxyrich "`), Sanity image CDN resizing helper, and JSON-LD generators (`Organization`, `WebSite`, `RealEstateAgent` + `GeneralContractor`, `BreadcrumbList`, `FAQPage`).
- **21 Individual Project Detail Pages (`/projects/[slug]`)**: Statically generated with ISR (`generateStaticParams` + `revalidate: 300` + `dynamicParams: true`), unique title/description/H1/intro/FAQs from `src/data/projectSeo.js`, dynamic fallback for future Sanity projects, gallery previews, floor plans, brochure button (preserving lead capture + proxy download + WhatsApp redirect), related projects, Breadcrumbs, and JSON-LD.
- **Technical SEO Infrastructure**:
  - Fixed `src/app/sitemap.js` to output canonical `https://www.veticalbuilds.com` URLs including all static pages + all 21 live Sanity project pages with genuine `_updatedAt` timestamps.
  - Enhanced `src/app/robots.js` with clean `Allow: /`, `Disallow: /api/`, `host`, and canonical sitemap URL.
  - Created `src/app/opengraph-image.js` (1200×630 branded PNG via `next/og`) eliminating missing `/og-image.jpg` 404.
  - Created branded `src/app/not-found.js` for proper HTTP 404 responses and moved root `src/app/loading.js` → `src/app/gallery/loading.js` (eliminating Next.js streaming soft-404 `200 OK` responses on unknown `/projects/[slug]` URLs).
  - Cleaned `src/app/layout.js` removing all placeholder verification codes, addresses, wrong phone/email, and unverified social profiles.
  - Enabled `images.formats: ['image/avif', 'image/webp']` in `next.config.mjs`.
  - Fixed `src/app/template.js` (`initial={false}`) and `src/components/Preloader.jsx` (session-gated 650ms reveal, non-blocking for SSR HTML).
- **Rich Upgrades to Core Pages**:
  - Replaced placeholder `/about` and `/construction-services` pages with complete, keyword-targeted, branded pages with structured data (`AboutPage`, `Service`, `FAQPage`).
  - Upgraded `/` with `WebPage` schema, Bengaluru context in `Hero.jsx`, link to `/about` in `AboutPreview.jsx`, and link to `/construction-services` in `ServicesList.jsx`.
  - Upgraded `/projects` with `CollectionPage` + `ItemList` schema, Breadcrumbs, and a crawlable directory listing linking to every `/projects/[slug]`.
  - Upgraded `/gallery` to keep `?project=<slug>` sharing and rich OG tags working while setting `canonical` to `/projects/<slug>` to consolidate indexing signals and removing the empty `<h2>`.
  - Upgraded `/contact` with `ContactPage` schema, Breadcrumbs, and contextual internal links.
  - Created `/privacy-policy` and `/terms-conditions` eliminating broken footer 404 links.
- **Component Internal Linking & Accessibility Fixes**:
  - Updated `ProjectGrid.jsx` and `MobileProjectCarousel.jsx` so cards and titles link directly to `/projects/[slug]`, added descriptive image `alt` text, `loading="lazy"`, and Sanity image resizing.
  - Fixed heading hierarchy (`h4` → `p` / `h3`) in `ServicesList.jsx`, `Gallery.jsx`, `Footer.jsx`.
  - Fixed `alt="Logo"` in `MobileNavbar.jsx` and partner `alt` text in `ChannelPartners.jsx`.
  - Fixed broken `/projects?category=` links in `MobileFooter.jsx` and added missing Gallery/Terms links in `Footer.jsx`.

---

## 4. Remaining Items & Manual Actions

1. **Sanity Data Hygiene (Non-breaking, optional cleanup in Studio)**:
   - Trim trailing spaces in project names (`"Habulus tranquil "`, `"Oxyrich "`) and leading space in `" Old Madras Road East Bengaluru"`.
   - Fix typos in `type` field (`"Apparment"` on `sobha-one-world`, `"Appartment"` on `abhee-celestial-city`).
   - Add missing `price` on `abhee-celestial-city`, missing `configuration` on `evershine-stone-park`, and missing `brochure` PDFs where available.
   - Verify exact rooftop `geo` coordinates for Koramangala 5th Block office in Google Maps and refine `COMPANY_INFO.geo` if desired.
2. **Environment Variable**: Set `GOOGLE_SITE_VERIFICATION` in Vercel Environment Variables if using HTML meta tag verification (or verify via DNS TXT record — recommended).
3. **Large Local Video / Unused Assets**: `public/background_video.mp4` is ~39.9 MB and `public/projects/Habulus/coverpage.jpg` is 12240×16320 px; consider compressing `background_video.mp4` and adding a lightweight poster image to further improve mobile LCP.
4. **Google Search Console**: Submit `https://www.veticalbuilds.com/sitemap.xml` after deploying (indexing is never guaranteed immediately upon deployment; Google must crawl and evaluate pages over time).
5. **Social Profiles**: Only `instagram.com/veticalbuilds.in/` is verified on site. Add LinkedIn/YouTube/Facebook URLs to `COMPANY_INFO.sameAs` once official profiles are live.
