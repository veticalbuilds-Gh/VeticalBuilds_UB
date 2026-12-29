import Link from 'next/link';
import { FiHome, FiBriefcase, FiKey, FiEdit3, FiCheck, FiArrowUpRight, FiPhoneCall } from 'react-icons/fi';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import { COMPANY_INFO, SITE_URL, buildFaqSchema } from '@/lib/seo';
import styles from './page.module.css';

export const metadata = {
  title: {
    absolute: 'Construction Company in Bangalore | Turnkey Services',
  },
  description:
    'Vetical Builds Pvt Ltd delivers residential construction, commercial buildings, turnkey projects, and architecture & interior design across Bengaluru.',
  alternates: {
    canonical: `${SITE_URL}/construction-services`,
  },
  openGraph: {
    title: 'Construction Company in Bangalore | Turnkey Services',
    description:
      'End-to-end residential, commercial, turnkey construction, and architecture & interior design services in Bengaluru.',
    url: `${SITE_URL}/construction-services`,
    siteName: COMPANY_INFO.shortName,
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: 'Construction Services in Bangalore — Vetical Builds',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Construction Company in Bangalore | Turnkey Services',
    description:
      'Residential, commercial, turnkey construction, and architectural interiors in Bengaluru.',
    images: [`${SITE_URL}/opengraph-image`],
  },
};

const SERVICES = [
  {
    icon: FiHome,
    title: 'Residential Construction',
    description:
      'Custom villas, independent houses, duplexes, and residential apartment buildings constructed with disciplined structural standards, quality materials, and transparent milestone reporting.',
    points: [
      'Independent houses & bespoke luxury villas',
      'RCC / MIVAN structural planning & execution',
      'Site supervision & material quality checks',
    ],
  },
  {
    icon: FiBriefcase,
    title: 'Commercial Construction',
    description:
      'Modern office spaces, retail buildings, and commercial complexes engineered for functionality, code compliance, energy efficiency, and long-term asset performance in Bengaluru.',
    points: [
      'Office buildings, showrooms & retail spaces',
      'MEP coordination & statutory compliance',
      'Schedule-focused project management',
    ],
  },
  {
    icon: FiKey,
    title: 'Turnkey Projects',
    description:
      'Single-point accountability from site study, architectural drawings, and approvals through civil execution, finishing, and final handover.',
    points: [
      'Design-to-handover execution under one team',
      'Clear cost estimates & stage-wise billing',
      'Coordinated civil, electrical & plumbing delivery',
    ],
  },
  {
    icon: FiEdit3,
    title: 'Architecture & Interior Design',
    description:
      'Space-efficient architectural planning, 3D elevation concepts, and bespoke interiors tailored to natural light, ventilation, and contemporary family living.',
    points: [
      'Floor plans, Vastu-aligned layouts & 3D elevations',
      'Residential & office interior fit-outs',
      'Material selection, lighting & custom woodwork',
    ],
  },
];

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Site Assessment & Brief',
    desc: 'Understanding plot dimensions, soil and setback norms, budget goals, and lifestyle or commercial space requirements.',
  },
  {
    num: '02',
    title: 'Design & Estimation',
    desc: 'Preparing floor plans, elevations, structural drawings, and a clear bill of quantities before site mobilization.',
  },
  {
    num: '03',
    title: 'Disciplined Execution',
    desc: 'Foundation, superstructure, MEP, and finishing managed with regular site inspections and progress updates.',
  },
  {
    num: '04',
    title: 'Quality Check & Handover',
    desc: 'Final snag checks, testing of electrical and plumbing systems, and timely key handover.',
  },
];

const FAQS = [
  {
    q: 'Does Vetical Builds handle turnkey house construction in Bangalore?',
    a: 'Yes. We provide end-to-end turnkey construction covering architectural design, structural planning, civil work, interiors, and final handover across Bengaluru.',
  },
  {
    q: 'Can I request a consultation if I already own a residential plot?',
    a: 'Yes. Share your plot location, dimensions, and requirements via our contact page or call +91 95017 31511 to schedule an initial site consultation.',
  },
  {
    q: 'Do you take up commercial and office construction projects?',
    a: 'Yes. Alongside residential villas and homes, we undertake commercial buildings, office interiors, and retail construction projects in Bengaluru.',
  },
];

export default function ServicesPage() {
  const faqSchema = buildFaqSchema(FAQS);
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE_URL}/construction-services#service`,
    name: 'Construction & Turnkey Building Services in Bengaluru',
    provider: { '@id': `${SITE_URL}/#localbusiness` },
    areaServed: {
      '@type': 'City',
      name: 'Bengaluru',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Vetical Builds Construction Services',
      itemListElement: SERVICES.map((s) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: s.title,
          description: s.description,
        },
      })),
    },
  };

  return (
    <div className={styles.page}>
      <JsonLd data={serviceSchema} />
      {faqSchema && <JsonLd data={faqSchema} />}

      <div className={styles.container}>
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'Construction Services', href: '/construction-services' },
          ]}
        />

        <header className={styles.hero}>
          <span className={styles.eyebrow}>Our Expertise</span>
          <h1 className={styles.title}>
            Residential, Commercial &amp; Turnkey Construction Services in Bangalore
          </h1>
          <p className={styles.lead}>
            Whether you are building an independent villa on your plot, developing a commercial workspace, or planning bespoke interiors, Vetical Builds Pvt Ltd delivers structured engineering, transparent costing, and dependable execution across Bengaluru.
          </p>
        </header>

        <section className={styles.serviceGrid} aria-label="Construction Services Offered">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <div key={service.title} className={styles.serviceCard}>
                <div className={styles.iconBox}>
                  <Icon aria-hidden="true" />
                </div>
                <h2 className={styles.serviceTitle}>{service.title}</h2>
                <p className={styles.serviceDesc}>{service.description}</p>
                <ul className={styles.bullets}>
                  {service.points.map((pt) => (
                    <li key={pt} className={styles.bulletItem}>
                      <FiCheck className={styles.bulletIcon} aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionHeading}>How We Deliver Your Project</h2>
          <div className={styles.processGrid}>
            {PROCESS_STEPS.map((step) => (
              <div key={step.num} className={styles.processStep}>
                <span className={styles.stepNum}>STEP {step.num}</span>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionHeading}>Construction Services FAQs</h2>
          <div className={styles.faqList}>
            {FAQS.map((faq, idx) => (
              <details key={idx} className={styles.faqItem} open={idx === 0}>
                <summary className={styles.faqQuestion}>{faq.q}</summary>
                <p className={styles.faqAnswer}>{faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className={styles.ctaBanner}>
          <div>
            <h2 className={styles.ctaTitle}>Planning to Build in Bengaluru?</h2>
            <p className={styles.ctaText}>
              Speak with our team in Koramangala for a project consultation, or explore ready plots and residential developments.
            </p>
          </div>
          <div className={styles.ctaActions}>
            <Link href="/contact" className={styles.primaryBtn}>
              Request Consultation <FiArrowUpRight aria-hidden="true" />
            </Link>
            <a href={COMPANY_INFO.telephoneHref} className={styles.secondaryBtn}>
              <FiPhoneCall aria-hidden="true" /> {COMPANY_INFO.telephoneDisplay}
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
