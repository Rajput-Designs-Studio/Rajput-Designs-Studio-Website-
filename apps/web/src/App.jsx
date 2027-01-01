import React from 'react';
import { Route, Routes } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import HomePage from './pages/HomePage.jsx';
import PortfolioGalleryPage from './pages/PortfolioGalleryPage.jsx';
import PricingPage from './pages/PricingPage.jsx';
import MenuDesignPage from './pages/MenuDesignPage.jsx';
import ProjectDetailPage from './pages/ProjectDetailPage.jsx';
import CheckoutPage from './pages/CheckoutPage.jsx';
import OrderFormPage from './pages/OrderFormPage.jsx';
import OrderReceivedPage from './pages/OrderReceivedPage.jsx';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

// A new page also needs a line in tools/build.js, which writes the HTML file of every page.
function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/portfolio-gallery" element={<PortfolioGalleryPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/restaurant-menu-design" element={<MenuDesignPage />} />
        <Route path="/checkout/:slug" element={<CheckoutPage />} />
        <Route path="/order/:slug" element={<OrderFormPage />} />
        <Route path="/order-received" element={<OrderReceivedPage />} />
        <Route path="/project/:id" element={<ProjectDetailPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <SiteFooter />
    </>
  );
}

export default App;
