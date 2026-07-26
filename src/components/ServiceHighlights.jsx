import React from 'react';
import { Tv, Music } from 'lucide-react';

export default function ServiceHighlights() {
  return (
    <section id="highlights" className="section-spacing" style={{ borderTop: '1px solid var(--border-hairline)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 3.5rem auto' }}>
          <span style={{ fontSize: '0.8rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--accent-wood)', fontWeight: '600' }}>
            ✦ Live Experiences ✦
          </span>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#ffffff', marginTop: '0.5rem', fontWeight: '400' }}>
            Cricket & Live Music
          </h2>
        </div>

        {/* ONLY Featured Cards for IPL & Music Jamming */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2.5rem',
            maxWidth: '900px',
            margin: '0 auto',
          }}
        >
          {/* IPL Highlight Card */}
          <div
            style={{
              background: 'linear-gradient(135deg, rgba(28, 20, 14, 0.9) 0%, rgba(18, 14, 11, 0.85) 100%)',
              border: '1px solid var(--accent-wood)',
              borderRadius: '20px',
              padding: '2.2rem',
              backdropFilter: 'blur(16px)',
              boxShadow: '0 20px 45px rgba(217, 160, 91, 0.15)',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '1.4rem',
            }}
          >
            <div
              style={{
                width: '58px',
                height: '58px',
                borderRadius: '16px',
                background: 'rgba(217, 160, 91, 0.18)',
                border: '1px solid var(--accent-wood)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Tv size={30} color="var(--accent-wood)" />
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--accent-wood)', fontWeight: '600', marginBottom: '0.4rem' }}>
                Seasonal Special
              </div>
              <h3 style={{ fontSize: '1.4rem', color: '#ffffff', fontWeight: '500', marginBottom: '0.5rem', fontFamily: 'var(--font-serif)' }}>
                Live Screening of IPL Matches
              </h3>
              <p style={{ color: '#dfd7cc', fontSize: '0.92rem', lineHeight: '1.6', fontWeight: '400' }}>
                Catch every thrilling IPL match live on big screen in our outdoor garden dining setting during cricket season with hot snacks & drinks.
              </p>
            </div>
          </div>

          {/* Music Jamming Highlight Card */}
          <div
            style={{
              background: 'linear-gradient(135deg, rgba(28, 20, 14, 0.9) 0%, rgba(18, 14, 11, 0.85) 100%)',
              border: '1px solid var(--accent-wood)',
              borderRadius: '20px',
              padding: '2.2rem',
              backdropFilter: 'blur(16px)',
              boxShadow: '0 20px 45px rgba(217, 160, 91, 0.15)',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '1.4rem',
            }}
          >
            <div
              style={{
                width: '58px',
                height: '58px',
                borderRadius: '16px',
                background: 'rgba(217, 160, 91, 0.18)',
                border: '1px solid var(--accent-wood)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Music size={30} color="var(--accent-wood)" />
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--accent-wood)', fontWeight: '600', marginBottom: '0.4rem' }}>
                Community & Vibe
              </div>
              <h3 style={{ fontSize: '1.4rem', color: '#ffffff', fontWeight: '500', marginBottom: '0.5rem', fontFamily: 'var(--font-serif)' }}>
                Music & Jamming Sessions
              </h3>
              <p style={{ color: '#dfd7cc', fontSize: '0.92rem', lineHeight: '1.6', fontWeight: '400' }}>
                Unwind with live acoustic music performances, acoustic jam sessions, and local talent in our relaxed evening garden setup.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
