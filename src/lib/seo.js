import { client } from '@/sanity/client';

export const SITE_URL = 'https://www.veticalbuilds.com';

export const COMPANY_INFO = {
  name: 'Vetical Builds Pvt Ltd',
  shortName: 'Vetical Builds',
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  defaultOgImage: `${SITE_URL}/opengraph-image`,
  telephone: '+91-95017-31511',
  telephoneHref: 'tel:+919501731511',
  telephoneDisplay: '+91 95017 31511',
  whatsappNumber: '919501731511',
  email: 'veticalbuilds@gmail.com',
  gstin: '29AAMCV1611R1ZN',
  address: {
    streetAddress: 'No. 145, KHB Colony, 5th Block, Koramangala',
    addressLocality: 'Bengaluru',
    addressRegion: 'Karnataka',
    postalCode: '560095',
    addressCountry: 'IN',
  },
  // Approximate Koramangala 5th Block locality coordinates
  geo: {
    latitude: 12.9352,
    longitude: 77.6245,
  },
  sameAs: ['https://www.instagram.com/veticalbuilds.in/'],
  areaServed: [
    'Bengaluru',
    'Electronic City',
    'Sarjapur Road',
    'Whitefield',
    'Koramangala',
    'South Bengaluru',
    'East Bengaluru',
    'North Bengaluru',
    'Karnataka',
  ],
};

export function absoluteUrl(path = '/') {
  if (!path) return SITE_URL;
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return normalized === '/' ? SITE_URL : `${SITE_URL}${normalized}`;
}

export function normalizeText(str = '') {
  return String(str || '').replace(/\s+/g, ' ').trim();
}

export function normalizeProjectType(type = '', name = '') {
  const t = normalizeText(type).toLowerCase();
  const n = normalizeText(name).toLowerCase();
  if (t.includes('villa') || t.includes('rowhouse') || n.includes('villa') || n.includes('mayfair') || n.includes('palazzo') || n.includes('florenne')) {
    return 'Villas';
  }
  if (t.includes('plot') || t.includes('land') || t.includes('site') || n.includes('plot')) {
    return 'Plots';
  }
  return 'Apartments';
}

export function optimizeSanityImage(url, width = 1200, quality = 80) {
  if (!url || typeof url !== 'string') return '';
  if (!url.includes('cdn.sanity.io')) return url;
  const sep = url.includes('?') ? '&' : '?';
  return `${url}${sep}w=${width}&q=${quality}&auto=format`;
}

export const PROJECT_CARD_QUERY = `*[_type == "project"] | order(_createdAt desc) {
  "id": slug.current,
  _updatedAt,
  _createdAt,
  name,
  location,
  type,
  status,
  price,
  description,
  metaDescription,
  projectSpecs,
  subTitle,
  configuration,
  sqft,
  highlightFeature,
  eoiText,
  approvals,
  possession,
  "image": coverImage.asset->url,
  "brochure": brochure.asset->url
}`;

export const PROJECT_DETAIL_QUERY = `*[_type == "project" && slug.current == $slug][0]{
  "id": slug.current,
  _updatedAt,
  _createdAt,
  name,
  location,
  type,
  status,
  price,
  description,
  metaDescription,
  projectSpecs,
  "overview": galleryOverview,
  amenities,
  subTitle,
  configuration,
  sqft,
  highlightFeature,
  eoiText,
  approvals,
  possession,
  "floorPlans": floorPlans[]{
    name,
    "img": image.asset->url
  },
  "image": coverImage.asset->url,
  "video": video.asset->url,
  "brochure": brochure.asset->url,
  "images": galleryImages[].asset->url
}`;

export const PROJECT_SLUGS_QUERY = `*[_type == "project" && defined(slug.current)]{
  "slug": slug.current,
  _updatedAt,
  name,
  type,
  location
}`;

export const GALLERY_PROJECTS_QUERY = `*[_type == "project"] | order(_createdAt desc) {
  "id": slug.current,
  _updatedAt,
  name,
  type,
  status,
  description,
  "overview": galleryOverview,
  amenities,
  "floorPlans": floorPlans[]{
    name,
    "img": image.asset->url
  },
  location,
  "image": coverImage.asset->url,
  "video": video.asset->url,
  "brochure": brochure.asset->url,
  "images": galleryImages[].asset->url
}`;

