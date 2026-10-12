import { Suspense } from 'react';
import Gallery from '@/components/Gallery';
import { client } from "@/sanity/client";

export async function generateMetadata(props) {
  const searchParams = await props.searchParams;
  const projectParam = searchParams?.project;
  
  if (projectParam) {
    const project = await client.fetch(
      `*[_type == "project" && slug.current == $slug][0]{ name, "image": coverImage.asset->url, description }`,
      { slug: projectParam }
    );
    
    if (project) {
      return {
        title: `${project.name} | Vetical Builds`,
        description: project.description || `View the premium gallery for ${project.name} by Vetical Builds.`,
        openGraph: {
          title: `${project.name} | Vetical Builds`,
          description: project.description || `View the premium gallery for ${project.name} by Vetical Builds.`,
          url: `/gallery?project=${projectParam}`,
          images: project.image ? [{ url: project.image }] : [],
        }
      };
    }
  }

  return {
    title: 'Vetical Builds Gallery | Real Estate Project Gallery',
    description: 'View the Vetical Builds project gallery featuring residential and commercial developments, spaces, designs, and project highlights.',
    alternates: { canonical: '/gallery' },
    openGraph: { title: 'Project Gallery | Vetical Builds', url: '/gallery' },
  };
}

const GALLERY_QUERY = `*[_type == "project"]{
  "id": slug.current,
  name,
  type,
  "overview": galleryOverview,
  amenities,
  "floorPlans": floorPlans[]{
    name,
    "img": image.asset->url
  },
  location,
  "video": video.asset->url,
  "brochure": brochure.asset->url,
  "images": galleryImages[].asset->url
}`;

export default async function GalleryPage() {
  const projects = await client.fetch(GALLERY_QUERY, {}, { cache: 'no-store' });

  return (
    <div style={{ paddingTop: '80px', minHeight: '60vh' }}>
      <Suspense fallback={<div style={{ textAlign: 'center', padding: '100px' }}>Loading Gallery...</div>}>
        <Gallery projects={projects} />
      </Suspense>
    </div>
  );
}
