import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const KNOWN_CATEGORY_ROUTES = new Set([
  'veg-pickles',
  'non-veg-pickles',
  'dry-fish',
  'powders',
]);

export default function CategoryCard({ category }) {
  const path = KNOWN_CATEGORY_ROUTES.has(category.slug)
    ? `/${category.slug}`
    : `/category/${category.slug}`;

  return (
    <Link to={path} className="category-card">
      <div className="category-card-media">
        <img
          src={category.imageUrl || '/images/prod-mango-pickle.jpg'}
          alt={category.name}
          loading="lazy"
        />
      </div>
      <div className="category-card-body">
        <h3 className="category-card-title">{category.name}</h3>
        <span className="category-card-arrow" aria-hidden="true">
          <ArrowRight size={17} />
        </span>
      </div>
    </Link>
  );
}
