import React, { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import WhatsAppButton from '../components/WhatsAppButton';
import { ALL_MEGA_MENU_PRODUCTS, MEGA_MENU_CATEGORIES } from '../data/megaMenuData';
import { SAMPLE_PRODUCTS } from '../data/sampleData';

function toSlug(name) {
  return String(name || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// Individual product display screen — follows strict business rule:
// Displays product photo and name ONLY (no prices, descriptions, or cart controls).
export default function ProductDetailPage() {
  const { slug } = useParams();

  const product = useMemo(() => {
    const fromMenu = ALL_MEGA_MENU_PRODUCTS.find((item) => item.slug === slug);
    if (fromMenu) return fromMenu;

    const fromSample = SAMPLE_PRODUCTS.find((item) => toSlug(item.name) === slug);
    if (fromSample) {
      const catMeta = MEGA_MENU_CATEGORIES.find((c) => c.key === fromSample.categorySlug);
      return {
        name: fromSample.name,
        slug,
        image: fromSample.images?.[0]?.imageUrl || '/images/prod-mango-pickle.jpg',
        categoryName: catMeta?.label || 'Products',
        categoryPath: catMeta?.to || '/',
      };
    }

    return null;
  }, [slug]);

  const relatedItems = useMemo(() => {
    if (!product) return [];
    const category = MEGA_MENU_CATEGORIES.find((c) => c.to === product.categoryPath);
    if (!category) return [];
    return category.items.filter((item) => item.slug !== product.slug);
  }, [product]);

  if (!product) {
    return (
      <>
        <section className="page-banner">
          <img src="/images/hero-banner.jpg" alt="Product" className="page-banner-img" />
          <div className="page-banner-overlay" />
          <div className="container page-banner-content">
            <h1 className="page-banner-title">Product Not Found</h1>
            <div className="page-banner-accent" />
          </div>
        </section>
        <section className="section">
          <div className="container">
            <div className="empty-state">
              <h3>We could not find that product</h3>
              <p>Browse our categories or check the full WhatsApp Business Catalogue.</p>
              <Link to="/" className="btn btn-primary">
                <ArrowLeft size={16} />
                <span>Back to Home</span>
              </Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <section className="page-banner">
        <img src={product.image} alt={product.name} className="page-banner-img" />
        <div className="page-banner-overlay" />
        <div className="container page-banner-content">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <Link to={product.categoryPath}>{product.categoryName}</Link>
            <span className="breadcrumb-sep">/</span>
            <span className="breadcrumb-current">{product.name}</span>
          </nav>
          <h1 className="page-banner-title">{product.name}</h1>
          <div className="page-banner-accent" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="product-detail-layout">
            <div className="product-detail-media">
              <img src={product.image} alt={product.name} />
            </div>

            <div className="product-detail-info">
              <span className="section-eyebrow">{product.categoryName}</span>
              <h2 className="product-detail-name">{product.name}</h2>
              <div className="product-detail-divider" />

              <div className="product-detail-actions">
                <WhatsAppButton
                  label="Order Now"
                  mode="order"
                  productName={product.name}
                  variant="whatsapp"
                  size="lg"
                />
                <Link to={product.categoryPath} className="btn btn-outline">
                  <span>View All {product.categoryName}</span>
                  <ArrowRight size={17} />
                </Link>
              </div>
            </div>
          </div>

          {relatedItems.length > 0 && (
            <div className="product-detail-related">
              <div className="section-header" style={{ marginBottom: 32 }}>
                <span className="section-eyebrow">More from {product.categoryName}</span>
                <h3 className="section-title">Explore More</h3>
                <div className="section-divider" />
              </div>

              <div className="product-detail-related-grid">
                {relatedItems.map((item) => (
                  <Link
                    key={item.slug}
                    to={`/product/${item.slug}`}
                    className="mega-menu-item mega-menu-item--card"
                  >
                    <span className="mega-menu-ring">
                      <span className="mega-menu-circle">
                        <img src={item.image} alt={item.name} loading="lazy" />
                      </span>
                    </span>
                    <span className="mega-menu-name">{item.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
