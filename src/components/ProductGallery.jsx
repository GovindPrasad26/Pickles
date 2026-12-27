import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from './ProductCard';
import WhatsAppButton from './WhatsAppButton';

export default function ProductGallery({ products }) {
  const [lightboxState, setLightboxState] = useState(null); // { product, index }

  useEffect(() => {
    if (!lightboxState) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxState(null);
      if (e.key === 'ArrowRight') {
        setLightboxState((prev) => {
          if (!prev) return null;
          const imgs = prev.product.images?.length ? prev.product.images : [];
          if (imgs.length <= 1) return prev;
          return { ...prev, index: (prev.index + 1) % imgs.length };
        });
      }
      if (e.key === 'ArrowLeft') {
        setLightboxState((prev) => {
          if (!prev) return null;
          const imgs = prev.product.images?.length ? prev.product.images : [];
          if (imgs.length <= 1) return prev;
          return { ...prev, index: (prev.index - 1 + imgs.length) % imgs.length };
        });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxState]);

  const activeImages = lightboxState?.product?.images?.length
    ? lightboxState.product.images
    : lightboxState
      ? [{ id: 'fallback', imageUrl: lightboxState.product.imageUrl || '/images/prod-mango-pickle.jpg' }]
      : [];

  return (
    <>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onOpenLightbox={(prod, index) => setLightboxState({ product: prod, index })}
          />
        ))}
      </div>

      {lightboxState && (
        <div
          className="lightbox-backdrop"
          onClick={() => setLightboxState(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxState.product.name}
        >
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-img-wrap">
              <button
                type="button"
                className="lightbox-close"
                onClick={() => setLightboxState(null)}
                aria-label="Close image preview"
              >
                <X size={20} />
              </button>

              <img
                src={activeImages[lightboxState.index]?.imageUrl}
                alt={lightboxState.product.name}
              />

              {activeImages.length > 1 && (
                <>
                  <button
                    type="button"
                    className="lightbox-nav lightbox-nav--prev"
                    onClick={() =>
                      setLightboxState((prev) => ({
                        ...prev,
                        index: (prev.index - 1 + activeImages.length) % activeImages.length,
                      }))
                    }
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={22} />
                  </button>
                  <button
                    type="button"
                    className="lightbox-nav lightbox-nav--next"
                    onClick={() =>
                      setLightboxState((prev) => ({
                        ...prev,
                        index: (prev.index + 1) % activeImages.length,
                      }))
                    }
                    aria-label="Next image"
                  >
                    <ChevronRight size={22} />
                  </button>
                </>
              )}
            </div>

            <div className="lightbox-caption">
              <h4 className="lightbox-title">{lightboxState.product.name}</h4>
              <WhatsAppButton
                label="Order Now"
                mode="order"
                productName={lightboxState.product.name}
                size="sm"
                variant="whatsapp"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
