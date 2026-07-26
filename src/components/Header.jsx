import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 900,
        transition: 'all 0.4s ease',
        background: isScrolled ? 'rgba(12, 9, 7, 0.94)' : 'rgba(12, 9, 7, 0.5)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: isScrolled ? '1px solid var(--border-hairline)' : '1px solid rgba(255,255,255,0.05)',
        padding: isScrolled ? '1.1rem 0' : '1.8rem 0',
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        
        {/* Brand Name */}
        <a href="#hero" style={{ textDecoration: 'none', color: '#ffffff', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', letterSpacing: '0.08em', fontWeight: '600', textShadow: '0 2px 8px rgba(0,0,0,0.9)' }}>
            BELLAM'S <span style={{ color: 'var(--accent-wood)' }}>KITCHEN</span>
          </span>
        </a>

        {/* Minimal Nav Links */}
        <nav style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }} className="desktop-nav">
          <a href="#story" className="minimal-link">Story</a>
          <a href="#highlights" className="minimal-link">Live Events</a>
          <a href="#menu" className="minimal-link">Menu</a>
          <a href="#reviews" className="minimal-link">Reviews</a>
          <a href="#contact" className="minimal-link">Contact</a>
        </nav>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{
            background: 'none',
            border: 'none',
            color: '#ffffff',
            cursor: 'pointer',
            padding: '0.4rem',
            display: 'flex',
            alignItems: 'center',
          }}
          className="mobile-toggle"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(12, 9, 7, 0.97)',
            backdropFilter: 'blur(20px)',
            zIndex: 999,
            padding: '2.5rem 1.5rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', color: 'var(--accent-wood)' }}>
              BELLAM'S KITCHEN
            </span>
            <button onClick={() => setMobileMenuOpen(false)} style={{ background: 'none', border: 'none', color: '#ffffff' }}>
              <X size={26} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.8rem', margin: 'auto 0' }}>
            <a href="#story" onClick={() => setMobileMenuOpen(false)} style={{ color: '#ffffff', textDecoration: 'none', fontSize: '1.8rem', fontFamily: 'var(--font-serif)' }}>Story</a>
            <a href="#highlights" onClick={() => setMobileMenuOpen(false)} style={{ color: '#ffffff', textDecoration: 'none', fontSize: '1.8rem', fontFamily: 'var(--font-serif)' }}>Live Events</a>
            <a href="#menu" onClick={() => setMobileMenuOpen(false)} style={{ color: '#ffffff', textDecoration: 'none', fontSize: '1.8rem', fontFamily: 'var(--font-serif)' }}>Menu</a>
            <a href="#reviews" onClick={() => setMobileMenuOpen(false)} style={{ color: '#ffffff', textDecoration: 'none', fontSize: '1.8rem', fontFamily: 'var(--font-serif)' }}>Reviews</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} style={{ color: '#ffffff', textDecoration: 'none', fontSize: '1.8rem', fontFamily: 'var(--font-serif)' }}>Contact & Parking</a>
          </div>
        </div>
      )}

      <style>{`
        .minimal-link {
          color: #ffffff;
          text-decoration: none;
          font-size: 0.88rem;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          font-weight: 500;
          text-shadow: 0 2px 6px rgba(0,0,0,0.9);
          transition: color 0.25s ease;
        }
        .minimal-link:hover {
          color: var(--accent-wood);
        }
        @media (min-width: 820px) {
          .desktop-nav { display: flex !important; }
          .mobile-toggle { display: none !important; }
        }
        @media (max-width: 819px) {
          .desktop-nav { display: none !important; }
        }
      `}</style>
    </header>
  );
}
