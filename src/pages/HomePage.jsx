import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import CategoryCard from '../components/CategoryCard';
import OurProductsCarousel from '../components/OurProductsCarousel';
import WhatsAppButton from '../components/WhatsAppButton';
import { SAMPLE_BANNERS, SAMPLE_CATEGORIES } from '../data/sampleData';

export default function HomePage() {
  const heroBanners = SAMPLE_BANNERS.filter((b) => b.type === 'hero');
  const categories = SAMPLE_CATEGORIES;
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (heroBanners.length <= 1) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroBanners.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroBanners.length]);

  const currentHero = heroBanners[activeSlide] || heroBanners[0];

  return (
    <>
      {/* Full-Width Hero Banner */}
      <section className="hero-section">
        <img
          src={currentHero?.imageUrl || '/images/hero-banner.jpg'}
          alt={currentHero?.title || 'Nayana Sri Pickles'}
          className="hero-bg-image"
        />
        <div className="hero-overlay" />
        <div className="container">
          <div className="hero-content">
            <span className="hero-eyebrow">Nayana Sri Pickles</span>
            <h1 className="hero-title">
              {currentHero?.title || 'Authentic Homemade Pickles, Crafted with Tradition'}
            </h1>
            <p className="hero-subtitle">
              {currentHero?.subtitle ||
                'Small-batch Veg Pickles, Non-Veg Pickles, Sun-Dried Seafood & freshly ground Spice Powders.'}
            </p>
            <div className="hero-actions">
              <Link to={currentHero?.buttonLink || '/veg-pickles'} className="btn btn-primary btn-lg">
                <span>{currentHero?.buttonText || 'Explore Products'}</span>
                <ArrowRight size={18} />
              </Link>
              <WhatsAppButton
                label="WhatsApp Catalogue"
                variant="outline-light"
                size="lg"
              />
            </div>
          </div>
        </div>

        {heroBanners.length > 1 && (
          <div className="hero-dots" aria-label="Banner slides">
            {heroBanners.map((banner, idx) => (
              <button
                key={banner.id}
                type="button"
                className={`hero-dot ${idx === activeSlide ? 'active' : ''}`}
                onClick={() => setActiveSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </section>

      {/* Swiggy-style Circular Horizontal Scrolling Categories */}
      <OurProductsCarousel />

      {/* Shop by Category */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Our Range</span>
            <h2 className="section-title">Shop by Category</h2>
            <div className="section-divider" />
          </div>

          <div className="category-grid">
            {categories.map((category) => (
              <CategoryCard key={category.id || category.slug} category={category} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
