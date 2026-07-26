import React, { useState } from 'react';
import { Search } from 'lucide-react';

const MENU_CATEGORIES = [
  'All',
  'Combos',
  'Tiffins',
  'Non Veg Tiffins',
  'Meals & Biryani',
  'Fried Rice & Noodles',
  'Snacks',
  'Continental',
  'Beverages'
];

const COMPLETE_MENU = [
  // 1. Combos
  { id: 'c1', name: 'Combo: Idly (2) + Vada (1)', category: 'Combos', price: '₹55', isVeg: true, desc: 'Fresh steamed soft idlis served with a crispy medu vada, chutneys and warm sambar.' },
  { id: 'c2', name: 'Combo: Idly (2) + Puri (1)', category: 'Combos', price: '₹60', isVeg: true, desc: 'Combination of soft idlis and fluffy golden wheat puri with potato masala.' },
  { id: 'c3', name: 'Combo: Idly (2) + Dosa', category: 'Combos', price: '₹65', isVeg: true, desc: 'Pairing of two hot idlis and a crisp golden dosa served with chutneys.' },
  { id: 'c4', name: 'Combo: Vada (1) + Puri (1)', category: 'Combos', price: '₹60', isVeg: true, desc: 'Crunchy medu vada served with a fluffy hot puri and curries.' },
  { id: 'c5', name: 'Combo: Vada (1) + Dosa', category: 'Combos', price: '₹65', isVeg: true, desc: 'One crispy vada alongside a freshly roasted golden dosa.' },

  // 2. Tiffins
  { id: 't1', name: 'Ghee Masala Dosa', category: 'Tiffins', price: '₹70', isVeg: true, desc: 'Crisp dosa roasted with pure desi ghee and stuffed with spiced potato masala.' },
  { id: 't2', name: 'Ghee Onion Dosa', category: 'Tiffins', price: '₹70', isVeg: true, desc: 'Golden dosa roasted in pure ghee and loaded with caramelized chopped onions.' },
  { id: 't3', name: 'Butter Paneer Dosa', category: 'Tiffins', price: '₹75', isVeg: true, desc: 'Crisp butter dosa stuffed with marinated fresh paneer cubes and herbs.' },
  { id: 't4', name: 'Paneer Dosa', category: 'Tiffins', price: '₹65', isVeg: true, desc: 'Dosa cooked to perfection with savory paneer filling.' },
  { id: 't5', name: 'Butter Dosa', category: 'Tiffins', price: '₹60', isVeg: true, desc: 'Golden roasted crepe lavishly brushed with fresh creamery butter.' },
  { id: 't6', name: 'Karam Dosa', category: 'Tiffins', price: '₹55', isVeg: true, desc: 'Traditional South Indian spicy red chili chutney spread over crisp dosa.' },
  { id: 't7', name: 'Upma Dosa', category: 'Tiffins', price: '₹55', isVeg: true, desc: 'Crispy dosa wrapped around savory warm semolina upma.' },
  { id: 't8', name: 'Set Dosa', category: 'Tiffins', price: '₹60', isVeg: true, desc: 'Plate of 3 spongy soft set dosas served with coconut chutney & sambar.' },
  { id: 't9', name: 'Mixed Uttapam', category: 'Tiffins', price: '₹75', isVeg: true, desc: 'Thick savory pancake topped with onions, tomatoes, green chilies and cilantro.' },
  { id: 't10', name: 'Onion Uttapam', category: 'Tiffins', price: '₹65', isVeg: true, desc: 'Soft uttapam loaded with sweet caramelized onions and herbs.' },
  { id: 't11', name: 'Uttapam', category: 'Tiffins', price: '₹55', isVeg: true, desc: 'Classic thick rice-dal savory pancake cooked on griddle.' },
  { id: 't12', name: 'Onion Pesarattu', category: 'Tiffins', price: '₹70', isVeg: true, desc: 'Nutritious green gram batter crepe topped with onions and ginger.' },
  { id: 't13', name: 'Pesarattu', category: 'Tiffins', price: '₹60', isVeg: true, desc: 'Traditional Andhra green moong dal crisp crepe.' },
  { id: 't14', name: 'Rava Onion Dosa', category: 'Tiffins', price: '₹60', isVeg: true, desc: 'Lacy, ultra-crispy semolina crepe studded with onions & cumin.' },
  { id: 't15', name: 'Rava Dosa', category: 'Tiffins', price: '₹50', isVeg: true, desc: 'Light lacy rava dosa served piping hot.' },
  { id: 't16', name: 'Idly (4 Pcs)', category: 'Tiffins', price: '₹40', isVeg: true, desc: 'Full plate of 4 fluffy steamed rice cakes.' },
  { id: 't17', name: 'Idly (2 Pcs)', category: 'Tiffins', price: '₹25', isVeg: true, desc: 'Plate of 2 soft steamed idlis with fresh chutney.' },

  // 3. Non Veg Tiffins
  { id: 'nv1', name: 'Chicken Dosa', category: 'Non Veg Tiffins', price: '₹120', isVeg: false, desc: 'Crisp golden dosa filled with spicy minced chicken masala.' },
  { id: 'nv2', name: 'Chicken Puri', category: 'Non Veg Tiffins', price: '₹120', isVeg: false, desc: 'Fluffy hot puris served with aromatic homestyle chicken curry.' },
  { id: 'nv3', name: 'Chicken Chapathi', category: 'Non Veg Tiffins', price: '₹130', isVeg: false, desc: 'Soft whole wheat chapathis served with tender chicken curry.' },
  { id: 'nv4', name: 'Ragi Egg Dosa', category: 'Non Veg Tiffins', price: '₹75', isVeg: false, desc: 'Finger millet (Ragi) crepe layered with seasoned beaten egg.' },
  { id: 'nv5', name: 'Double Egg Dosa', category: 'Non Veg Tiffins', price: '₹75', isVeg: false, desc: 'Dosa layered with 2 farm fresh eggs, red chili podi and herbs.' },
  { id: 'nv6', name: 'Egg Dosa', category: 'Non Veg Tiffins', price: '₹65', isVeg: false, desc: 'Crisp dosa cracked with a fresh egg and pepper spices.' },
  { id: 'nv7', name: 'Egg Pesarattu', category: 'Non Veg Tiffins', price: '₹75', isVeg: false, desc: 'Nutritious moong dal pesarattu topped with fluffy egg masala.' },

  // 4. Meals & Biryani
  { id: 'm1', name: 'Chicken Dum Biryani (Single / Half / Family)', category: 'Meals & Biryani', price: '₹150 - ₹399', isVeg: false, desc: 'Aromatic basmati rice slow cooked in dum with succulent marinated chicken and spices. Single: ₹150 | Half: ₹220 | Family Pack: ₹399.' },
  { id: 'm2', name: 'Non Veg Fry', category: 'Meals & Biryani', price: '₹100', isVeg: false, desc: 'Pan-fried chicken seasoned with black pepper, curry leaves, and green chilies.' },
  { id: 'm3', name: 'Non Veg Curry', category: 'Meals & Biryani', price: '₹80', isVeg: false, desc: 'Homestyle spicy chicken gravy cooked with roasted Andhra spices.' },
  { id: 'm4', name: 'Egg Curry', category: 'Meals & Biryani', price: '₹40', isVeg: false, desc: 'Boiled eggs cooked in seasoned onion tomato gravy.' },
  { id: 'm5', name: 'Veg Curry / Fries', category: 'Meals & Biryani', price: '₹30', isVeg: true, desc: 'Daily special seasoned vegetable curry or crisp potato fry.' },

  // 5. Fried Rice & Noodles
  { id: 'f1', name: 'Spl Non Veg Fried Rice', category: 'Fried Rice & Noodles', price: '₹150', isVeg: false, desc: 'Special wok-tossed fried rice packed with egg, chicken and exotic sauces.' },
  { id: 'f2', name: 'Spl Veg Fried Rice', category: 'Fried Rice & Noodles', price: '₹130', isVeg: true, desc: 'Flavorful fried rice loaded with paneer, vegetables and aromatic spices.' },
  { id: 'f3', name: 'Spl Veg Noodles', category: 'Fried Rice & Noodles', price: '₹130', isVeg: true, desc: 'Wok tossed noodles with crunchy veggies and special chef sauce.' },
  { id: 'f4', name: 'Veg Manchurian Fried Rice', category: 'Fried Rice & Noodles', price: '₹120', isVeg: true, desc: 'Combination of veg fried rice served with savory Manchurian balls.' },
  { id: 'f5', name: 'Veg Manchurian Noodles', category: 'Fried Rice & Noodles', price: '₹120', isVeg: true, desc: 'Soft noodles tossed with veg Manchurian sauce and spring onions.' },
  { id: 'f6', name: 'Paneer Fried Rice', category: 'Fried Rice & Noodles', price: '₹110', isVeg: true, desc: 'Rice tossed with fried paneer cubes, spring onions and bell peppers.' },
  { id: 'f7', name: 'Chicken Fried Rice', category: 'Fried Rice & Noodles', price: '₹110', isVeg: false, desc: 'Wok-tossed basmati rice with tender chicken bites and egg.' },
  { id: 'f8', name: 'Egg Fried Rice', category: 'Fried Rice & Noodles', price: '₹90', isVeg: false, desc: 'Fragrant rice fried with scrambled eggs, veggies and soy sauce.' },
  { id: 'f9', name: 'Veg / Jeera Rice', category: 'Fried Rice & Noodles', price: '₹90', isVeg: true, desc: 'Basmati rice tempered with aromatic cumin seeds or seasoned veggies.' },

  // 6. Snacks
  { id: 's1', name: 'Chicken Pakodi', category: 'Snacks', price: '₹150', isVeg: false, desc: 'Deep-fried marinated chicken morsels coated in spiced gram flour batter.' },
  { id: 's2', name: 'Cut Mirchi', category: 'Snacks', price: '₹50', isVeg: true, desc: 'Double fried chili fritters cut into bite sizes and sprinkled with chaat podi.' },
  { id: 's3', name: 'Bread Omelette', category: 'Snacks', price: '₹50', isVeg: false, desc: 'Fresh bread toasted inside a fluffy spiced egg omelette.' },
  { id: 's4', name: 'Bread Bajji', category: 'Snacks', price: '₹50', isVeg: true, desc: 'Bread slices dipped in savory besan batter and fried golden.' },
  { id: 's5', name: 'Double Egg Omelette', category: 'Snacks', price: '₹45', isVeg: false, desc: 'Fluffy 2-egg omelette with onions, chilies and pepper powder.' },
  { id: 's6', name: 'Masala Vada', category: 'Snacks', price: '₹40', isVeg: true, desc: 'Coarsely ground chana dal fritters packed with onions and herbs.' },

  // 7. Continental
  { id: 'ct1', name: 'Sandwich (Veg / Egg / Chicken)', category: 'Continental', price: '₹80 - ₹110', isVeg: true, desc: 'Fresh toasted sandwich with choice of Veg (₹80), Egg (₹90), or Chicken (₹110).' },
  { id: 'ct2', name: 'French Fries (Salted / Masala / Peri-Peri)', category: 'Continental', price: '₹69', isVeg: true, desc: 'Golden potato fries seasoned with your favorite spice shake.' },
  { id: 'ct3', name: 'Maggie (Veg / Egg / Chicken)', category: 'Continental', price: '₹50 - ₹70', isVeg: true, desc: 'Hot bowl of Maggie cooked with choice of Veggies (₹50), Egg (₹60), or Chicken (₹70).' },
  { id: 'ct4', name: 'Fried Maggie (Veg / Egg / Chicken)', category: 'Continental', price: '₹60 - ₹80', isVeg: true, desc: 'Pan-tossed Maggie with spices. Veg (₹60), Egg (₹70), or Chicken (₹80).' },

  // 8. Beverages
  { id: 'b1', name: 'Rose Milk', category: 'Beverages', price: '₹70', isVeg: true, desc: 'Chilled creamy milk infused with aromatic organic rose syrup.' },
  { id: 'b2', name: 'Cold Badam Milk', category: 'Beverages', price: '₹70', isVeg: true, desc: 'Refreshing chilled almond milk garnished with saffron and badam flakes.' },
  { id: 'b3', name: 'Blue Mojito', category: 'Beverages', price: '₹60', isVeg: true, desc: 'Zesty blue curacao mocktail layered with mint leaves, lime and soda.' },
  { id: 'b4', name: 'Green Mojito', category: 'Beverages', price: '₹60', isVeg: true, desc: 'Classic mint lime splash with crushed ice and sparkling soda.' }
];

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = COMPLETE_MENU.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="menu" className="section-spacing">
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 3.5rem auto' }}>
          <span style={{ fontSize: '0.8rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--accent-wood)', fontWeight: '600' }}>
            ✦ Selection ✦
          </span>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)', color: '#ffffff', marginTop: '0.5rem', fontWeight: '400' }}>
            The Menu
          </h2>
        </div>

        {/* Minimal Search & Filter Bar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', alignItems: 'center', marginBottom: '3.5rem' }}>
          
          {/* Understated Search */}
          <div style={{ position: 'relative', width: '100%', maxWidth: '440px' }}>
            <Search size={16} color="var(--accent-wood)" style={{ position: 'absolute', left: '1.2rem', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              placeholder="Search dishes or beverages..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.85rem 1rem 0.85rem 2.8rem',
                borderRadius: '9999px',
                background: 'rgba(18, 14, 11, 0.85)',
                backdropFilter: 'blur(12px)',
                border: '1px solid var(--border-hairline)',
                color: '#ffffff',
                fontSize: '0.9rem',
                outline: 'none',
                transition: 'border-color 0.3s ease',
              }}
            />
          </div>

          {/* Clean Category Tabs */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '1.2rem',
              borderBottom: '1px solid var(--border-hairline)',
              paddingBottom: '1rem',
              width: '100%',
            }}
          >
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: activeCategory === cat ? 'var(--accent-wood)' : '#dfd7cc',
                  fontSize: '0.9rem',
                  letterSpacing: '0.05em',
                  fontWeight: activeCategory === cat ? '600' : '500',
                  cursor: 'pointer',
                  paddingBottom: '0.4rem',
                  position: 'relative',
                  transition: 'color 0.2s ease',
                  textShadow: '0 2px 6px rgba(0,0,0,0.9)',
                }}
              >
                {cat}
                {activeCategory === cat && (
                  <span
                    style={{
                      position: 'absolute',
                      bottom: '-1rem',
                      left: 0,
                      right: 0,
                      height: '2px',
                      background: 'var(--accent-wood)',
                    }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Line Item Menu List inside Dark Translucent Container for Legibility */}
        <div
          style={{
            background: 'rgba(14, 10, 8, 0.78)',
            backdropFilter: 'blur(16px)',
            border: '1px solid var(--border-hairline)',
            borderRadius: '20px',
            padding: '1.5rem 2rem',
            boxShadow: '0 20px 50px rgba(0,0,0,0.7)',
          }}
        >
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              style={{
                padding: '1.4rem 0',
                borderBottom: idx === filteredItems.length - 1 ? 'none' : '1px solid var(--border-hairline)',
                display: 'flex',
                alignItems: 'baseline',
                justifyContent: 'space-between',
                gap: '1.5rem',
                transition: 'background 0.2s ease',
              }}
              className="menu-row"
            >
              {/* Left Column: Dish Name & Description */}
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.25rem' }}>
                  {/* Veg / Non-Veg dot */}
                  <span
                    style={{
                      width: '7px',
                      height: '7px',
                      borderRadius: '50%',
                      background: item.isVeg ? '#22c55e' : '#ef4444',
                      boxShadow: item.isVeg ? '0 0 8px #22c55e' : '0 0 8px #ef4444',
                      flexShrink: 0,
                    }}
                    title={item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
                  />
                  
                  <span style={{ fontSize: '1.1rem', color: '#ffffff', fontWeight: '500', letterSpacing: '-0.01em', textShadow: '0 1px 4px rgba(0,0,0,0.8)' }}>
                    {item.name}
                  </span>
                </div>

                <p style={{ color: '#dfd7cc', fontSize: '0.86rem', lineHeight: '1.5', fontWeight: '400', paddingLeft: '1.3rem' }}>
                  {item.desc}
                </p>
              </div>

              {/* Right Column: Price */}
              <div
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.25rem',
                  color: 'var(--accent-wood)',
                  fontWeight: '500',
                  whiteSpace: 'nowrap',
                  textShadow: '0 2px 8px rgba(0,0,0,0.9)',
                }}
              >
                {item.price}
              </div>
            </div>
          ))}

          {filteredItems.length === 0 && (
            <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--text-muted)', fontSize: '0.95rem' }}>
              No items found matching "{searchQuery}"
            </div>
          )}
        </div>

      </div>

      <style>{`
        .menu-row:hover {
          background: rgba(217, 160, 91, 0.04);
        }
      `}</style>
    </section>
  );
}
