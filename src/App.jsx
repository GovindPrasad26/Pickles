import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { SettingsProvider } from './context/SettingsContext';

// Customer Layout & Pages
import CustomerLayout from './layouts/CustomerLayout';
import HomePage from './pages/HomePage';
import VegPicklesPage from './pages/VegPicklesPage';
import NonVegPicklesPage from './pages/NonVegPicklesPage';
import DryFishPage from './pages/DryFishPage';
import PowdersPage from './pages/PowdersPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import DynamicCategoryPage from './pages/DynamicCategoryPage';
import ProductDetailPage from './pages/ProductDetailPage';
import DeliveryAddressPage from './pages/DeliveryAddressPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <SettingsProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          {/* Public Customer Website */}
          <Route element={<CustomerLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/veg-pickles" element={<VegPicklesPage />} />
            <Route path="/non-veg-pickles" element={<NonVegPicklesPage />} />
            <Route path="/dry-fish" element={<DryFishPage />} />
            <Route path="/powders" element={<PowdersPage />} />
            <Route path="/product/:slug" element={<ProductDetailPage />} />
            <Route path="/category/:slug" element={<DynamicCategoryPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/delivery-address" element={<DeliveryAddressPage />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </SettingsProvider>
  );
}
