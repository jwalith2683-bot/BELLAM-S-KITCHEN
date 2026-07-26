import React from 'react';
import Header from './components/Header';
import HeroSlider from './components/HeroSlider';
import StoryGallery from './components/StoryGallery';
import ServiceHighlights from './components/ServiceHighlights';
import OurStory from './components/OurStory';
import MenuSection from './components/MenuSection';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="app-root">
      {/* Header */}
      <Header />

      {/* Hero Banner */}
      <HeroSlider />

      {/* Culinary Highlights */}
      <StoryGallery />

      {/* Amenities & Service Options */}
      <ServiceHighlights />

      {/* Our Story & Philosophy */}
      <OurStory />

      {/* Complete Menu Section */}
      <MenuSection />

      {/* Overlayered Reviews */}
      <Testimonials />

      {/* Footer & Contact */}
      <Footer />
    </div>
  );
}
