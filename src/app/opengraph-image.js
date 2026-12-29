import { ImageResponse } from 'next/og';

export const alt = 'Vetical Builds Pvt Ltd — Real Estate & Construction Company in Bengaluru';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: 'linear-gradient(135deg, #102B25 0%, #0E7A74 60%, #215D4D 100%)',
          padding: '72px 84px',
          color: '#FFFFFF',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              width: '16px',
              height: '16px',
              borderRadius: '50%',
              background: '#D6B15A',
            }}
          />
          <span
            style={{
              fontSize: '26px',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: '#E6C576',
              fontWeight: 600,
            }}
          >
            Vetical Builds Pvt Ltd
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '940px' }}>
          <div
            style={{
              fontSize: '64px',
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: '-0.02em',
            }}
          >
            Real Estate & Construction in Bengaluru
          </div>
          <div
            style={{
              fontSize: '28px',
              color: 'rgba(255, 255, 255, 0.88)',
              lineHeight: 1.4,
            }}
          >
            Apartments · Luxury Villas · Residential Plots · Turnkey Construction
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid rgba(255, 255, 255, 0.22)',
            paddingTop: '28px',
            fontSize: '22px',
            color: 'rgba(255, 255, 255, 0.82)',
          }}
        >
          <span>Koramangala, Bengaluru · +91 95017 31511</span>
          <span style={{ color: '#E6C576', fontWeight: 600 }}>www.veticalbuilds.com</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
