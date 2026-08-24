import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, EnquiryItem, EnquirySubmission } from '../types';

interface EnquiryContextType {
  enquiryItems: EnquiryItem[];
  addToEnquiry: (product: Product, quantity?: number, selectedSize?: string, selectedColour?: string, notes?: string) => void;
  removeFromEnquiry: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  updateItemNotes: (productId: string, notes: string) => void;
  clearEnquiry: () => void;
  totalItemsCount: number;
  
  // Comparison
  compareItems: Product[];
  addToCompare: (product: Product) => boolean;
  removeFromCompare: (productId: string) => void;
  clearCompare: () => void;
  isComparing: (productId: string) => boolean;
  
  // UI Drawers & Modals
  isEnquiryDrawerOpen: boolean;
  setIsEnquiryDrawerOpen: (open: boolean) => void;
  isCompareDrawerOpen: boolean;
  setIsCompareDrawerOpen: (open: boolean) => void;
  selectedProductForModal: Product | null;
  setSelectedProductForModal: (product: Product | null) => void;
  
  // Toast notifications
  toastMessage: string | null;
  showToast: (msg: string) => void;
  
  // Submission
  submitEnquiry: (data: Omit<EnquirySubmission, 'id' | 'items' | 'submittedAt'>) => Promise<{ success: boolean; id: string }>;
  submissionHistory: EnquirySubmission[];
}

const EnquiryContext = createContext<EnquiryContextType | undefined>(undefined);

export const EnquiryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [enquiryItems, setEnquiryItems] = useState<EnquiryItem[]>(() => {
    try {
      const saved = localStorage.getItem('windcom_enquiry_basket');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [compareItems, setCompareItems] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('windcom_compare_items');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isEnquiryDrawerOpen, setIsEnquiryDrawerOpen] = useState(false);
  const [isCompareDrawerOpen, setIsCompareDrawerOpen] = useState(false);
  const [selectedProductForModal, setSelectedProductForModal] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [submissionHistory, setSubmissionHistory] = useState<EnquirySubmission[]>(() => {
    try {
      const saved = localStorage.getItem('windcom_enquiry_history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('windcom_enquiry_basket', JSON.stringify(enquiryItems));
    } catch {
      // Ignore
    }
  }, [enquiryItems]);

  useEffect(() => {
    try {
      localStorage.setItem('windcom_compare_items', JSON.stringify(compareItems));
    } catch {
      // Ignore
    }
  }, [compareItems]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 3200);
  };

  const addToEnquiry = (
    product: Product, 
    quantity = 1, 
    selectedSize?: string, 
    selectedColour?: string, 
    notes?: string
  ) => {
    setEnquiryItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
          selectedSize: selectedSize || updated[existingIndex].selectedSize,
          selectedColour: selectedColour || updated[existingIndex].selectedColour,
          notes: notes !== undefined ? notes : updated[existingIndex].notes
        };
        showToast(`Updated quantity for "${product.name}" in enquiry basket`);
        return updated;
      } else {
        showToast(`Added "${product.name}" to enquiry basket`);
        return [
          ...prev,
          {
            product,
            quantity,
            selectedSize: selectedSize || product.sizes[0] || 'Standard',
            selectedColour: selectedColour || product.colours[0] || 'Standard',
            notes: notes || ''
          }
        ];
      }
    });
  };

  const removeFromEnquiry = (productId: string) => {
    setEnquiryItems((prev) => prev.filter((item) => item.product.id !== productId));
    showToast('Item removed from enquiry basket');
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromEnquiry(productId);
      return;
    }
    setEnquiryItems((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const updateItemNotes = (productId: string, notes: string) => {
    setEnquiryItems((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, notes } : item))
    );
  };

  const clearEnquiry = () => {
    setEnquiryItems([]);
  };

  // Compare functions
  const addToCompare = (product: Product): boolean => {
    if (compareItems.some((item) => item.id === product.id)) {
      removeFromCompare(product.id);
      return false;
    }
    if (compareItems.length >= 4) {
      showToast('Maximum 4 items can be compared at once');
      return false;
    }
    setCompareItems((prev) => [...prev, product]);
    showToast(`Added "${product.name}" to comparison`);
    return true;
  };

  const removeFromCompare = (productId: string) => {
    setCompareItems((prev) => prev.filter((item) => item.id !== productId));
    showToast('Removed item from comparison');
  };

  const clearCompare = () => {
    setCompareItems([]);
  };

  const isComparing = (productId: string) => {
    return compareItems.some((item) => item.id === productId);
  };

  const totalItemsCount = enquiryItems.reduce((acc, item) => acc + item.quantity, 0);

  const submitEnquiry = async (
    data: Omit<EnquirySubmission, 'id' | 'items' | 'submittedAt'>
  ): Promise<{ success: boolean; id: string }> => {
    const submissionId = 'WND-' + Math.floor(100000 + Math.random() * 900000);
    const newSubmission: EnquirySubmission = {
      ...data,
      id: submissionId,
      items: [...enquiryItems],
      submittedAt: new Date().toISOString()
    };

    const updatedHistory = [newSubmission, ...submissionHistory];
    setSubmissionHistory(updatedHistory);
    try {
      localStorage.setItem('windcom_enquiry_history', JSON.stringify(updatedHistory));
    } catch {
      // Ignore
    }

    clearEnquiry();
    return { success: true, id: submissionId };
  };

  return (
    <EnquiryContext.Provider
      value={{
        enquiryItems,
        addToEnquiry,
        removeFromEnquiry,
        updateQuantity,
        updateItemNotes,
        clearEnquiry,
        totalItemsCount,
        compareItems,
        addToCompare,
        removeFromCompare,
        clearCompare,
        isComparing,
        isEnquiryDrawerOpen,
        setIsEnquiryDrawerOpen,
        isCompareDrawerOpen,
        setIsCompareDrawerOpen,
        selectedProductForModal,
        setSelectedProductForModal,
        toastMessage,
        showToast,
        submitEnquiry,
        submissionHistory
      }}
    >
      {children}
    </EnquiryContext.Provider>
  );
};

export const useEnquiry = () => {
  const context = useContext(EnquiryContext);
  if (!context) {
    throw new Error('useEnquiry must be used within an EnquiryProvider');
  }
  return context;
};
