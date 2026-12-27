import React from 'react';
import CategoryPageTemplate from '../components/CategoryPageTemplate';

export default function VegPicklesPage() {
  return (
    <CategoryPageTemplate
      slug="veg-pickles"
      fallbackTitle="Veg Pickles"
      fallbackBanner="/images/prod-mango-pickle.jpg"
    />
  );
}
