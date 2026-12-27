import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function MegaMenu({
  category,
  isOpen,
  onClose,
  variant = 'desktop',
}) {
  if (!isOpen || !category) return null;

  if (variant === 'mobile') {
    return (
      <div className="mega-menu-mobile" role="region" aria-label={`${category.label} menu`}>
        <div className="mega-menu-mobile-grid">
          {category.items.map((item) => (
            <Link
              key={item.slug}
              to={`/product/${item.slug}`}
              className="mega-menu-card mega-menu-card--mobile"
              onClick={onClose}
            >
              <span className="mega-menu-card-media">
                <img src={item.image} alt={item.name} loading="lazy" />
              </span>
              <span className="mega-menu-name">{item.name}</span>
            </Link>
          ))}
        </div>

        <Link to={category.to} className="mega-menu-view-all mega-menu-view-all--sm" onClick={onClose}>
          <span>{category.viewAllLabel}</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    );
  }

  return (
    <div
      className="mega-menu-panel"
      role="menu"
      aria-label={`${category.label} products`}
    >
      <div className="mega-menu-header">
        <span className="mega-menu-header-title">{category.label}</span>
      </div>

      <div className="mega-menu-inner">
        <div className="mega-menu-row">
          {category.items.map((item) => (
            <Link
              key={item.slug}
              to={`/product/${item.slug}`}
              className="mega-menu-card"
              role="menuitem"
              onClick={onClose}
            >
              <span className="mega-menu-card-media">
                <img src={item.image} alt={item.name} loading="lazy" />
              </span>
              <span className="mega-menu-name">{item.name}</span>
            </Link>
          ))}
        </div>

        <div className="mega-menu-footer">
          <Link to={category.to} className="mega-menu-view-all" onClick={onClose}>
            <span>{category.viewAllLabel}</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}
