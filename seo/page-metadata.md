# Vetical Builds — Page Metadata Registry

All pages use `https://www.veticalbuilds.com` as the canonical host (matching the 301 redirect in `next.config.mjs`). No meta keywords tag is used. Social images default to `/opengraph-image` (1200×630 PNG) or each project's resized Sanity cover image.

| # | URL | Title Tag | Meta Description | Canonical | Robots | Schema |
|---|---|---|---|---|---|---|
| 1 | `/` | `Real Estate Company in Bangalore \| Vetical Builds Pvt Ltd` | `Vetical Builds Pvt Ltd is a real estate and construction company in Bangalore offering apartments, luxury villas, BDA plots, and turnkey homes.` | `https://www.veticalbuilds.com` | `index, follow` | `Organization`, `WebSite`, `RealEstateAgent`+`GeneralContractor`, `WebPage` |
| 2 | `/projects` | `Residential Projects in Bangalore \| Vetical Builds` | `Browse residential projects in Bangalore by Vetical Builds: apartments in Electronic City, luxury villas off Sarjapur & Whitefield, and BDA-approved plots.` | `https://www.veticalbuilds.com/projects` | `index, follow` | `BreadcrumbList`, `CollectionPage` + `ItemList` |
| 3 | `/construction-services` | `Construction Company in Bangalore \| Turnkey Services` | `Vetical Builds Pvt Ltd delivers residential construction, commercial buildings, turnkey projects, and architecture & interior design across Bengaluru.` | `https://www.veticalbuilds.com/construction-services` | `index, follow` | `BreadcrumbList`, `Service`, `FAQPage` |
| 4 | `/about` | `About Vetical Builds Pvt Ltd \| Real Estate in Bangalore` | `Learn about Vetical Builds Pvt Ltd, our leadership team, mission, and real estate development and construction expertise in Koramangala, Bengaluru.` | `https://www.veticalbuilds.com/about` | `index, follow` | `BreadcrumbList`, `AboutPage` |
| 5 | `/contact` | `Contact Vetical Builds \| Real Estate Office Koramangala` | `Contact Vetical Builds Pvt Ltd in Koramangala, Bengaluru. Call +91 95017 31511 for site visits, apartments, villas, plots & construction enquiries.` | `https://www.veticalbuilds.com/contact` | `index, follow` | `BreadcrumbList`, `ContactPage` |
| 6 | `/gallery` | `Project Gallery & Walkthroughs \| Vetical Builds Bangalore` | `Explore photos, interior views, and walkthrough videos of Vetical Builds residential apartments, luxury villas, and plotted communities across Bengaluru.` | `https://www.veticalbuilds.com/gallery` | `index, follow` | `BreadcrumbList`, `ImageGallery` |
| 7 | `/gallery?project=<slug>` | `<Project Name> Gallery \| Vetical Builds` | `Explore photos, walkthrough video, and amenities for <Project Name> in <Location> with Vetical Builds.` | `https://www.veticalbuilds.com/projects/<slug>` | `index, follow` | Consolidates to `/projects/<slug>` |
| 8 | `/privacy-policy` | `Privacy Policy \| Vetical Builds Pvt Ltd` | `Read the privacy policy for Vetical Builds Pvt Ltd explaining how enquiry and brochure download details are collected, used, and protected.` | `https://www.veticalbuilds.com/privacy-policy` | `index, follow` | `BreadcrumbList` |
| 9 | `/terms-conditions` | `Terms & Conditions \| Vetical Builds Pvt Ltd` | `Review the terms and conditions governing the use of Vetical Builds Pvt Ltd website, property listings, indicative pricing, and enquiry services.` | `https://www.veticalbuilds.com/terms-conditions` | `index, follow` | `BreadcrumbList` |

## Individual Project Metadata (21 Pages)

All 21 project pages are configured in [`src/data/projectSeo.js`](../src/data/projectSeo.js) and automatically emit:
- Self-referencing canonical: `https://www.veticalbuilds.com/projects/<slug>`
- OpenGraph + Twitter `summary_large_image` using the project's actual Sanity cover image
- `BreadcrumbList`, `WebPage` (`about: Place`), and `FAQPage` JSON-LD
- Unique title, meta description, H1, intro copy, FAQs, and image `alt` text

Any future project published in Sanity automatically receives unique metadata via the dynamic fallback inside `getProjectSeo()` and is included in `/sitemap.xml` on the next revalidation cycle.