export function sanitizeProject(raw) {
  if (!raw) return null;
  return {
    ...raw,
    name: normalizeText(raw.name),
    location: normalizeText(raw.location),
    type: normalizeText(raw.type),
    status: normalizeText(raw.status),
    price: normalizeText(raw.price),
    approvals: normalizeText(raw.approvals),
    possession: normalizeText(raw.possession),
    subTitle: normalizeText(raw.subTitle),
    configuration: normalizeText(raw.configuration),
    sqft: normalizeText(raw.sqft),
    highlightFeature: normalizeText(raw.highlightFeature),
    eoiText: normalizeText(raw.eoiText),
    description: normalizeText(raw.description),
    metaDescription: normalizeText(raw.metaDescription),
    overview: normalizeText(raw.overview),
    amenities: Array.isArray(raw.amenities)
      ? raw.amenities.map((a) => normalizeText(a)).filter(Boolean)
      : [],
    images: Array.isArray(raw.images)
      ? raw.images.filter((img) => typeof img === 'string' && img.trim() !== '')
      : [],
    floorPlans: Array.isArray(raw.floorPlans)
      ? raw.floorPlans.filter((fp) => fp && fp.img)
      : [],
  };
}

export async function getAllProjects() {
  try {
    const data = await client.fetch(PROJECT_CARD_QUERY, {}, { next: { revalidate: 300 } });
    return Array.isArray(data) ? data.filter((p) => p?.id).map(sanitizeProject) : [];
  } catch (err) {
    console.error('Failed to fetch projects from Sanity:', err);
    return [];
  }
}

export async function getProjectBySlug(slug) {
  if (!slug) return null;
  try {
    const data = await client.fetch(
      PROJECT_DETAIL_QUERY,
      { slug },
      { next: { revalidate: 300 } }
    );
    return data ? sanitizeProject(data) : null;
  } catch (err) {
    console.error(`Failed to fetch project "${slug}" from Sanity:`, err);
    return null;
  }
}

export async function getAllProjectSlugs() {
  try {
    const data = await client.fetch(PROJECT_SLUGS_QUERY, {}, { next: { revalidate: 300 } });
    return Array.isArray(data) ? data.filter((item) => item?.slug) : [];
  } catch (err) {
    console.error('Failed to fetch project slugs from Sanity:', err);
    return [];
  }
}

export async function getGalleryProjects() {
  try {
    const data = await client.fetch(GALLERY_PROJECTS_QUERY, {}, { next: { revalidate: 300 } });
    return Array.isArray(data) ? data.filter((p) => p?.id).map(sanitizeProject) : [];
  } catch (err) {
    console.error('Failed to fetch gallery projects from Sanity:', err);
    return [];
  }
}

export function buildOrganizationGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: COMPANY_INFO.name,
        alternateName: COMPANY_INFO.shortName,
        url: SITE_URL,
        logo: {
          '@type': 'ImageObject',
          url: COMPANY_INFO.logo,
          width: 632,
          height: 395,
        },
        email: COMPANY_INFO.email,
        telephone: COMPANY_INFO.telephone,
        address: {
          '@type': 'PostalAddress',
          ...COMPANY_INFO.address,
        },
        sameAs: COMPANY_INFO.sameAs,
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: COMPANY_INFO.shortName,
        publisher: { '@id': `${SITE_URL}/#organization` },
        inLanguage: 'en-IN',
      },
      {
        '@type': ['RealEstateAgent', 'GeneralContractor'],
        '@id': `${SITE_URL}/#localbusiness`,
        name: COMPANY_INFO.name,
        url: SITE_URL,
        logo: COMPANY_INFO.logo,
        image: COMPANY_INFO.defaultOgImage,
        telephone: COMPANY_INFO.telephone,
        email: COMPANY_INFO.email,
        address: {
          '@type': 'PostalAddress',
          ...COMPANY_INFO.address,
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: COMPANY_INFO.geo.latitude,
          longitude: COMPANY_INFO.geo.longitude,
        },
        areaServed: COMPANY_INFO.areaServed.map((area) => ({
          '@type': 'Place',
          name: area,
        })),
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '09:00',
            closes: '18:00',
          },
        ],
        sameAs: COMPANY_INFO.sameAs,
        parentOrganization: { '@id': `${SITE_URL}/#organization` },
      },
    ],
  };
}

export function buildBreadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.href),
    })),
  };
}

export function buildFaqSchema(faqs = []) {
  if (!Array.isArray(faqs) || faqs.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };
}
