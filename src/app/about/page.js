import Link from 'next/link';
import { FiArrowUpRight, FiCheckCircle } from 'react-icons/fi';
import Breadcrumbs from '@/components/Breadcrumbs';
import TeamSection from '@/components/TeamSection';
import ChannelPartners from '@/components/ChannelPartners';
import JsonLd from '@/components/JsonLd';
import { COMPANY_INFO, SITE_URL } from '@/lib/seo';
import styles from './page.module.css';

export const metadata = {
  title: {
    absolute: 'About Vetical Builds Pvt Ltd | Real Estate in Bangalore',
  },
  description:
    'Learn about Vetical Builds Pvt Ltd, our leadership team, mission, and real estate development and construction expertise in Koramangala, Bengaluru.',
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
  openGraph: {
    title: 'About Vetical Builds Pvt Ltd | Real Estate in Bangalore',
    description:
      'Meet the directors and team behind Vetical Builds Pvt Ltd, headquartered in Koramangala, Bengaluru.',
    url: `${SITE_URL}/about`,
    siteName: COMPANY_INFO.shortName,
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: 'About Vetical Builds Pvt Ltd — Bengaluru',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Vetical Builds Pvt Ltd | Real Estate in Bangalore',
    description:
      'Leadership, mission, and real estate advisory & construction expertise in Bengaluru.',
    images: [`${SITE_URL}/opengraph-image`],
  },
};

export default function AboutPage() {
  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': `${SITE_URL}/about#aboutpage`,
    url: `${SITE_URL}/about`,
    name: 'About Vetical Builds Pvt Ltd',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    mainEntity: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en-IN',
  };

  return (
    <div className={styles.page}>
      <JsonLd data={aboutSchema} />

      <div className={styles.container}>
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'About Us', href: '/about' },
          ]}
        />

        <header className={styles.hero}>
          <span className={styles.eyebrow}>About Vetical Builds Pvt Ltd</span>
          <h1 className={styles.title}>
            Real Estate Development &amp; Construction Rooted in Bengaluru
          </h1>
          <p className={styles.lead}>
            Vetical Builds Pvt Ltd is a Bengaluru-based real estate and construction company headquartered in Koramangala 5th Block. We connect homebuyers and investors with carefully vetted apartments, luxury villas, and plotted communities across high-growth corridors while delivering residential, commercial, and turnkey construction services built for lasting value.
          </p>
        </header>

        <section className={styles.cardGrid} aria-label="Mission and Vision">
          <div className={styles.card}>
            <h2 className={styles.cardTitle}>Our Vision</h2>
            <p className={styles.cardText}>
              To be a trusted name in Bengaluru real estate and construction by setting high standards in transparent advisory, thoughtful architecture, durable engineering, and long-term customer relationships.
            </p>
          </div>
          <div className={styles.card}>
            <h2 className={styles.cardTitle}>Our Mission</h2>
            <p className={styles.cardText}>
              To simplify property ownership and construction through honest project documentation, curated developer partnerships, on-site guidance, and disciplined execution from concept to handover.
            </p>
          </div>
        </section>

        <section className={styles.highlights}>
          <h2 className={styles.sectionHeading}>What We Do in Bengaluru</h2>
          <ul className={styles.list}>
            <li className={styles.listItem}>
              <FiCheckCircle className={styles.listIcon} aria-hidden="true" />
              <span>Curated 1, 2, 3 &amp; 4 BHK apartments in Electronic City, Whitefield, Sarjapur Road, and North Bengaluru.</span>
            </li>
            <li className={styles.listItem}>
              <FiCheckCircle className={styles.listIcon} aria-hidden="true" />
              <span>Gated community luxury villas and rowhouses in South and East Bengaluru.</span>
            </li>
            <li className={styles.listItem}>
              <FiCheckCircle className={styles.listIcon} aria-hidden="true" />
              <span>Plotted residential enclaves and land advisory near major IT and infrastructure corridors.</span>
            </li>
            <li className={styles.listItem}>
              <FiCheckCircle className={styles.listIcon} aria-hidden="true" />
              <span>Residential construction, commercial spaces, turnkey projects, and architectural interiors.</span>
            </li>
          </ul>
        </section>

        <section className={styles.companyStrip} aria-label="Registered Company Details">
          <div className={styles.infoBox}>
            <p className={styles.infoLabel}>Registered Office</p>
            <p className={styles.infoValue}>
              No. 145, KHB Colony, 5th Block, Koramangala, Bengaluru, Karnataka 560095
            </p>
          </div>
          <div className={styles.infoBox}>
            <p className={styles.infoLabel}>Direct Contact</p>
            <p className={styles.infoValue}>
              {COMPANY_INFO.telephoneDisplay}
              <br />
              {COMPANY_INFO.email}
            </p>
          </div>
          <div className={styles.infoBox}>
            <p className={styles.infoLabel}>GSTIN</p>
            <p className={styles.infoValue}>{COMPANY_INFO.gstin}</p>
          </div>
        </section>
      </div>

      <ChannelPartners />
      <TeamSection />

      <div className={styles.container}>
        <section className={styles.ctaBanner}>
          <div>
            <h2 className={styles.ctaTitle}>Ready to Explore Properties or Start Building?</h2>
            <p className={styles.ctaText}>
              Browse our curated residential developments across Bengaluru or speak with our team about turnkey construction.
            </p>
          </div>
          <div className={styles.ctaActions}>
            <Link href="/projects" className={styles.primaryBtn}>
              View All Projects <FiArrowUpRight aria-hidden="true" />
            </Link>
            <Link href="/construction-services" className={styles.secondaryBtn}>
              Construction Services
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
