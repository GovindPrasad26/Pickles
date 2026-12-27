import React from 'react';
import { Link } from 'react-router-dom';
import { Flame, ShieldCheck, Leaf, Award } from 'lucide-react';
import WhatsAppButton from '../components/WhatsAppButton';

const COMMITMENTS = [
  {
    icon: Flame,
    title: 'Traditional Recipes',
    text: 'Prepared using cherished family methods that preserve bold, authentic flavours in every jar.',
  },
  {
    icon: Leaf,
    title: 'Quality Ingredients',
    text: 'Hand-picked raw produce, sun-dried chillies, cold-pressed oils, and freshly roasted spices.',
  },
  {
    icon: ShieldCheck,
    title: 'Hygienic Preparation',
    text: 'Crafted in clean, carefully maintained kitchen conditions with strict attention to freshness.',
  },
  {
    icon: Award,
    title: 'Small-Batch Care',
    text: 'Every batch is prepared with patience so each spoonful delivers genuine homemade goodness.',
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="page-banner">
        <img
          src="/images/about-kitchen.jpg"
          alt="About Nayana Sri Pickles"
          className="page-banner-img"
        />
        <div className="page-banner-overlay" />
        <div className="container page-banner-content">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <span className="breadcrumb-current">About Us</span>
          </nav>
          <h1 className="page-banner-title">About Us</h1>
          <div className="page-banner-accent" />
        </div>
      </section>

      {/* Brand Introduction & Our Story */}
      <section className="section">
        <div className="container">
          <div className="about-split">
            <div className="about-text">
              <span className="section-eyebrow">Our Story</span>
              <h2>Authentic Flavours from Our Family Kitchen</h2>
              <p>
                <strong>Nayana Sri Pickles</strong> was born out of a deep love for traditional
                homemade food and the timeless flavours of South Indian kitchens. What began as
                recipes lovingly prepared for family and close friends has grown into a trusted
                homemade food brand.
              </p>
              <p>
                From fiery mango and tangy gongura veg pickles to rich non-veg pickles, carefully
                sun-dried seafood, and freshly milled spice powders, every product carries the
                warmth and honesty of home cooking.
              </p>
              <div style={{ marginTop: 24 }}>
                <WhatsAppButton label="Explore WhatsApp Catalogue" variant="primary" />
              </div>
            </div>

            <div className="about-image-wrap">
              <img
                src="/images/about-kitchen.jpg"
                alt="Traditional homemade pickle preparation"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Homemade Preparation */}
      <section className="section section--grey">
        <div className="container">
          <div className="about-split about-split--reverse">
            <div className="about-text">
              <span className="section-eyebrow">Homemade Preparation</span>
              <h2>Crafted Slowly, Packed Fresh</h2>
              <p>
                We believe unforgettable taste cannot be rushed. Our spices are roasted and ground
                fresh, ingredients are carefully cleaned and sun-dried, and every pickle is blended
                in small batches to let the flavours mature naturally.
              </p>
              <p>
                Whether you are looking for comforting everyday essentials or bold festive flavours,
                Nayana Sri Pickles brings genuine homemade quality straight to your dining
                table.
              </p>
            </div>

            <div className="about-image-wrap">
              <img
                src="/images/cat-powders.jpg"
                alt="Freshly roasted homemade spice powders"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quality, Freshness & Commitment */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Our Commitment</span>
            <h2 className="section-title">Quality &amp; Freshness First</h2>
            <div className="section-divider" />
          </div>

          <div className="values-grid">
            {COMMITMENTS.map((item) => {
              const Icon = item.icon;
              return (
                <div className="value-card" key={item.title}>
                  <div className="value-icon">
                    <Icon size={22} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
