import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const OUR_PRODUCT_CATEGORIES = [
  {
    id: 'veg-pickles',
    name: 'Veg Pickles',
    image: '/images/prod-mango-pickle.jpg',
    to: '/veg-pickles',
  },
  {
    id: 'non-veg-pickles',
    name: 'Non-Veg Pickles',
    image: '/images/prod-chicken-pickle.jpg',
    to: '/non-veg-pickles',
  },
  {
    id: 'dry-fish',
    name: 'Dry Fish',
    image: '/images/cat-dry-fish.jpg',
    to: '/dry-fish',
  },
  {
    id: 'curry-leaf-powder',
    name: 'Curry Leaf Powder',
    image: '/images/cat-powders.jpg',
    to: '/powders',
  },
  {
    id: 'karam-podi',
    name: 'Karam Podi',
    image: '/images/promo-banner.jpg',
    to: '/powders',
  },
];

// Repeat the 5 items twice per half (4x total) so even ultrawide screens stay
// seamlessly filled when the CSS keyframe loops from 0% to -50%.
const LOOP_ITEMS = [
  ...OUR_PRODUCT_CATEGORIES,
  ...OUR_PRODUCT_CATEGORIES,
  ...OUR_PRODUCT_CATEGORIES,
  ...OUR_PRODUCT_CATEGORIES,
];

export default function OurProductsCarousel() {
  const viewportRef = useRef(null);
  const pauseTimerRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);

  const pauseTemporarily = (ms = 3500) => {
    setIsPaused(true);
    if (pauseTimerRef.current) {
      clearTimeout(pauseTimerRef.current);
    }
    pauseTimerRef.current = setTimeout(() => {
      setIsPaused(false);
    }, ms);
  };

  const handleManualScroll = (direction) => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    pauseTemporarily(4000);
    const step = window.innerWidth < 640 ? 190 : 240;
    const halfWidth = viewport.scrollWidth / 2;

    if (direction === 'left') {
      if (viewport.scrollLeft <= 10 && halfWidth > 0) {
        viewport.scrollLeft = halfWidth;
      }
      viewport.scrollBy({ left: -step, behavior: 'smooth' });
    } else {
      if (viewport.scrollLeft >= halfWidth && halfWidth > 0) {
        viewport.scrollLeft = viewport.scrollLeft - halfWidth;
      }
      viewport.scrollBy({ left: step, behavior: 'smooth' });
    }
  };

  return (
    <section className="our-products-section" aria-labelledby="our-products-heading">
      <div className="container">
        <div className="our-products-header">
          <div className="our-products-title-wrap">
            <span className="our-products-eyebrow">Taste of Tradition</span>
            <h2 id="our-products-heading" className="our-products-title">
              Our Products
            </h2>
          </div>

          <div className="our-products-controls" aria-label="Scroll product categories">
            <button
              type="button"
              className="our-products-arrow"
              onClick={() => handleManualScroll('left')}
              aria-label="Scroll categories left"
            >
              <ChevronLeft size={20} strokeWidth={2.2} />
            </button>
            <button
              type="button"
              className="our-products-arrow"
              onClick={() => handleManualScroll('right')}
              aria-label="Scroll categories right"
            >
              <ChevronRight size={20} strokeWidth={2.2} />
            </button>
          </div>
        </div>
      </div>

      <div
        className={`our-products-carousel ${isPaused ? 'is-paused' : ''}`}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => pauseTemporarily(4500)}
      >
        <div className="our-products-fade our-products-fade--left" aria-hidden="true" />
        <div className="our-products-fade our-products-fade--right" aria-hidden="true" />

        <div className="our-products-viewport" ref={viewportRef}>
          <div className="our-products-track">
            {LOOP_ITEMS.map((item, index) => (
              <Link
                key={`${item.id}-${index}`}
                to={item.to}
                className="our-products-item"
                aria-hidden={index >= OUR_PRODUCT_CATEGORIES.length}
                tabIndex={index >= OUR_PRODUCT_CATEGORIES.length ? -1 : 0}
              >
                <div className="our-products-ring">
                  <div className="our-products-circle">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      draggable={false}
                    />
                  </div>
                </div>
                <span className="our-products-name">{item.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
