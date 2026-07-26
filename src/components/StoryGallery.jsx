import React, { useState } from 'react';
import { X, ArrowRight } from 'lucide-react';

const HIGHLIGHT_REELS = [
  {
    title: 'South Tiffins',
    desc: 'Pure Ghee Masala Dosas, Karam Dosas, Soft Steamed Idlis & Spicy Podi.',
    details: ['Ghee Masala Dosa — ₹70', 'Ghee Onion Dosa — ₹70', 'Butter Paneer Dosa — ₹75', 'Karam Dosa — ₹55', 'Set Dosa (3 Pcs) — ₹60']
  },
  {
    title: 'Hyderabadi Dum Biryani',
    desc: 'Slow cooked aromatic Basmati rice with succulent chicken & secret spices.',
    details: ['Single Pack — ₹150', 'Half Biryani — ₹220', 'Family Pack — ₹399', 'Non-Veg Fry — ₹100', 'Egg Curry — ₹40']
  },
  {
    title: 'Indo-Chinese Wok',
    desc: 'High flame tossed fried rice, Manchurian noodles & crunchy appetizers.',
    details: ['Spl Non Veg Fried Rice — ₹150', 'Spl Veg Noodles — ₹130', 'Veg Manchurian Rice — ₹120', 'Paneer Fried Rice — ₹110']
  },
  {
    title: 'Coolers & Beverages',
    desc: 'Chilled Rose Milk, Cold Badam Milk, Blue Mojitos & Fresh Mint Splash.',
    details: ['Rose Milk — ₹70', 'Cold Badam Milk — ₹70', 'Blue Mojito — ₹60', 'Green Mojito — ₹60']
  }
];

export default function StoryGallery() {
  const [selectedReel, setSelectedReel] = useState(null);

  return (
    <section className="section-spacing" style={{ borderTop: '1px solid var(--border-hairline)' }}>
      <div className="container">
        
        <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 3.5rem auto' }}>
          <span style={{ fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--accent-wood)' }}>
            ✦ Highlights ✦
          </span>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--text-main)', marginTop: '0.5rem', fontWeight: '300' }}>
            Culinary Focus
          </h2>
        </div>

        {/* Minimalist Grid Strip */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
          {HIGHLIGHT_REELS.map((reel, idx) => (
            <div
              key={idx}
              onClick={() => setSelectedReel(reel)}
              style={{
                padding: '2rem 1.5rem',
                border: '1px solid var(--border-hairline)',
                borderRadius: '12px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                background: 'rgba(28, 22, 17, 0.3)',
              }}
              className="reel-card"
            >
              <div style={{ fontSize: '0.75rem', color: 'var(--accent-wood)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.6rem' }}>
                0{idx + 1}
              </div>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--text-main)', fontWeight: '400', marginBottom: '0.6rem', fontFamily: 'var(--font-serif)' }}>
                {reel.title}
              </h3>
              <p style={{ color: 'var(--text-sub)', fontSize: '0.85rem', lineHeight: '1.6', fontWeight: '300', marginBottom: '1.2rem' }}>
                {reel.desc}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: 'var(--accent-wood)' }}>
                <span>Explore Specials</span>
                <ArrowRight size={14} />
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Reel Modal Overlay */}
      {selectedReel && (
        <div className="modal-overlay" onClick={() => setSelectedReel(null)} style={{ zIndex: 1000 }}>
          <div
            style={{
              maxWidth: '420px',
              width: '100%',
              padding: '2.2rem',
              borderRadius: '16px',
              background: '#1a1511',
              border: '1px solid var(--border-wood)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1.4rem', color: 'var(--text-main)', fontFamily: 'var(--font-serif)' }}>{selectedReel.title}</h3>
              <button onClick={() => setSelectedReel(null)} style={{ background: 'none', border: 'none', color: 'var(--text-sub)', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            <p style={{ color: 'var(--text-sub)', fontSize: '0.9rem', marginBottom: '1.5rem', lineHeight: '1.6' }}>
              {selectedReel.desc}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.8rem' }}>
              {selectedReel.details.map((d, i) => (
                <div key={i} style={{ fontSize: '0.88rem', color: 'var(--text-main)', borderBottom: '1px solid var(--border-hairline)', paddingBottom: '0.4rem' }}>
                  {d}
                </div>
              ))}
            </div>

            <button onClick={() => setSelectedReel(null)} className="btn-gold" style={{ width: '100%', justifyContent: 'center' }}>
              Close
            </button>
          </div>
        </div>
      )}

      <style>{`
        .reel-card:hover {
          border-color: var(--accent-wood) !important;
          background: rgba(200, 148, 84, 0.05) !important;
        }
      `}</style>
    </section>
  );
}
