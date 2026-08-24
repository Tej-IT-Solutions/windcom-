import React, { useState, useEffect, useRef } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { useEnquiry } from '../../context/EnquiryContext';
import { PRODUCTS } from '../../data/products';
import { CATEGORIES } from '../../data/categories';
import { 
  Search, 
  X, 
  ArrowRight, 
  Tag, 
  FileText, 
  BookOpen, 
  Layers, 
  Plus, 
  Check, 
  CornerDownLeft 
} from 'lucide-react';

export const SearchOverlay: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, navigateToProduct, navigateToCategory, navigateToCollection } = useNavigation();
  const { addToEnquiry } = useEnquiry();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSearchOpen) {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen, setIsSearchOpen]);

  if (!isSearchOpen) return null;

  const cleanQuery = query.toLowerCase().trim();

  // Search matching across products (name, sku, category, collection, gsm, tags, description)
  const matchedProducts = cleanQuery
    ? PRODUCTS.filter((p) => {
        return (
          p.name.toLowerCase().includes(cleanQuery) ||
          p.sku.toLowerCase().includes(cleanQuery) ||
          p.categoryName.toLowerCase().includes(cleanQuery) ||
          (p.collection && p.collection.toLowerCase().includes(cleanQuery)) ||
          p.tags.some((t) => t.toLowerCase().includes(cleanQuery)) ||
          (p.gsm && p.gsm.toString().includes(cleanQuery)) ||
          p.sizes.some((s) => s.toLowerCase().includes(cleanQuery)) ||
          p.description.toLowerCase().includes(cleanQuery)
        );
      }).slice(0, 8)
    : [];

  const matchedCategories = cleanQuery
    ? CATEGORIES.filter((c) =>
        c.name.toLowerCase().includes(cleanQuery) ||
        c.subcategories.some((s) => s.name.toLowerCase().includes(cleanQuery))
      )
    : [];

  const popularSearches = [
    'A4 Ring Binder',
    'FLUCT Journal',
    '300 GSM Watercolour',
    'Cash Memo NCR',
    'Display Book 40 Pockets',
    '150 GSM Pro Sketcher',
    'Rangeela 5-Subject',
    'Lever Arch File'
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-6 md:p-16 bg-stone-950/70 backdrop-blur-sm animate-in fade-in duration-150"
      id="windcom-search-overlay"
      onClick={() => setIsSearchOpen(false)}
    >
      <div
        className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden flex flex-col max-h-[85vh] animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center px-5 py-4 border-b border-stone-200 bg-stone-50/70">
          <Search className="w-5 h-5 text-red-600 shrink-0 mr-3" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by product name, SKU (e.g. WO-RB-2D), GSM, size (A4, A3), or category..."
            className="w-full bg-transparent text-stone-900 placeholder:text-stone-400 text-sm sm:text-base font-medium focus:outline-hidden"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-stone-400 hover:text-stone-700 mr-2 rounded-full hover:bg-stone-200"
              aria-label="Clear query"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={() => setIsSearchOpen(false)}
            className="text-xs font-semibold text-stone-500 hover:text-stone-800 bg-white border border-stone-200 px-2 py-1 rounded shadow-xs"
          >
            ESC
          </button>
        </div>

        {/* Search Results / Suggestions Body */}
        <div className="overflow-y-auto p-5 space-y-6 divide-y divide-stone-100">
          
          {/* If query empty: Show quick categories & trending searches */}
          {!cleanQuery && (
            <div className="space-y-5">
              <div>
                <h4 className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-2.5">
                  Popular Catalogue Searches
                </h4>
                <div className="flex flex-wrap gap-2">
                  {popularSearches.map((term) => (
                    <button
                      key={term}
                      onClick={() => setQuery(term)}
                      className="text-xs font-medium bg-stone-100 hover:bg-red-50 hover:text-red-700 text-stone-700 px-3 py-1.5 rounded-lg border border-stone-200/80 transition-colors flex items-center gap-1.5"
                    >
                      <Tag className="w-3 h-3 text-stone-400" />
                      <span>{term}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4">
                <h4 className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-2.5">
                  Official Catalogue Sections
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        navigateToCategory(cat.id);
                        setIsSearchOpen(false);
                      }}
                      className="text-left p-3 rounded-xl border border-stone-200 hover:border-red-300 hover:bg-red-50/30 transition-all flex items-center justify-between group"
                    >
                      <div>
                        <div className="font-bold text-xs text-stone-900 group-hover:text-red-600">
                          {cat.name}
                        </div>
                        <div className="text-[11px] text-stone-500 truncate max-w-[200px]">
                          {cat.catalogueSource}
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-red-600 group-hover:translate-x-1 transition-transform" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* If query entered: Show matched categories & matched products */}
          {cleanQuery && (
            <>
              {/* Category Matches */}
              {matchedCategories.length > 0 && (
                <div className="pb-2">
                  <h4 className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-2">
                    Matching Categories ({matchedCategories.length})
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {matchedCategories.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => {
                          navigateToCategory(cat.id);
                          setIsSearchOpen(false);
                        }}
                        className="text-left p-2.5 rounded-lg bg-stone-50 hover:bg-red-50 border border-stone-200/80 hover:border-red-200 flex items-center justify-between group"
                      >
                        <span className="font-bold text-xs text-stone-800 group-hover:text-red-600">
                          {cat.name}
                        </span>
                        <span className="text-[10px] font-semibold text-stone-500 bg-white px-2 py-0.5 rounded border border-stone-200">
                          Catalogue Section
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Product Matches */}
              <div className="pt-2">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-xs font-bold text-stone-400 uppercase tracking-wider">
                    Matching Products ({matchedProducts.length})
                  </h4>
                  <span className="text-[11px] text-stone-400">
                    Click product to view full specifications
                  </span>
                </div>

                {matchedProducts.length === 0 && matchedCategories.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-sm font-semibold text-stone-700">No products matching "{query}"</p>
                    <p className="text-xs text-stone-500 mt-1">Try searching for SKU codes, GSM weights (e.g. 150, 300), or product categories.</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {matchedProducts.map((product) => (
                      <div
                        key={product.id}
                        onClick={() => {
                          navigateToProduct(product.id);
                          setIsSearchOpen(false);
                        }}
                        className="p-3 rounded-xl border border-stone-200 hover:border-red-400 hover:bg-stone-50/90 transition-all flex items-center justify-between cursor-pointer group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-12 h-12 rounded-lg object-cover bg-stone-100 border border-stone-200 shrink-0"
                            loading="lazy"
                          />
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 bg-stone-100 text-stone-700 rounded border border-stone-200">
                                {product.sku}
                              </span>
                              <span className="text-[11px] font-semibold text-red-600 truncate">
                                {product.collection || product.brand}
                              </span>
                            </div>
                            <h5 className="font-bold text-xs sm:text-sm text-stone-900 group-hover:text-red-600 truncate mt-0.5">
                              {product.name}
                            </h5>
                            <p className="text-[11px] text-stone-500 truncate">
                              {product.categoryName} • {product.sizes.join(', ')} {product.gsm ? `• ${product.gsm} GSM` : ''}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0 ml-3" onClick={(e) => e.stopPropagation()}>
                          <button
                            onClick={() => {
                              addToEnquiry(product, 1);
                            }}
                            className="p-2 rounded-lg bg-stone-100 hover:bg-red-600 hover:text-white text-stone-700 text-xs font-semibold transition-colors flex items-center gap-1"
                            title="Add to B2B Enquiry"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline text-[11px]">Enquire</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}

        </div>

        {/* Bottom Footer hint */}
        <div className="px-5 py-2.5 bg-stone-50 border-t border-stone-200 flex items-center justify-between text-[11px] text-stone-500">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <kbd className="px-1 py-0.5 bg-white border border-stone-200 rounded font-mono text-[10px]">↑</kbd>
              <kbd className="px-1 py-0.5 bg-white border border-stone-200 rounded font-mono text-[10px]">↓</kbd> to navigate
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1 py-0.5 bg-white border border-stone-200 rounded font-mono text-[10px]">ESC</kbd> to close
            </span>
          </div>
          <span className="font-medium text-stone-600">
            Windcom Master Catalogue Index
          </span>
        </div>
      </div>
    </div>
  );
};
