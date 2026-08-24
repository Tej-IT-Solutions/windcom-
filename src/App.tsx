import React, { useEffect } from 'react';
import { EnquiryProvider } from './context/EnquiryContext';
import { NavigationProvider, useNavigation } from './context/NavigationContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { SearchOverlay } from './components/layout/SearchOverlay';
import { EnquiryDrawer } from './components/layout/EnquiryDrawer';
import { CompareDrawer } from './components/layout/CompareDrawer';

// Pages
import { HomePage } from './pages/HomePage';
import { ProductListingPage } from './pages/ProductListingPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CataloguesPage } from './pages/CataloguesPage';
import { CollectionsPage } from './pages/CollectionsPage';
import { SolutionsPage } from './pages/SolutionsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

const AppContent: React.FC = () => {
  const { currentRoute } = useNavigation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentRoute]);

  const renderActiveRoute = () => {
    switch (currentRoute) {
      case 'home':
        return <HomePage />;
      case 'products':
        return <ProductListingPage />;
      case 'product-detail':
        return <ProductDetailPage />;
      case 'catalogues':
        return <CataloguesPage />;
      case 'brands':
        return <CollectionsPage />;
      case 'solutions':
        return <SolutionsPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'enquiry':
        return <ContactPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 flex flex-col font-sans selection:bg-red-500 selection:text-white">
      {/* Sticky Top Corporate Navbar */}
      <Navbar />

      {/* Main Routed Page Content */}
      <div className="flex-1">
        {renderActiveRoute()}
      </div>

      {/* Modals, Drawers & Overlays */}
      <SearchOverlay />
      <EnquiryDrawer />
      <CompareDrawer />

      {/* Corporate Master Footer */}
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <EnquiryProvider>
      <NavigationProvider>
        <AppContent />
      </NavigationProvider>
    </EnquiryProvider>
  );
}
