import React from 'react';
import CategoryPageTemplate from '../components/CategoryPageTemplate';

export default function NonVegPicklesPage() {
  return (
    <CategoryPageTemplate
      slug="non-veg-pickles"
      fallbackTitle="Non-Veg Pickles"
      fallbackBanner="/images/prod-chicken-pickle.jpg"
    />
  );
}
