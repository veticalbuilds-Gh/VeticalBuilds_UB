# Google Indexing & Deployment Checklist — Vetical Builds

> Note: A valid sitemap and clean technical SEO make pages **eligible and easy** for Google to crawl and index, but actual indexing occurs only after deployment and Googlebot crawling.

## Pre-Deployment Verification
- [x] `npm run build` succeeds with zero errors
- [x] `/sitemap.xml` outputs canonical `https://www.veticalbuilds.com` URLs including all 21 live project pages with genuine `_updatedAt` timestamps
- [x] `/robots.txt` allows crawling public pages, blocks `/api/`, and references `https://www.veticalbuilds.com/sitemap.xml`
- [x] `/opengraph-image` returns HTTP 200 (1200×630 PNG)
- [x] Every indexable page returns HTTP 200 with unique `<title>`, unique `<meta name="description">`, one `<h1>`, and a self-canonical URL
- [x] `/gallery?project=<slug>` retains rich social previews while canonicalizing to `/projects/<slug>`
- [x] Nonexistent URLs and unknown `/projects/<slug>` return HTTP 404
- [x] No placeholder schema values (`APNA ASLI STREET ADDRESS`, `5600XX`, `YOUR_SEARCH_CONSOLE_CODE`, wrong phone) remain in codebase
- [x] Footer links `/privacy-policy` and `/terms-conditions` resolve to HTTP 200
- [x] Brochure lead capture modal + proxy auto-download + WhatsApp redirect remain untouched and functional

## Deployment Steps (Vercel)
1. Ensure environment variables are set in Vercel Project Settings:
   - `SANITY_API_TOKEN` (required for lead/enquiry saves)
   - `GOOGLE_SITE_VERIFICATION` *(optional, only if verifying GSC via meta tag)*
2. Commit and push changes to the production branch connected to Vercel.
3. Confirm `https://veticalbuilds.com` returns a **301** redirect to `https://www.veticalbuilds.com`.
4. Spot-check live URLs after deploy:
   - `https://www.veticalbuilds.com/sitemap.xml`
   - `https://www.veticalbuilds.com/robots.txt`
   - `https://www.veticalbuilds.com/opengraph-image`
   - `https://www.veticalbuilds.com/projects/habulus-tranquil`
   - `https://www.veticalbuilds.com/nonexistent-url-check` (must return 404)

## Google Search Console Actions Required
1. Add a **Domain property** (`veticalbuilds.com`) or **URL-prefix property** (`https://www.veticalbuilds.com/`) in Google Search Console.
2. Verify ownership via DNS TXT record (recommended) or `GOOGLE_SITE_VERIFICATION` env var.
3. Go to **Sitemaps** → submit `https://www.veticalbuilds.com/sitemap.xml` and confirm status shows **Success** with 29 discovered URLs.
4. Run **URL Inspection → Request Indexing** for priority pages first:
   - `/`
   - `/projects`
   - `/construction-services`
   - `/about`
   - `/contact`
   - Flagship projects (`/projects/habulus-tranquil`, `/projects/the-lake-terrace`, `/projects/sobha-one-world`, `/projects/mahendra-solterra`, `/projects/provident-botanico-puravankara-group`, etc.)
5. Validate structured data on live URLs using Google's **Rich Results Test** and **Schema Markup Validator**.
6. Monitor **Page Indexing**, **Core Web Vitals**, and **Enhancements** weekly for the first 4–6 weeks.
7. Set up/verify **Google Business Profile** for Vetical Builds Pvt Ltd at `No. 145, KHB Colony, 5th Block, Koramangala, Bengaluru, Karnataka 560095` with phone `+91 95017 31511` and website `https://www.veticalbuilds.com/`.
