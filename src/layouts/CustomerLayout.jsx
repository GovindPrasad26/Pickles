import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../components/Header';
import HowToOrder from '../components/HowToOrder';
import Footer from '../components/Footer';

export default function CustomerLayout() {
  return (
    <div className="customer-shell">
      <Header />
      <main className="customer-main">
        <Outlet />
      </main>
      <HowToOrder />
      <Footer />
    </div>
  );
}
