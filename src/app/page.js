import Hero from "@/components/Hero";
import AboutPreview from "@/components/AboutPreview";
import ProjectGrid from "@/components/ProjectGrid";
import ServicesList from "@/components/ServicesList";
import ChannelPartners from "@/components/ChannelPartners";
import TeamSection from "@/components/TeamSection";
import ContactForm from "@/components/ContactForm";
import MobileContactSection from "@/components/MobileContactSection";
import JsonLd from "@/components/JsonLd";
import { COMPANY_INFO, SITE_URL, getAllProjects } from "@/lib/seo";

export const revalidate = 300;

export const metadata = {
  title: {
    absolute: "Real Estate Company in Bangalore | Vetical Builds Pvt Ltd",
  },
  description:
    "Vetical Builds Pvt Ltd is a real estate and construction company in Bangalore offering apartments, luxury villas, BDA plots, and turnkey homes.",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "Real Estate Company in Bangalore | Vetical Builds Pvt Ltd",
    description:
      "Explore residential apartments, luxury villas, plotted enclaves, and construction services in Bengaluru with Vetical Builds Pvt Ltd.",
    url: SITE_URL,
    siteName: COMPANY_INFO.shortName,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Vetical Builds Pvt Ltd — Real Estate & Construction Company in Bengaluru",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Real Estate Company in Bangalore | Vetical Builds Pvt Ltd",
    description:
      "Apartments, luxury villas, residential plots, and turnkey construction across Bengaluru.",
    images: [`${SITE_URL}/opengraph-image`],
  },
};

export default async function Home() {
  const projects = await getAllProjects();

  const homePageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/#webpage`,
    url: SITE_URL,
    name: "Real Estate Company in Bangalore | Vetical Builds Pvt Ltd",
    description:
      "Vetical Builds Pvt Ltd is a real estate and construction company in Bangalore offering apartments, luxury villas, BDA plots, and turnkey homes.",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#localbusiness` },
    inLanguage: "en-IN",
  };

  return (
    <>
      <JsonLd data={homePageSchema} />
      <Hero />
      <AboutPreview />
      <ChannelPartners />
      <ProjectGrid projects={projects} headingLevel="h2" />
      <ServicesList />
      <TeamSection />
      <ContactForm variant="section" headingLevel="h2" />
      <MobileContactSection />
    </>
  );
}
