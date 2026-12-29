import { Suspense } from "react";
import Link from "next/link";
import ProjectGrid from "@/components/ProjectGrid";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { COMPANY_INFO, SITE_URL, getAllProjects } from "@/lib/seo";

export const revalidate = 300;

export const metadata = {
  title: {
    absolute: "Residential Projects in Bangalore | Vetical Builds",
  },
  description:
    "Browse residential projects in Bangalore by Vetical Builds: apartments in Electronic City, luxury villas off Sarjapur & Whitefield, and BDA-approved plots.",
  alternates: {
    canonical: `${SITE_URL}/projects`,
  },
  openGraph: {
    title: "Residential Projects in Bangalore | Vetical Builds",
    description:
      "Filter apartments, luxury villas, and plotted communities across Electronic City, Whitefield, Sarjapur Road, and North & South Bengaluru.",
    url: `${SITE_URL}/projects`,
    siteName: COMPANY_INFO.shortName,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Residential Projects in Bangalore — Vetical Builds",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Residential Projects in Bangalore | Vetical Builds",
    description:
      "Apartments, villas, and residential plots across prime Bengaluru corridors.",
    images: [`${SITE_URL}/opengraph-image`],
  },
};

export default async function ProjectsPage() {
  const projects = await getAllProjects();

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/projects#collection`,
    url: `${SITE_URL}/projects`,
    name: "Residential Projects in Bangalore | Vetical Builds",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: projects.length,
      itemListElement: projects.map((p, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `${SITE_URL}/projects/${p.id}`,
        name: p.name,
      })),
    },
  };

  return (
    <div style={{ paddingTop: "106px", minHeight: "60vh", background: "#FBF9F5" }}>
      <JsonLd data={itemListSchema} />
      <div style={{ maxWidth: "1380px", margin: "0 auto", padding: "0 2rem" }}>
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Projects", href: "/projects" },
          ]}
        />
      </div>

      <Suspense fallback={<div style={{ textAlign: "center", padding: "80px" }}>Loading Projects...</div>}>
        <ProjectGrid projects={projects} headingLevel="h1" />
      </Suspense>

      {/* Complete crawlable directory of all projects for SEO discoverability */}
      {projects.length > 0 && (
        <section
          aria-label="All Bengaluru Property Listings"
          style={{
            maxWidth: "1380px",
            margin: "0 auto",
            padding: "0 2rem 5rem",
          }}
        >
          <div
            style={{
              background: "#FFFFFF",
              border: "1px solid rgba(14, 122, 116, 0.12)",
              borderRadius: "18px",
              padding: "2rem",
            }}
          >
            <h2
              style={{
                fontFamily: "var(--font-playfair), Georgia, serif",
                fontSize: "1.5rem",
                color: "#163830",
                marginBottom: "1rem",
              }}
            >
              Complete Bengaluru Project Directory
            </h2>
            <p style={{ color: "#5A6B68", marginBottom: "1.25rem", fontSize: "0.96rem" }}>
              Jump directly to any project page for specifications, amenities, floor plans, brochures, and site visit scheduling.
            </p>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                gap: "0.65rem 1.25rem",
              }}
            >
              {projects.map((p) => (
                <li key={`dir-${p.id}`}>
                  <Link
                    href={`/projects/${p.id}`}
                    style={{
                      color: "#0E7A74",
                      textDecoration: "none",
                      fontSize: "0.94rem",
                      fontWeight: 500,
                    }}
                  >
                    {p.name}
                    {p.location ? ` — ${p.location}` : ""}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </div>
  );
}
