import React from 'react';
import { ArrowDown, ArrowUpRight, Tv, Music, Sparkles } from 'lucide-react';

export default function HeroSlider() {
  return (
    <section
      id="hero"
      style={{
        minHeight: '88vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        position: 'relative',
        paddingTop: '7rem',
      }}
    >
      <div className="container" style={{ textAlign: 'center', maxWidth: '840px' }}>
        
        {/* Subtle Tag */}
        <div
          style={{
            fontSize: '0.85rem',
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            color: 'var(--accent-wood)',
            marginBottom: '1.8rem',
            fontWeight: '600',
            textShadow: '0 2px 10px rgba(0,0,0,0.9)',
          }}
        >
          ✦ Bellam's Kitchen ✦
        </div>

        {/* Main Editorial Headline */}
        <h1
          style={{
            fontSize: 'clamp(2.6rem, 6vw, 4.8rem)',
            lineHeight: '1.12',
            fontWeight: '400',
            color: '#ffffff',
            marginBottom: '1.4rem',
            letterSpacing: '-0.02em',
            textShadow: '0 3px 16px rgba(0, 0, 0, 0.95), 0 0 30px rgba(0, 0, 0, 0.9)',
          }}
        >
          Artisanal Tiffins, <br />
          <span style={{ fontStyle: 'italic', color: 'var(--accent-wood)', fontWeight: '400' }}>
            Hyderabadi Biryani
          </span> & Beverages
        </h1>

        {/* Featured Highlight Pills for IPL & Music Jamming */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '1rem',
            flexWrap: 'wrap',
            marginBottom: '1.8rem',
          }}
        >
          <div
            style={{
              background: 'rgba(217, 160, 91, 0.15)',
              border: '1px solid var(--accent-wood)',
              padding: '0.45rem 1.1rem',
              borderRadius: '9999px',
              fontSize: '0.85rem',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontWeight: '500',
              backdropFilter: 'blur(8px)',
              boxShadow: '0 4px 15px rgba(217, 160, 91, 0.2)',
            }}
          >
            <Tv size={16} color="var(--accent-wood)" />
            <span>Live IPL Season Screening</span>
          </div>

          <div
            style={{
              background: 'rgba(217, 160, 91, 0.15)',
              border: '1px solid var(--accent-wood)',
              padding: '0.45rem 1.1rem',
              borderRadius: '9999px',
              fontSize: '0.85rem',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontWeight: '500',
              backdropFilter: 'blur(8px)',
              boxShadow: '0 4px 15px rgba(217, 160, 91, 0.2)',
            }}
          >
            <Music size={16} color="var(--accent-wood)" />
            <span>Music & Jamming Sessions</span>
          </div>
        </div>

        {/* Subtitle Line */}
        <p
          style={{
            color: '#e8ded1',
            fontSize: 'clamp(1.05rem, 2vw, 1.2rem)',
            lineHeight: '1.7',
            maxWidth: '640px',
            margin: '0 auto 2.5rem auto',
            fontWeight: '400',
            textShadow: '0 2px 8px rgba(0, 0, 0, 0.95)',
          }}
        >
          Authentic Ghee Dosas, Succulent Chicken Dum Biryani, Indo-Chinese Wok Specialities & Refreshing Mojitos in a relaxed garden atmosphere.
        </p>

        {/* Actions */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.2rem' }}>
          <a href="#menu" className="btn-gold">
            <span>Explore Complete Menu</span>
            <ArrowUpRight size={16} />
          </a>
        </div>

        {/* Minimal Feature Bar */}
        <div
          style={{
            marginTop: '4rem',
            padding: '1rem 2rem',
            borderTop: '1px solid var(--border-hairline)',
            background: 'rgba(12, 9, 7, 0.55)',
            backdropFilter: 'blur(12px)',
            borderRadius: '9999px',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1.8rem',
            color: '#ffffff',
            fontSize: '0.83rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            fontWeight: '500',
            whiteSpace: 'nowrap',
          }}
        >
          <span>Outdoor Seating</span>
          <span style={{ color: 'var(--accent-wood)' }}>•</span>
          <span>Dine-in & Takeaway</span>
          <span style={{ color: 'var(--accent-wood)' }}>•</span>
          <span>Free Parking Lot</span>
        </div>

      </div>

      {/* Down Arrow */}
      <div style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', opacity: 0.6 }}>
        <a href="#story" style={{ color: '#ffffff' }}>
          <ArrowDown size={20} />
        </a>
      </div>
    </section>
  );
}
