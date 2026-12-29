import Breadcrumbs from '@/components/Breadcrumbs';
import { COMPANY_INFO, SITE_URL } from '@/lib/seo';

export const metadata = {
  title: {
    absolute: 'Terms & Conditions | Vetical Builds Pvt Ltd',
  },
  description:
    'Review the terms and conditions governing the use of Vetical Builds Pvt Ltd website, property listings, indicative pricing, and enquiry services.',
  alternates: {
    canonical: `${SITE_URL}/terms-conditions`,
  },
};

export default function TermsPage() {
  return (
    <article
      style={{
        paddingTop: '116px',
        paddingBottom: '5rem',
        minHeight: '70vh',
        background: '#FBF9F5',
      }}
    >
      <div style={{ maxWidth: '880px', margin: '0 auto', padding: '0 2rem' }}>
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'Terms & Conditions', href: '/terms-conditions' },
          ]}
        />
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: '20px',
            padding: '2.5rem',
            border: '1px solid rgba(14, 122, 116, 0.12)',
            lineHeight: 1.8,
            color: '#3D4D4A',
          }}
        >
          <h1
            style={{
              fontFamily: 'var(--font-playfair), Georgia, serif',
              fontSize: 'clamp(1.9rem, 3.5vw, 2.6rem)',
              color: '#163830',
              marginBottom: '1rem',
            }}
          >
            Terms &amp; Conditions
          </h1>
          <p style={{ marginBottom: '1.25rem' }}>
            By accessing {SITE_URL}, you agree to these terms governing website usage and property information provided by {COMPANY_INFO.name}.
          </p>
          <h2 style={{ fontSize: '1.2rem', color: '#163830', margin: '1.5rem 0 0.5rem' }}>
            Indicative Project Information
          </h2>
          <p style={{ marginBottom: '1rem' }}>
            Images, floor plans, pricing, unit areas, amenities, approvals, and handover timelines presented on this website are indicative and for informational purposes only. Final specifications and availability are governed by the respective developer agreements and statutory filings.
          </p>
          <h2 style={{ fontSize: '1.2rem', color: '#163830', margin: '1.5rem 0 0.5rem' }}>
            Verification
          </h2>
          <p style={{ marginBottom: '1rem' }}>
            Prospective buyers and investors are encouraged to independently verify RERA registrations, title documents, approvals, and cost sheets before entering into any transaction.
          </p>
          <h2 style={{ fontSize: '1.2rem', color: '#163830', margin: '1.5rem 0 0.5rem' }}>
            Contact
          </h2>
          <p>
            {COMPANY_INFO.name}, No. 145, KHB Colony, 5th Block, Koramangala, Bengaluru, Karnataka 560095. Email:{' '}
            <a href={`mailto:${COMPANY_INFO.email}`} style={{ color: '#0E7A74' }}>
              {COMPANY_INFO.email}
            </a>.
          </p>
        </div>
      </div>
    </article>
  );
}
