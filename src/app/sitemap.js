import { SITE_URL, getAllProjectSlugs } from '@/lib/seo';

export const revalidate = 3600;

export default async function sitemap() {
  const projectSlugs = await getAllProjectSlugs();

  // Compute genuine latest project update timestamp for dynamic listing pages
  const latestProjectDate = projectSlugs.reduce((latest, item) => {
    const dt = item?._updatedAt ? new Date(item._updatedAt) : null;
    if (dt && !Number.isNaN(dt.getTime()) && (!latest || dt > latest)) {
      return dt;
    }
    return latest;
  }, null);

  const staticPages = [
    {
      url: `${SITE_URL}/`,
      ...(latestProjectDate ? { lastModified: latestProjectDate } : {}),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/projects`,
      ...(latestProjectDate ? { lastModified: latestProjectDate } : {}),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/construction-services`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/about`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/contact`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/gallery`,
      ...(latestProjectDate ? { lastModified: latestProjectDate } : {}),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/privacy-policy`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms-conditions`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  const projectPages = projectSlugs.map((item) => ({
    url: `${SITE_URL}/projects/${encodeURIComponent(item.slug)}`,
    ...(item._updatedAt ? { lastModified: new Date(item._updatedAt) } : {}),
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  return [...staticPages, ...projectPages];
}
