import Breadcrumbs from '@/components/Breadcrumbs';
import { COMPANY_INFO, SITE_URL } from '@/lib/seo';

export const metadata = {
  title: {
    absolute: 'Privacy Policy | Vetical Builds Pvt Ltd',
  },
  description:
    'Read the privacy policy for Vetical Builds Pvt Ltd explaining how enquiry and brochure download details are collected, used, and protected.',
  alternates: {
    canonical: `${SITE_URL}/privacy-policy`,
  },
};

export default function PrivacyPolicyPage() {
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
            { name: 'Privacy Policy', href: '/privacy-policy' },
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
            Privacy Policy
          </h1>
          <p style={{ marginBottom: '1.25rem' }}>
            {COMPANY_INFO.name} respects your privacy. This policy describes how we handle information submitted through {SITE_URL}.
          </p>
          <h2 style={{ fontSize: '1.2rem', color: '#163830', margin: '1.5rem 0 0.5rem' }}>
            Information We Collect
          </h2>
          <p style={{ marginBottom: '1rem' }}>
            When you submit a contact enquiry or request a project brochure, we may collect your name, email address, phone number, project of interest, and message.
          </p>
          <h2 style={{ fontSize: '1.2rem', color: '#163830', margin: '1.5rem 0 0.5rem' }}>
            How We Use Your Information
          </h2>
          <p style={{ marginBottom: '1rem' }}>
            Submitted details are used solely to deliver requested brochures, respond to property or construction enquiries, schedule site visits, and provide follow-up support. We do not sell your personal contact details to third parties.
          </p>
          <h2 style={{ fontSize: '1.2rem', color: '#163830', margin: '1.5rem 0 0.5rem' }}>
            Contact Us
          </h2>
          <p>
            For questions regarding your data, contact {COMPANY_INFO.name} at{' '}
            <a href={`mailto:${COMPANY_INFO.email}`} style={{ color: '#0E7A74' }}>
              {COMPANY_INFO.email}
            </a>{' '}
            or call{' '}
            <a href={COMPANY_INFO.telephoneHref} style={{ color: '#0E7A74' }}>
              {COMPANY_INFO.telephoneDisplay}
            </a>.
          </p>
        </div>
      </div>
    </article>
  );
}
