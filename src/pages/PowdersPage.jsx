import React from 'react';
import CategoryPageTemplate from '../components/CategoryPageTemplate';

export default function PowdersPage() {
  return (
    <CategoryPageTemplate
      slug="powders"
      fallbackTitle="Powders"
      fallbackBanner="/images/cat-powders.jpg"
    />
  );
}
