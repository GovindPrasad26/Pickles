import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import { WhatsAppIcon, buildWhatsAppOrderUrl } from './WhatsAppButton';

// Customer product cards display the product image(s) with a wave cutout,
// product name with green brush underline, and a pill WhatsApp "Order Now" button.
export default function ProductCard({ product, onOpenLightbox }) {
  const { settings } = useSettings();
  const images =
    product.images && product.images.length > 0
      ? product.images
      : [{ id: 'fallback', imageUrl: product.imageUrl || '/images/prod-mango-pickle.jpg' }];

  const [activeIndex, setActiveIndex] = useState(0);
  const currentImage = images[activeIndex] || images[0];
  const orderUrl = buildWhatsAppOrderUrl(settings, product.name);

  const handleImageClick = () => {
    if (onOpenLightbox) {
      onOpenLightbox(product, activeIndex);
    }
  };

  return (
    <article className="product-card">
      <div
        className="product-card-media"
        onClick={handleImageClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') handleImageClick();
        }}
        aria-label={`View ${product.name} photo`}
        style={{ cursor: onOpenLightbox ? 'pointer' : 'default' }}
      >
        <img
          src={currentImage.imageUrl}
          alt={product.name}
          loading="lazy"
        />

        {images.length > 1 && (
          <div
            className="product-gallery-dots"
            onClick={(e) => e.stopPropagation()}
          >
            {images.map((img, idx) => (
              <button
                key={img.id || idx}
                type="button"
                className={`product-gallery-dot ${idx === activeIndex ? 'active' : ''}`}
                onClick={() => setActiveIndex(idx)}
                aria-label={`View image ${idx + 1} of ${product.name}`}
              />
            ))}
          </div>
        )}

        <svg
          className="product-card-wave"
          viewBox="0 0 600 84"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,48 C155,8 320,66 472,44 C534,35 572,18 600,2 L600,84 L0,84 Z"
            fill="#e4f2e0"
          />
          <path
            d="M0,62 C158,28 324,80 478,57 C538,48 575,34 600,20 L600,84 L0,84 Z"
            fill="#ffffff"
          />
        </svg>
      </div>

      <div className="product-card-footer">
        <div className="product-card-title-wrap">
          <h3 className="product-card-name">{product.name}</h3>
          <svg
            className="product-card-underline"
            viewBox="0 0 180 12"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M2 9.5C52 3 116 1 178 3.5C120 4.5 58 6.5 2 9.5Z"
              fill="#199e23"
            />
          </svg>
        </div>

        <div className="product-card-cta-wrap">
          <svg
            className="product-card-sparks"
            viewBox="0 0 36 30"
            fill="none"
            aria-hidden="true"
          >
            <path d="M5 17L8 3" stroke="#189c22" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M15 21L26 9" stroke="#189c22" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M21 26L33 23" stroke="#189c22" strokeWidth="3" strokeLinecap="round" />
          </svg>

          <a
            href={orderUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="product-card-order-btn"
            aria-label={`Order ${product.name} on WhatsApp`}
          >
            <span className="product-card-order-btn-bg" aria-hidden="true" />
            <WhatsAppIcon size={19} className="product-card-wa-icon" />
            <span className="product-card-order-divider" aria-hidden="true" />
            <span className="product-card-order-text">Order Now</span>
            <ChevronRight size={15} strokeWidth={2.7} className="product-card-order-arrow" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
