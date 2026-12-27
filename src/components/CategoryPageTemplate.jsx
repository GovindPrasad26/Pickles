import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import ProductGallery from './ProductGallery';
import WhatsAppButton from './WhatsAppButton';
import { SAMPLE_CATEGORIES, SAMPLE_PRODUCTS } from '../data/sampleData';

export default function CategoryPageTemplate({
  slug,
  fallbackTitle,
  fallbackBanner,
}) {
  const category = useMemo(
    () =>
      SAMPLE_CATEGORIES.find((c) => c.slug === slug) || {
        name: fallbackTitle,
        slug,
        imageUrl: fallbackBanner,
      },
    [slug, fallbackTitle, fallbackBanner]
  );

  const products = useMemo(
    () => SAMPLE_PRODUCTS.filter((p) => p.categorySlug === slug),
    [slug]
  );

  const title = category?.name || fallbackTitle || 'Products';
  const bannerImage = category?.imageUrl || fallbackBanner || '/images/hero-banner.jpg';

  return (
    <>
      <section className="page-banner">
        <img src={bannerImage} alt={title} className="page-banner-img" />
        <div className="page-banner-overlay" />
        <div className="container page-banner-content">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <span className="breadcrumb-current">{title}</span>
          </nav>
          <h1 className="page-banner-title">{title}</h1>
          <div className="page-banner-accent" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          {products.length > 0 ? (
            <ProductGallery products={products} />
          ) : (
            <div className="empty-state">
              <h3>No Products Available Right Now</h3>
              <p>Please check our WhatsApp Business Catalogue for the latest updates.</p>
              <WhatsAppButton label="Open WhatsApp Catalogue" variant="primary" />
            </div>
          )}

          <div className="whatsapp-strip">
            <div className="whatsapp-strip-text">
              <h3>View Full {title} Catalogue on WhatsApp</h3>
              <p>
                Explore all available varieties and reach out directly through our WhatsApp
                Business Catalogue.
              </p>
            </div>
            <WhatsAppButton label="WhatsApp Catalogue" variant="primary" size="lg" />
          </div>
        </div>
      </section>
    </>
  );
}
