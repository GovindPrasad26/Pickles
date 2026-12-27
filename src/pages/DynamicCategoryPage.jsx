import React from 'react';
import { useParams } from 'react-router-dom';
import CategoryPageTemplate from '../components/CategoryPageTemplate';

export default function DynamicCategoryPage() {
  const { slug } = useParams();
  const formatted = slug
    ? slug
        .split('-')
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(' ')
    : 'Products';

  return (
    <CategoryPageTemplate
      slug={slug}
      fallbackTitle={formatted}
      fallbackBanner="/images/hero-banner.jpg"
    />
  );
}
