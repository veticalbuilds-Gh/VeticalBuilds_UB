import Link from 'next/link';
import { FiArrowRight, FiHome } from 'react-icons/fi';

export const metadata = {
  title: 'Page Not Found',
  description: 'The page you are looking for could not be found on Vetical Builds.',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section
      style={{
        minHeight: '72vh',
        padding: '160px 2rem 100px',
        background: 'linear-gradient(180deg, #FBF9F5 0%, #F4F7F6 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          maxWidth: '680px',
          textAlign: 'center',
          background: '#FFFFFF',
          border: '1px solid rgba(14, 122, 116, 0.14)',
          borderRadius: '20px',
          padding: '3.5rem 2.5rem',
          boxShadow: '0 20px 50px rgba(14, 122, 116, 0.08)',
        }}
      >
        <p
          style={{
            color: '#0E7A74',
            fontSize: '0.85rem',
            fontWeight: 700,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            marginBottom: '0.75rem',
          }}
        >
          Error 404
        </p>
        <h1
          style={{
            fontFamily: 'var(--font-playfair), Georgia, serif',
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            color: '#163830',
            marginBottom: '1rem',
            lineHeight: 1.2,
          }}
        >
          This page could not be found.
        </h1>
        <p style={{ color: '#5a6b68', fontSize: '1.05rem', marginBottom: '2rem', lineHeight: 1.7 }}>
          The link you followed may have moved or no longer exists. Explore our active residential projects in Bengaluru or return to the homepage.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', justifyContent: 'center' }}>
          <Link
            href="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: '#0E7A74',
              color: '#FFFFFF',
              padding: '0.85rem 1.5rem',
              borderRadius: '999px',
              textDecoration: 'none',
              fontWeight: 600,
              fontSize: '0.95rem',
            }}
          >
            <FiHome size={16} /> Back to Home
          </Link>
          <Link
            href="/projects"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              border: '1px solid #0E7A74',
              color: '#0E7A74',
              padding: '0.85rem 1.5rem',
              borderRadius: '999px',
              textDecoration: 'none',
              fontWeight: 600,
              fontSize: '0.95rem',
            }}
          >
            Browse Projects <FiArrowRight size={16} />
          </Link>
          <Link
            href="/contact"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: '#215D4D',
              padding: '0.85rem 1.2rem',
              textDecoration: 'underline',
              fontWeight: 500,
              fontSize: '0.95rem',
            }}
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
