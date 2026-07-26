import React from 'react';
import { ArrowUp, MapPin, ExternalLink, ShoppingBag, UtensilsCrossed } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer id="contact" style={{ borderTop: '1px solid var(--border-hairline)', paddingTop: '5rem', paddingBottom: '3rem' }}>
      <div className="container">
        
        {/* Delivery Partners Strip */}
        <div
          style={{
            background: 'rgba(18, 13, 9, 0.85)',
            backdropFilter: 'blur(16px)',
            border: '1px solid var(--border-wood)',
            borderRadius: '20px',
            padding: '2rem 2.5rem',
            marginBottom: '4rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1.5rem',
            boxShadow: '0 20px 45px rgba(0,0,0,0.6)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
            <div
              style={{
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                background: 'rgba(217, 160, 91, 0.18)',
                border: '1px solid var(--accent-wood)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--accent-wood)',
                flexShrink: 0,
              }}
            >
              <ShoppingBag size={24} />
            </div>
            <div>
              <div style={{ fontSize: '1.25rem', color: '#ffffff', fontWeight: '500', fontFamily: 'var(--font-serif)' }}>
                Order Online for Home Delivery
              </div>
              <div style={{ fontSize: '0.88rem', color: '#dfd7cc', marginTop: '0.2rem' }}>
                We are available on <strong>Zomato</strong> & <strong>Swiggy</strong> for fast doorstep delivery.
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <span
              style={{
                background: '#cb202d',
                color: '#ffffff',
                padding: '0.6rem 1.4rem',
                borderRadius: '9999px',
                fontSize: '0.88rem',
                fontWeight: '600',
                letterSpacing: '0.05em',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                boxShadow: '0 4px 15px rgba(203, 32, 45, 0.4)',
              }}
            >
              <span>zomato</span>
            </span>

            <span
              style={{
                background: '#fc8019',
                color: '#ffffff',
                padding: '0.6rem 1.4rem',
                borderRadius: '9999px',
                fontSize: '0.88rem',
                fontWeight: '600',
                letterSpacing: '0.05em',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                boxShadow: '0 4px 15px rgba(252, 128, 25, 0.4)',
              }}
            >
              <span>SWIGGY</span>
            </span>
          </div>
        </div>

        {/* Main Footer Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '3.5rem', marginBottom: '4rem' }}>
          
          {/* Brand */}
          <div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', color: '#ffffff', marginBottom: '0.8rem', fontWeight: '400', textShadow: '0 2px 8px rgba(0,0,0,0.9)' }}>
              BELLAM'S <span style={{ color: 'var(--accent-wood)' }}>KITCHEN</span>
            </div>
            <p style={{ color: '#dfd7cc', fontSize: '0.88rem', lineHeight: '1.7', fontWeight: '400' }}>
              Artisanal South Indian Tiffins, Hyderabadi Dum Biryani, Live IPL Match Screenings & Music Jamming Sessions in a relaxed garden vibe.
            </p>
          </div>

          {/* Opening Hours */}
          <div>
            <div style={{ fontSize: '0.78rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent-wood)', marginBottom: '1rem', fontWeight: '600' }}>
              Hours of Operation
            </div>
            <div style={{ color: '#dfd7cc', fontSize: '0.88rem', display: 'flex', flexDirection: 'column', gap: '0.4rem', fontWeight: '400' }}>
              <div>Breakfast: 07:30 AM – 11:30 AM</div>
              <div>Lunch: 12:00 PM – 04:00 PM</div>
              <div>Dinner: 06:30 PM – 11:00 PM</div>
              <div style={{ color: '#ffffff', marginTop: '0.4rem', fontWeight: '500' }}>Open 7 Days a Week</div>
            </div>
          </div>

          {/* Location & Google Maps Address */}
          <div>
            <div style={{ fontSize: '0.78rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent-wood)', marginBottom: '1rem', fontWeight: '600' }}>
              Location & Google Maps
            </div>
            <div style={{ color: '#dfd7cc', fontSize: '0.88rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontWeight: '400' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                <MapPin size={16} color="var(--accent-wood)" style={{ flexShrink: 0, marginTop: '3px' }} />
                <span><strong>Bellam's Kitchen</strong>, Medak Road, Hyderabad, Telangana</span>
              </div>
              <div style={{ color: '#b8ac9e', fontSize: '0.8rem', paddingLeft: '1.4rem' }}>
                Free Customer Parking Lot + Ample Street Parking
              </div>
              <a
                href="https://www.google.com/maps/place/Bellam's+Kitchen/@17.5706027,78.4225595,17z"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-minimal"
                style={{ marginTop: '0.6rem', padding: '0.4rem 1rem', fontSize: '0.78rem', display: 'inline-flex', alignItems: 'center', gap: '0.4rem', width: 'fit-content' }}
              >
                <span>View on Google Maps</span>
                <ExternalLink size={13} />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom line */}
        <div
          style={{
            borderTop: '1px solid var(--border-hairline)',
            paddingTop: '1.8rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '0.8rem',
            color: '#b8ac9e',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          <div>© {new Date().getFullYear()} BELLAM'S KITCHEN. All Rights Reserved. Available on Zomato & Swiggy.</div>

          <button
            onClick={scrollToTop}
            style={{
              background: 'none',
              border: 'none',
              color: '#dfd7cc',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontSize: '0.8rem',
            }}
          >
            <span>Back to Top</span>
            <ArrowUp size={14} />
          </button>
        </div>

      </div>
    </footer>
  );
}
