import React from 'react';
import CategoryPageTemplate from '../components/CategoryPageTemplate';

export default function DryFishPage() {
  return (
    <CategoryPageTemplate
      slug="dry-fish"
      fallbackTitle="Dry Fish"
      fallbackBanner="/images/cat-dry-fish.jpg"
    />
  );
}
