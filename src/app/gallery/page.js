import { Suspense } from 'react';
import Gallery from '@/components/Gallery';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import { getProjectSeo } from '@/data/projectSeo';
import {
  COMPANY_INFO,
  SITE_URL,
  getGalleryProjects,
  getProjectBySlug,
  optimizeSanityImage,
} from '@/lib/seo';

export const revalidate = 300;

export async function generateMetadata(props) {
  const searchParams = await props.searchParams;
  const projectParam = searchParams?.project;

  if (projectParam) {
    const project = await getProjectBySlug(projectParam);

    if (project) {
      const seo = getProjectSeo(project);
      const ogImg = project.image ? optimizeSanityImage(project.image, 1200, 82) : COMPANY_INFO.defaultOgImage;
      const galleryShareTitle = `${project.name} Gallery | Vetical Builds`;
      const galleryShareDesc = `Explore photos, walkthrough video, and amenities for ${project.name} in ${seo.displayLocation} with Vetical Builds.`;

      return {
        title: { absolute: galleryShareTitle },
        description: galleryShareDesc,
        // Consolidate search indexing onto the dedicated /projects/[slug] canonical URL
        alternates: {
          canonical: `${SITE_URL}/projects/${project.id}`,
        },
        openGraph: {
          title: galleryShareTitle,
          description: galleryShareDesc,
          url: `${SITE_URL}/gallery?project=${project.id}`,
          siteName: COMPANY_INFO.shortName,
          locale: 'en_IN',
          type: 'website',
          images: [{ url: ogImg, width: 1200, height: 630, alt: seo.altText }],
        },
        twitter: {
          card: 'summary_large_image',
          title: galleryShareTitle,
          description: galleryShareDesc,
          images: [ogImg],
        },
      };
    }
  }

  return {
    title: {
      absolute: 'Project Gallery & Walkthroughs | Vetical Builds Bangalore',
    },
    description:
      'Explore photos, interior views, and walkthrough videos of Vetical Builds residential apartments, luxury villas, and plotted communities across Bengaluru.',
    alternates: {
      canonical: `${SITE_URL}/gallery`,
    },
    openGraph: {
      title: 'Project Gallery & Walkthroughs | Vetical Builds Bangalore',
      description:
        'Browse real estate photography and cinematic walkthroughs of residential communities in Bengaluru.',
      url: `${SITE_URL}/gallery`,
      siteName: COMPANY_INFO.shortName,
      locale: 'en_IN',
      type: 'website',
      images: [
        {
          url: `${SITE_URL}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: 'Vetical Builds Project Gallery — Bengaluru',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Project Gallery & Walkthroughs | Vetical Builds Bangalore',
      description:
        'Photos and walkthrough videos of Bengaluru apartments, villas, and residential plots.',
      images: [`${SITE_URL}/opengraph-image`],
    },
  };
}

export default async function GalleryPage() {
  const projects = await getGalleryProjects();

  const gallerySchema = {
    '@context': 'https://schema.org',
    '@type': 'ImageGallery',
    '@id': `${SITE_URL}/gallery#gallery`,
    url: `${SITE_URL}/gallery`,
    name: 'Vetical Builds Project Gallery',
    description:
      'Photos and walkthrough videos of residential developments across Bengaluru by Vetical Builds Pvt Ltd.',
    isPartOf: { '@id': `${SITE_URL}/#website` },
  };

  return (
    <div style={{ paddingTop: '96px', minHeight: '60vh' }}>
      <JsonLd data={gallerySchema} />
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 2rem' }}>
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'Gallery', href: '/gallery' },
          ]}
        />
      </div>
      <Suspense fallback={<div style={{ textAlign: 'center', padding: '100px' }}>Loading Gallery...</div>}>
        <Gallery projects={projects} />
      </Suspense>
    </div>
  );
}
