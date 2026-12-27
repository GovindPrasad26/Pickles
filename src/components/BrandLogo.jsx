import React from 'react';
import { Link } from 'react-router-dom';

export default function BrandLogo({ variant = 'dark', to = '/' }) {
  const isLight = variant === 'light';

  return (
    <Link
      to={to}
      className={`brand-logo ${isLight ? 'brand-logo--light' : ''}`}
      aria-label="Nayana Sri Pickles Home"
    >
      <img
        src="/images/logo.png"
        alt="Nayana Sri Pickles"
        className="brand-logo-img"
      />
    </Link>
  );
}
