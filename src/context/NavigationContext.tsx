import React, { createContext, useContext, useState } from 'react';
import { ViewRoute, FilterState, Product } from '../types';

interface NavigationContextType {
  currentRoute: ViewRoute;
  setCurrentRoute: (route: ViewRoute) => void;
  selectedCatalogueId: string | null;
  setSelectedCatalogueId: (id: string | null) => void;
  selectedCollectionId: string | null;
  setSelectedCollectionId: (id: string | null) => void;
  selectedProductId: string | null;
  setSelectedProductId: (id: string | null) => void;
  
  // Active Filter state for portfolio
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
  
  // Global search modal
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;

  // Global Corporate Enquiry Modal
  isEnquiryModalOpen: boolean;
  setIsEnquiryModalOpen: (open: boolean) => void;
  enquiryProductContext: Product | null;
  setEnquiryProductContext: (product: Product | null) => void;
  openCorporateEnquiry: (product?: Product) => void;
  
  // Fast Navigation Helpers
  navigateToProduct: (productId: string) => void;
  navigateToCategory: (categoryId: string) => void;
  navigateToSubcategory: (categoryId: string, subcategoryId: string) => void;
  navigateToCollection: (collectionName: string) => void;
  navigateToCatalogueViewer: (catalogueId: string) => void;
}

const initialFilters: FilterState = {
  searchQuery: '',
  category: 'all',
  subcategory: 'all',
  collection: 'all',
  size: 'all',
  gsm: 'all',
  ringType: 'all',
  sortBy: 'featured'
};

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

export const NavigationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentRoute, setCurrentRouteState] = useState<ViewRoute>('home');
  const [selectedCatalogueId, setSelectedCatalogueId] = useState<string | null>('worldone');
  const [selectedCollectionId, setSelectedCollectionId] = useState<string | null>(null);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);
  const [enquiryProductContext, setEnquiryProductContext] = useState<Product | null>(null);

  const setCurrentRoute = (route: ViewRoute) => {
    setCurrentRouteState(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetFilters = () => {
    setFilters(initialFilters);
  };

  const openCorporateEnquiry = (product?: Product) => {
    if (product) {
      setEnquiryProductContext(product);
    } else {
      setEnquiryProductContext(null);
    }
    setIsEnquiryModalOpen(true);
  };

  const navigateToProduct = (productId: string) => {
    setSelectedProductId(productId);
    setCurrentRoute('product-detail');
  };

  const navigateToCategory = (categoryId: string) => {
    setFilters({
      ...initialFilters,
      category: categoryId
    });
    setCurrentRoute('products');
  };

  const navigateToSubcategory = (categoryId: string, subcategoryId: string) => {
    setFilters({
      ...initialFilters,
      category: categoryId,
      subcategory: subcategoryId
    });
    setCurrentRoute('products');
  };

  const navigateToCollection = (collectionName: string) => {
    setFilters({
      ...initialFilters,
      collection: collectionName
    });
    setCurrentRoute('products');
  };

  const navigateToCatalogueViewer = (catalogueId: string) => {
    setSelectedCatalogueId(catalogueId);
    setCurrentRoute('catalogue-viewer');
  };

  return (
    <NavigationContext.Provider
      value={{
        currentRoute,
        setCurrentRoute,
        selectedCatalogueId,
        setSelectedCatalogueId,
        selectedCollectionId,
        setSelectedCollectionId,
        selectedProductId,
        setSelectedProductId,
        filters,
        setFilters,
        resetFilters,
        isSearchOpen,
        setIsSearchOpen,
        isEnquiryModalOpen,
        setIsEnquiryModalOpen,
        enquiryProductContext,
        setEnquiryProductContext,
        openCorporateEnquiry,
        navigateToProduct,
        navigateToCategory,
        navigateToSubcategory,
        navigateToCollection,
        navigateToCatalogueViewer
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
};

export const useNavigation = () => {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within a NavigationProvider');
  }
  return context;
};
