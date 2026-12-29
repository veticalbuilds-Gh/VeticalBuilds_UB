# Vetical Builds — Internal Linking Architecture

## Site Hierarchy

```text
Homepage (/)
 ├── Projects Listing (/projects)
 │    ├── 21 Individual Project Pages (/projects/[slug])
 │    │    ├── Related Projects (3 same-category / Bengaluru projects)
 │    │    ├── Interactive Gallery (/gallery?project=[slug]#gallery)
 │    │    ├── Projects Listing (/projects)
 │    │    └── Book Site Visit / Contact (/contact)
 │    └── Complete Project Directory (all 21 crawlable links)
 ├── Construction Services (/construction-services)
 │    └── Contact / Consultation (/contact)
 ├── About Us (/about)
 │    ├── Projects (/projects)
 │    └── Construction Services (/construction-services)
 ├── Gallery (/gallery)
 │    └── Active Project Details (/projects/[slug])
 ├── Contact Us (/contact)
 │    ├── Projects (/projects)
 │    ├── Construction Services (/construction-services)
 │    └── About Us (/about)
 └── Legal (/privacy-policy, /terms-conditions)
```

## Crawlability Improvements Implemented
1. **Direct HTML anchor links (`<Link href="...">`)**: Project card titles, Explore buttons, and the Projects directory all use real crawlable `<a href="/projects/<slug>">` links rather than click-only JS handlers.
2. **Sitewide Navigation & Footer Coverage**:
   - Desktop & Mobile Header link to `/`, `/projects`, `/#about`, `/gallery`, `/contact`.
   - Desktop & Mobile Footer link to `/`, `/about`, `/projects`, `/gallery`, `/construction-services`, `/contact`, `/privacy-policy`, `/terms-conditions`.
3. **Contextual Body Links**:
   - Homepage `AboutPreview` links to `/about`.
   - Homepage `ServicesList` links to `/construction-services` with descriptive anchor text (*"Explore Construction Services in Bengaluru"*).
   - Every `/projects/[slug]` page links laterally to 3 related projects, upward to `/projects`, sideways to `/gallery?project=[slug]#gallery`, and toward conversion on `/contact`.
   - `/gallery` links directly back to the active project's canonical page (`/projects/[slug]`).
4. **Canonical Consolidation**: Sharing `/gallery?project=<slug>#gallery` works seamlessly for users and social previews while declaring `<link rel="canonical" href="https://www.veticalbuilds.com/projects/<slug>">` so link equity consolidates onto the dedicated project URL.
