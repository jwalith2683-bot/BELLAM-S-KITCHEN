import React from 'react';

export default function OurStory() {
  return (
    <section id="story" className="section-spacing" style={{ borderTop: '1px solid var(--border-hairline)' }}>
      <div className="container" style={{ maxWidth: '840px', textAlign: 'center' }}>
        
        <div
          style={{
            background: 'rgba(14, 10, 8, 0.8)',
            backdropFilter: 'blur(16px)',
            border: '1px solid var(--border-hairline)',
            borderRadius: '24px',
            padding: '3rem 2.5rem',
            boxShadow: '0 20px 50px rgba(0,0,0,0.7)',
          }}
        >
          <span style={{ fontSize: '0.8rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--accent-wood)', fontWeight: '600' }}>
            ✦ Our Philosophy ✦
          </span>

          <h2
            style={{
              fontSize: 'clamp(2.2rem, 4vw, 3.4rem)',
              color: '#ffffff',
              marginTop: '0.8rem',
              marginBottom: '2rem',
              fontWeight: '400',
              lineHeight: '1.25',
              textShadow: '0 2px 10px rgba(0,0,0,0.9)',
            }}
          >
            Traditional Flavors <br />
            <span style={{ fontStyle: 'italic', color: 'var(--accent-wood)' }}>Crafted with Simplicity</span>
          </h2>

          <p
            style={{
              color: '#e8ded1',
              fontSize: '1.08rem',
              lineHeight: '1.8',
              marginBottom: '3rem',
              fontWeight: '400',
              textShadow: '0 1px 6px rgba(0,0,0,0.9)',
            }}
          >
            At <strong>BELLAM'S KITCHEN</strong>, we honor culinary heritage with pure ingredients, authentic A2 desi ghee, slow-roasted spices, and traditional recipes. From morning tiffin rituals to evening Biryanis, every plate is prepared fresh to order.
          </p>

          {/* Stats Row */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '2rem',
              borderTop: '1px solid var(--border-hairline)',
              paddingTop: '2.5rem',
            }}
          >
            <div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2.4rem', color: 'var(--accent-wood)', fontWeight: '400' }}>
                100%
              </div>
              <div style={{ fontSize: '0.8rem', letterSpacing: '0.08em', color: '#b8ac9e', textTransform: 'uppercase', marginTop: '0.2rem', fontWeight: '500' }}>
                Pure Desi Ghee
              </div>
            </div>

            <div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2.4rem', color: 'var(--accent-wood)', fontWeight: '400' }}>
                50+
              </div>
              <div style={{ fontSize: '0.8rem', letterSpacing: '0.08em', color: '#b8ac9e', textTransform: 'uppercase', marginTop: '0.2rem', fontWeight: '500' }}>
                Menu Specialties
              </div>
            </div>

            <div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2.4rem', color: 'var(--accent-wood)', fontWeight: '400' }}>
                4.9 ★
              </div>
              <div style={{ fontSize: '0.8rem', letterSpacing: '0.08em', color: '#b8ac9e', textTransform: 'uppercase', marginTop: '0.2rem', fontWeight: '500' }}>
                Patron Rating
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
