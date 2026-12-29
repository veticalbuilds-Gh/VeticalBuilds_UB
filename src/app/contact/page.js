import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import MobileContactSection from "@/components/MobileContactSection";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { COMPANY_INFO, SITE_URL } from "@/lib/seo";

export const metadata = {
  title: {
    absolute: "Contact Vetical Builds | Real Estate Office Koramangala",
  },
  description:
    "Contact Vetical Builds Pvt Ltd in Koramangala, Bengaluru. Call +91 95017 31511 for site visits, apartments, villas, plots & construction enquiries.",
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
  openGraph: {
    title: "Contact Vetical Builds | Real Estate Office Koramangala",
    description:
      "Reach Vetical Builds Pvt Ltd in Koramangala, Bengaluru for property enquiries, floor plans, brochures, and guided site visits.",
    url: `${SITE_URL}/contact`,
    siteName: COMPANY_INFO.shortName,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Contact Vetical Builds Pvt Ltd — Koramangala, Bengaluru",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Vetical Builds | Real Estate Office Koramangala",
    description:
      "Book a site visit or discuss construction services in Bengaluru. Call +91 95017 31511.",
    images: [`${SITE_URL}/opengraph-image`],
  },
};

export default function ContactPage() {
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${SITE_URL}/contact#contactpage`,
    url: `${SITE_URL}/contact`,
    name: "Contact Vetical Builds Pvt Ltd",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    mainEntity: { "@id": `${SITE_URL}/#localbusiness` },
    inLanguage: "en-IN",
  };

  return (
    <div style={{ paddingTop: "106px", paddingBottom: "100px", minHeight: "80vh", backgroundColor: "var(--bg-off-white)" }}>
      <JsonLd data={contactSchema} />
      <div style={{ maxWidth: "1440px", margin: "0 auto", padding: "0 2rem" }}>
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Contact Us", href: "/contact" },
          ]}
        />
        <ContactForm />
        <div
          style={{
            marginTop: "2.5rem",
            display: "flex",
            flexWrap: "wrap",
            gap: "1rem",
            justifyContent: "center",
          }}
        >
          <Link href="/projects" style={{ color: "#0E7A74", fontWeight: 600, textDecoration: "underline" }}>
            Browse Bengaluru Residential Projects
          </Link>
          <span style={{ color: "#94A3A0" }}>·</span>
          <Link href="/construction-services" style={{ color: "#0E7A74", fontWeight: 600, textDecoration: "underline" }}>
            Explore Construction Services
          </Link>
          <span style={{ color: "#94A3A0" }}>·</span>
          <Link href="/about" style={{ color: "#0E7A74", fontWeight: 600, textDecoration: "underline" }}>
            About Vetical Builds
          </Link>
        </div>
      </div>
      <MobileContactSection />
    </div>
  );
}
