import React from 'react';
import { Star, CheckCircle2, MessageSquare } from 'lucide-react';

const REVIEWS = [
  {
    id: 1,
    name: 'Srikanth K.',
    badge: 'Google Maps Reviewer • Local Guide',
    dishPhoto: '/images/review_dosa.png',
    rating: 5,
    date: '2 weeks ago',
    dishesLoved: 'Ghee Masala Dosa & 3 Chutneys',
    comment: 'Must visit place for authentic South Indian tiffins! The Ghee Masala Dosa was super crispy, roasted in pure A2 ghee, and served on banana leaf with coconut, peanut & tomato chutneys.'
  },
  {
    id: 2,
    name: 'Pooja Reddy',
    badge: 'Google Maps Reviewer',
    dishPhoto: '/images/review_biryani.png',
    rating: 5,
    date: '1 month ago',
    dishesLoved: 'Chicken Dum Biryani',
    comment: 'The Chicken Dum Biryani here is aromatic, tender, and served generously on a traditional banana leaf platter with gravy and salan. Absolute delight for lunch!'
  },
  {
    id: 3,
    name: 'Rahul Varma',
    badge: 'Google Maps Reviewer • Local Guide',
    dishPhoto: '/images/review_banner.jpg',
    rating: 5,
    date: '3 weeks ago',
    dishesLoved: 'All Day Tiffins & Tea Coffee Counter',
    comment: 'Very welcoming atmosphere at Bellam\'s Kitchen! Clean open-counter setup, broad menu options including tiffins, Chinese fried rice & milkshakes. Easy free parking.'
  },
  {
    id: 4,
    name: 'Meghana Sharma',
    badge: 'Google Maps Reviewer',
    dishPhoto: '/images/review_outdoor.jpg',
    rating: 5,
    date: '1 month ago',
    dishesLoved: 'Outdoor Twilight Garden Dining',
    comment: 'Loved the outdoor garden dining setup under glowing lights. Spacious seating for families and groups, cool evening breeze, and prompt table service!'
  }
];

export default function Testimonials() {
  return (
    <section id="reviews" className="section-spacing" style={{ borderTop: '1px solid var(--border-hairline)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 4rem auto' }}>
          <span style={{ fontSize: '0.8rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--accent-wood)', fontWeight: '600' }}>
            ✦ Patron Feedback ✦
          </span>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#ffffff', marginTop: '0.5rem', fontWeight: '400' }}>
            Google Maps Reviews
          </h2>
          <p style={{ color: 'var(--text-sub)', fontSize: '0.92rem', marginTop: '0.5rem', fontWeight: '400' }}>
            Authentic customer review photos uploaded on Bellam's Kitchen Google Maps listing
          </p>
        </div>

        {/* 2x2 Grid Displaying ALL 4 Reviews Simultaneously */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(460px, 1fr))', gap: '2.5rem' }} className="reviews-grid">
          {REVIEWS.map((review) => (
            <div
              key={review.id}
              style={{
                background: 'rgba(18, 13, 9, 0.85)',
                backdropFilter: 'blur(16px)',
                border: '1px solid var(--border-wood)',
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: '0 20px 50px rgba(0, 0, 0, 0.7)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {/* Top Half: Customer Uploaded Photo */}
              <div style={{ position: 'relative', height: '240px', overflow: 'hidden', background: '#0c0907' }}>
                <img
                  src={review.dishPhoto}
                  alt="Customer review photo"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: '0.8rem',
                    left: '0.8rem',
                    background: 'rgba(12, 9, 7, 0.85)',
                    backdropFilter: 'blur(8px)',
                    padding: '0.35rem 0.85rem',
                    borderRadius: '9999px',
                    fontSize: '0.75rem',
                    color: 'var(--accent-wood)',
                    border: '1px solid var(--border-hairline)',
                    fontWeight: '500',
                  }}
                >
                  Google Maps Customer Photo
                </div>
              </div>

              {/* Bottom Half: Google Maps Review Details */}
              <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1 }}>
                
                <div>
                  {/* Reviewer Header */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <div>
                      <div style={{ color: '#ffffff', fontWeight: '600', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <span>{review.name}</span>
                        <CheckCircle2 size={16} color="var(--accent-wood)" />
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-sub)', marginTop: '0.2rem' }}>
                        {review.badge}
                      </div>
                    </div>

                    <div style={{ textAlign: 'right' }}>
                      <div style={{ display: 'flex', gap: '2px', color: 'var(--accent-wood)' }}>
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} size={14} fill="var(--accent-wood)" color="var(--accent-wood)" />
                        ))}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: '#b8ac9e', marginTop: '0.2rem' }}>
                        {review.date}
                      </div>
                    </div>
                  </div>

                  {/* Comment */}
                  <p style={{ color: '#ffffff', fontSize: '0.96rem', lineHeight: '1.65', fontWeight: '400', fontStyle: 'italic', marginBottom: '1.4rem', textShadow: '0 1px 4px rgba(0,0,0,0.8)' }}>
                    "{review.comment}"
                  </p>
                </div>

                {/* Dish Mentioned */}
                <div style={{ borderTop: '1px solid var(--border-hairline)', paddingTop: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem', color: 'var(--accent-wood)' }}>
                  <MessageSquare size={14} />
                  <span style={{ fontWeight: '600' }}>Reviewed: {review.dishesLoved}</span>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>

      <style>{`
        @media (max-width: 600px) {
          .reviews-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
