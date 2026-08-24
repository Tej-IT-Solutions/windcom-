import React, { useState, useMemo } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { useEnquiry } from '../context/EnquiryContext';
import { PRODUCTS } from '../data/products';
import { CATEGORIES } from '../data/categories';
import { COLLECTIONS } from '../data/collections';
import { Product } from '../types';
import { 
  Filter, 
  Search, 
  X, 
  SlidersHorizontal, 
  Grid, 
  List, 
  Table, 
  Plus, 
  Check, 
  Layers, 
  ArrowRight, 
  ChevronRight, 
  RotateCcw,
  Sparkles,
  ShoppingBag,
  Eye,
  FileSpreadsheet,
  BookOpen
} from 'lucide-react';

export const ProductListingPage: React.FC = () => {
  const { filters, setFilters, resetFilters, navigateToProduct, navigateToCategory } = useNavigation();
  const { addToEnquiry, toggleCompare, isProductInCompare } = useEnquiry();

  const [viewMode, setViewMode] = useState<'grid' | 'list' | 'table'>('grid');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState(filters.searchQuery || '');
  const [selectedGsmRange, setSelectedGsmRange] = useState<string>('all');
  const [selectedFeatureTag, setSelectedFeatureTag] = useState<string>('all');

  // Filter computation
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      // Category filter
      if (filters.category && p.category !== filters.category) return false;

      // Subcategory filter
      if (filters.subcategory && p.subcategory !== filters.subcategory) return false;

      // Collection filter
      if (filters.collection && p.collection !== filters.collection && p.brand !== filters.collection) return false;

      // Catalogue filter
      if (filters.catalogue && p.catalogue !== filters.catalogue) return false;

      // Size filter
      if (filters.size && !p.sizes.includes(filters.size)) return false;

      // GSM Range
      if (selectedGsmRange !== 'all') {
        if (!p.gsm) return false;
        const gsmVal = typeof p.gsm === 'number' ? p.gsm : parseInt(String(p.gsm), 10) || 0;
        if (selectedGsmRange === '<70' && gsmVal >= 70) return false;
        if (selectedGsmRange === '70-90' && (gsmVal < 70 || gsmVal > 90)) return false;
        if (selectedGsmRange === '100-180' && (gsmVal < 100 || gsmVal > 180)) return false;
        if (selectedGsmRange === '200+' && gsmVal < 200) return false;
      }

      // Feature Tag
      if (selectedFeatureTag !== 'all') {
        if (!p.tags.includes(selectedFeatureTag)) return false;
      }

      // Search Query
      if (localSearch.trim()) {
        const q = localSearch.toLowerCase().trim();
        const match =
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q) ||
          (p.collection && p.collection.toLowerCase().includes(q)) ||
          p.tags.some((t) => t.toLowerCase().includes(q)) ||
          (p.gsm && p.gsm.toString().includes(q)) ||
          p.sizes.some((s) => s.toLowerCase().includes(q)) ||
          p.description.toLowerCase().includes(q);
        if (!match) return false;
      }

      return true;
    }).sort((a, b) => {
      if (filters.sortBy === 'name-asc') return a.name.localeCompare(b.name);
      if (filters.sortBy === 'name-desc') return b.name.localeCompare(a.name);
      if (filters.sortBy === 'sku') return a.sku.localeCompare(b.sku);
      if (filters.sortBy === 'gsm-high') {
        const aGsm = typeof a.gsm === 'number' ? a.gsm : parseInt(String(a.gsm || 0), 10) || 0;
        const bGsm = typeof b.gsm === 'number' ? b.gsm : parseInt(String(b.gsm || 0), 10) || 0;
        return bGsm - aGsm;
      }
      if (filters.sortBy === 'gsm-low') {
        const aGsm = typeof a.gsm === 'number' ? a.gsm : parseInt(String(a.gsm || 0), 10) || 0;
        const bGsm = typeof b.gsm === 'number' ? b.gsm : parseInt(String(b.gsm || 0), 10) || 0;
        return aGsm - bGsm;
      }
      return 0; // default featured
    });
  }, [filters, localSearch, selectedGsmRange, selectedFeatureTag]);

  // Extract available unique tags & sizes for filters
  const allTags = Array.from(new Set(PRODUCTS.flatMap((p) => p.tags))).slice(0, 12);
  const allSizes = ['A4', 'A5', 'B5', 'A3', 'A6', 'FS (Foolscap)', '6x8.5"', '4x6"'];

  const currentCategoryObj = CATEGORIES.find((c) => c.id === filters.category);

  return (
    <div className="bg-stone-50 min-h-screen pb-20 pt-6" id="product-listing-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Breadcrumb & Heading Bar */}
        <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-2xs space-y-4">
          
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-stone-500 flex-wrap">
            <button onClick={() => resetFilters()} className="hover:text-stone-900">
              Catalogue Directory
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
            {currentCategoryObj ? (
              <>
                <button
                  onClick={() => setFilters({ category: currentCategoryObj.id, subcategory: undefined })}
                  className="font-medium text-stone-700 hover:text-stone-900"
                >
                  {currentCategoryObj.name}
                </button>
                {filters.subcategory && (
                  <>
                    <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
                    <span className="font-bold text-stone-900">
                      {currentCategoryObj.subcategories.find((s) => s.id === filters.subcategory)?.name || filters.subcategory}
                    </span>
                  </>
                )}
              </>
            ) : filters.collection ? (
              <span className="font-bold text-stone-900">Collection: {filters.collection}</span>
            ) : (
              <span className="font-bold text-stone-900">All Product Lines</span>
            )}
          </div>

          {/* Heading with Active Count */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
                {currentCategoryObj
                  ? currentCategoryObj.name
                  : filters.collection
                  ? `${filters.collection} Collection`
                  : 'Master Product Catalogue'}
              </h1>
              <p className="text-xs sm:text-sm text-stone-500 mt-1">
                Showing {filteredProducts.length} verified products from official 2026 specifications
              </p>
            </div>

            {/* Quick Actions (Reset & Mobile Filter Toggle) */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsMobileFilterOpen(true)}
                className="lg:hidden px-4 py-2 bg-stone-900 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-xs"
              >
                <Filter className="w-4 h-4" />
                <span>Filters ({filters.category ? 1 : 0} active)</span>
              </button>

              {(filters.category || filters.subcategory || filters.collection || filters.size || localSearch || selectedGsmRange !== 'all' || selectedFeatureTag !== 'all') && (
                <button
                  onClick={() => {
                    resetFilters();
                    setLocalSearch('');
                    setSelectedGsmRange('all');
                    setSelectedFeatureTag('all');
                  }}
                  className="px-3.5 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors border border-stone-300"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset All</span>
                </button>
              )}
            </div>
          </div>

          {/* Search & Sort Controls Bar */}
          <div className="pt-4 border-t border-stone-100 flex flex-col sm:flex-row items-center justify-between gap-3">
            
            {/* Search within results */}
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                placeholder="Filter by SKU, GSM, size, or name..."
                className="w-full text-xs pl-9 pr-8 py-2 bg-stone-50 border border-stone-200 rounded-xl placeholder:text-stone-400 focus:outline-hidden focus:bg-white focus:border-red-600"
              />
              {localSearch && (
                <button
                  onClick={() => setLocalSearch('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Sort & View Mode Switcher */}
            <div className="flex items-center justify-between w-full sm:w-auto gap-3">
              <div className="flex items-center gap-2 text-xs">
                <span className="text-stone-500 font-medium whitespace-nowrap">Sort:</span>
                <select
                  value={filters.sortBy}
                  onChange={(e) => setFilters({ sortBy: e.target.value as any })}
                  className="text-xs px-2.5 py-1.5 bg-stone-50 border border-stone-200 rounded-lg text-stone-800 font-medium focus:outline-hidden focus:border-red-600"
                >
                  <option value="featured">Featured Sequence</option>
                  <option value="name-asc">Product Name (A-Z)</option>
                  <option value="name-desc">Product Name (Z-A)</option>
                  <option value="sku">SKU Code</option>
                  <option value="gsm-high">GSM (Highest First)</option>
                  <option value="gsm-low">GSM (Lowest First)</option>
                </select>
              </div>

              {/* View Layout Toggle */}
              <div className="flex items-center border border-stone-200 rounded-lg p-0.5 bg-stone-50">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded-md transition-colors ${
                    viewMode === 'grid' ? 'bg-white text-red-600 shadow-2xs' : 'text-stone-500 hover:text-stone-800'
                  }`}
                  title="Grid View"
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded-md transition-colors ${
                    viewMode === 'list' ? 'bg-white text-red-600 shadow-2xs' : 'text-stone-500 hover:text-stone-800'
                  }`}
                  title="Detailed List View"
                >
                  <List className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('table')}
                  className={`p-1.5 rounded-md transition-colors ${
                    viewMode === 'table' ? 'bg-white text-red-600 shadow-2xs' : 'text-stone-500 hover:text-stone-800'
                  }`}
                  title="Spec Matrix Table View"
                >
                  <Table className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

        </div>

        {/* Main Content Layout: Sidebar + Results */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* DESKTOP FILTER SIDEBAR */}
          <aside className="hidden lg:block lg:col-span-3 bg-white p-5 rounded-2xl border border-stone-200 shadow-2xs space-y-6 sticky top-24 max-h-[85vh] overflow-y-auto">
            
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-stone-100">
              <span className="font-bold text-xs uppercase tracking-wider text-stone-900 flex items-center gap-1.5">
                <SlidersHorizontal className="w-3.5 h-3.5 text-red-600" />
                Catalogue Filters
              </span>
            </div>

            {/* Category Filter */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-stone-600 uppercase tracking-wider">
                Category Domain
              </label>
              <div className="space-y-1">
                <button
                  onClick={() => setFilters({ category: undefined, subcategory: undefined })}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center justify-between ${
                    !filters.category ? 'bg-red-50 text-red-700 font-bold' : 'text-stone-600 hover:bg-stone-50'
                  }`}
                >
                  <span>All Categories</span>
                  <span className="text-[10px] text-stone-400">{PRODUCTS.length}</span>
                </button>

                {CATEGORIES.map((cat) => {
                  const count = PRODUCTS.filter((p) => p.category === cat.id).length;
                  const isCatSelected = filters.category === cat.id;

                  return (
                    <div key={cat.id} className="space-y-1">
                      <button
                        onClick={() => setFilters({ category: cat.id, subcategory: undefined })}
                        className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center justify-between ${
                          isCatSelected ? 'bg-red-50 text-red-700 font-bold' : 'text-stone-700 hover:bg-stone-50'
                        }`}
                      >
                        <span className="truncate">{cat.name}</span>
                        <span className="text-[10px] text-stone-400 font-mono">{count}</span>
                      </button>

                      {/* Subcategories if category selected */}
                      {isCatSelected && (
                        <div className="pl-3 space-y-0.5 border-l-2 border-red-200 ml-2 pt-0.5">
                          {cat.subcategories.map((sub) => {
                            const subCount = PRODUCTS.filter((p) => p.subcategory === sub.id).length;
                            const isSubSelected = filters.subcategory === sub.id;
                            return (
                              <button
                                key={sub.id}
                                onClick={() => setFilters({ subcategory: sub.id })}
                                className={`w-full text-left px-2 py-1 rounded text-[11px] transition-colors flex items-center justify-between ${
                                  isSubSelected ? 'text-red-700 font-bold bg-red-100/50' : 'text-stone-500 hover:text-stone-800'
                                }`}
                              >
                                <span className="truncate">{sub.name}</span>
                                <span className="text-[9.5px] font-mono">{subCount}</span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Paper GSM Weight Filter */}
            <div className="space-y-2 pt-3 border-t border-stone-100">
              <label className="text-xs font-bold text-stone-600 uppercase tracking-wider">
                Paper Weight (GSM)
              </label>
              <div className="grid grid-cols-2 gap-1.5 text-xs">
                {[
                  { id: 'all', label: 'All GSM' },
                  { id: '<70', label: '< 70 GSM' },
                  { id: '70-90', label: '70-90 GSM' },
                  { id: '100-180', label: '100-180 GSM' },
                  { id: '200+', label: '200-300+ GSM' }
                ].map((gsm) => (
                  <button
                    key={gsm.id}
                    onClick={() => setSelectedGsmRange(gsm.id)}
                    className={`px-2 py-1 rounded-md text-[11px] font-medium border text-center transition-colors ${
                      selectedGsmRange === gsm.id
                        ? 'bg-stone-900 text-white border-stone-900 font-bold'
                        : 'bg-stone-50 text-stone-700 border-stone-200 hover:border-stone-300'
                    }`}
                  >
                    {gsm.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Sizes Filter */}
            <div className="space-y-2 pt-3 border-t border-stone-100">
              <label className="text-xs font-bold text-stone-600 uppercase tracking-wider">
                Standard Sizes
              </label>
              <div className="flex flex-wrap gap-1.5">
                {allSizes.map((sz) => {
                  const isSizeActive = filters.size === sz;
                  return (
                    <button
                      key={sz}
                      onClick={() => setFilters({ size: isSizeActive ? undefined : sz })}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-medium border transition-colors ${
                        isSizeActive
                          ? 'bg-red-600 text-white border-red-600 font-bold'
                          : 'bg-stone-50 text-stone-700 border-stone-200 hover:border-stone-300'
                      }`}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Feature Tag Filter */}
            <div className="space-y-2 pt-3 border-t border-stone-100">
              <label className="text-xs font-bold text-stone-600 uppercase tracking-wider">
                Features & Attributes
              </label>
              <div className="flex flex-wrap gap-1.5">
                {allTags.map((tag) => {
                  const isTagActive = selectedFeatureTag === tag;
                  return (
                    <button
                      key={tag}
                      onClick={() => setSelectedFeatureTag(isTagActive ? 'all' : tag)}
                      className={`px-2 py-0.5 rounded text-[10.5px] border transition-colors ${
                        isTagActive
                          ? 'bg-stone-800 text-white border-stone-800 font-semibold'
                          : 'bg-stone-50 text-stone-600 border-stone-200 hover:border-stone-300'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

          </aside>

          {/* MAIN PRODUCTS RESULTS AREA */}
          <main className="lg:col-span-9 space-y-4">
            
            {/* Empty State */}
            {filteredProducts.length === 0 ? (
              <div className="bg-white p-12 rounded-2xl border border-stone-200 text-center space-y-4">
                <Search className="w-12 h-12 text-stone-300 mx-auto" />
                <h3 className="text-base font-bold text-stone-800">
                  No products matched your exact filter parameters
                </h3>
                <p className="text-xs text-stone-500 max-w-sm mx-auto">
                  Try clearing some filter criteria, resetting GSM ranges, or searching with broader keywords.
                </p>
                <button
                  onClick={() => {
                    resetFilters();
                    setLocalSearch('');
                    setSelectedGsmRange('all');
                    setSelectedFeatureTag('all');
                  }}
                  className="px-4 py-2 bg-stone-900 text-white rounded-xl text-xs font-bold hover:bg-stone-800 transition-colors"
                >
                  Reset All Filters
                </button>
              </div>
            ) : viewMode === 'grid' ? (
              /* VIEW MODE 1: GRID VIEW */
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredProducts.map((product) => {
                  const inCompare = isProductInCompare(product.id);
                  return (
                    <div
                      key={product.id}
                      className="bg-white rounded-2xl border border-stone-200 hover:border-red-400 p-4 space-y-3 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between group"
                    >
                      <div className="space-y-2.5">
                        {/* Image Container */}
                        <div 
                          onClick={() => navigateToProduct(product.id)}
                          className="relative rounded-xl overflow-hidden h-48 bg-stone-100 border border-stone-100 cursor-pointer"
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            loading="lazy"
                          />
                          <div className="absolute top-2.5 left-2.5 font-mono text-[10px] font-bold text-stone-900 bg-white/95 px-2 py-0.5 rounded shadow-xs border border-stone-200">
                            {product.sku}
                          </div>
                          {product.collection && (
                            <div className="absolute top-2.5 right-2.5 text-[10px] font-bold text-white bg-red-600 px-2 py-0.5 rounded shadow-xs">
                              {product.collection}
                            </div>
                          )}
                          <div className="absolute bottom-2 left-2 right-2 flex justify-between text-[10px] font-medium text-stone-700 bg-white/90 backdrop-blur-xs px-2 py-1 rounded">
                            <span>{product.sizes.join(', ')}</span>
                            {product.gsm ? <span>{product.gsm} GSM</span> : <span>{product.pages ? `${product.pages} Pgs` : 'Standard'}</span>}
                          </div>
                        </div>

                        {/* Title & Info */}
                        <div>
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="text-stone-500 font-medium truncate max-w-[150px]">
                              {product.categoryName}
                            </span>
                            <span className="font-mono text-stone-400 text-[10px]">
                              {product.catalogue}
                            </span>
                          </div>

                          <h3
                            onClick={() => navigateToProduct(product.id)}
                            className="font-bold text-sm text-stone-900 group-hover:text-red-600 transition-colors line-clamp-2 mt-0.5 cursor-pointer leading-snug"
                          >
                            {product.name}
                          </h3>

                          <p className="text-xs text-stone-500 line-clamp-2 mt-1 leading-relaxed">
                            {product.description}
                          </p>
                        </div>
                      </div>

                      {/* Specs & Actions Footer */}
                      <div className="pt-3 border-t border-stone-100 space-y-2">
                        {/* Micro specs */}
                        <div className="flex items-center justify-between text-[11px] text-stone-500 bg-stone-50 px-2.5 py-1.5 rounded-lg border border-stone-100">
                          <span className="truncate max-w-[140px]">Carton: {product.packaging || 'Standard'}</span>
                          <span className="font-semibold text-stone-700">{product.ringType || 'Bound'}</span>
                        </div>

                        <div className="flex gap-2">
                          <button
                            onClick={() => navigateToProduct(product.id)}
                            className="flex-1 py-2 px-3 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5 shadow-2xs"
                          >
                            <span>View Specs</span>
                          </button>

                          <button
                            onClick={() => addToEnquiry(product, 1)}
                            className="py-2 px-2.5 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1"
                            title="Add to RFQ Schedule"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>RFQ</span>
                          </button>

                          <button
                            onClick={() => toggleCompare(product)}
                            className={`p-2 rounded-xl text-xs font-semibold transition-colors border ${
                              inCompare
                                ? 'bg-stone-900 text-white border-stone-900'
                                : 'bg-stone-100 hover:bg-stone-200 text-stone-700 border-stone-200'
                            }`}
                            title="Compare specifications"
                          >
                            <Layers className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : viewMode === 'list' ? (
              /* VIEW MODE 2: DETAILED LIST VIEW */
              <div className="space-y-3">
                {filteredProducts.map((product) => {
                  const inCompare = isProductInCompare(product.id);
                  return (
                    <div
                      key={product.id}
                      className="bg-white rounded-2xl border border-stone-200 hover:border-red-400 p-4 sm:p-5 shadow-2xs hover:shadow-md transition-all flex flex-col sm:flex-row gap-5 items-center justify-between group"
                    >
                      <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
                        <img
                          src={product.image}
                          alt={product.name}
                          onClick={() => navigateToProduct(product.id)}
                          className="w-24 h-24 rounded-xl object-cover bg-stone-100 border border-stone-200 shrink-0 cursor-pointer"
                        />
                        <div className="space-y-1 text-center sm:text-left">
                          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-stone-100 text-stone-800 rounded border border-stone-200">
                              {product.sku}
                            </span>
                            <span className="text-xs font-bold text-red-600">
                              {product.collection || product.brand}
                            </span>
                            <span className="text-xs text-stone-400">• {product.catalogue}</span>
                          </div>
                          <h3
                            onClick={() => navigateToProduct(product.id)}
                            className="font-bold text-base text-stone-900 group-hover:text-red-600 transition-colors cursor-pointer"
                          >
                            {product.name}
                          </h3>
                          <p className="text-xs text-stone-500 max-w-xl line-clamp-2">
                            {product.description}
                          </p>
                          <div className="flex flex-wrap gap-2 pt-1 text-[11px] text-stone-600 justify-center sm:justify-start">
                            <span className="bg-stone-50 px-2 py-0.5 rounded border border-stone-200 font-medium">
                              Sizes: {product.sizes.join(', ')}
                            </span>
                            {product.gsm && (
                              <span className="bg-stone-50 px-2 py-0.5 rounded border border-stone-200 font-mono font-medium">
                                {product.gsm} GSM
                              </span>
                            )}
                            {product.ringType && (
                              <span className="bg-stone-50 px-2 py-0.5 rounded border border-stone-200">
                                {product.ringType}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex sm:flex-col gap-2 shrink-0 w-full sm:w-auto">
                        <button
                          onClick={() => navigateToProduct(product.id)}
                          className="flex-1 sm:flex-none py-2 px-4 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold text-center transition-colors shadow-2xs"
                        >
                          View Specifications
                        </button>
                        <button
                          onClick={() => addToEnquiry(product, 1)}
                          className="flex-1 sm:flex-none py-2 px-4 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add to RFQ Schedule</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              /* VIEW MODE 3: MATRIX TABLE VIEW */
              <div className="bg-white rounded-2xl border border-stone-200 shadow-2xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-stone-100 border-b border-stone-200 text-stone-600 font-bold uppercase tracking-wider text-[10px]">
                      <tr>
                        <th className="py-3 px-4">SKU / Item</th>
                        <th className="py-3 px-4">Collection / Brand</th>
                        <th className="py-3 px-4">Sizes</th>
                        <th className="py-3 px-4">GSM / Weight</th>
                        <th className="py-3 px-4">Format / Ring</th>
                        <th className="py-3 px-4">Carton Pack</th>
                        <th className="py-3 px-4 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100 text-stone-800">
                      {filteredProducts.map((p) => (
                        <tr key={p.id} className="hover:bg-red-50/30 transition-colors group">
                          <td className="py-3 px-4">
                            <div className="font-mono font-bold text-red-600">{p.sku}</div>
                            <div 
                              onClick={() => navigateToProduct(p.id)}
                              className="font-bold text-stone-900 hover:text-red-600 cursor-pointer truncate max-w-xs"
                            >
                              {p.name}
                            </div>
                          </td>
                          <td className="py-3 px-4 font-semibold text-stone-700">
                            {p.collection || p.brand}
                          </td>
                          <td className="py-3 px-4">
                            {p.sizes.join(', ')}
                          </td>
                          <td className="py-3 px-4 font-mono font-semibold">
                            {p.gsm ? `${p.gsm} GSM` : '—'}
                          </td>
                          <td className="py-3 px-4 text-stone-600">
                            {p.ringType || (p.pages ? `${p.pages} Pgs` : 'Standard')}
                          </td>
                          <td className="py-3 px-4 text-stone-500 text-[11px]">
                            {p.packaging || 'Standard'}
                          </td>
                          <td className="py-3 px-4 text-right">
                            <button
                              onClick={() => addToEnquiry(p, 1)}
                              className="py-1 px-2.5 bg-stone-900 hover:bg-stone-800 text-white rounded-lg text-xs font-bold transition-colors inline-flex items-center gap-1 shadow-2xs"
                              title="Add to RFQ Schedule"
                            >
                              <Plus className="w-3 h-3 text-red-400" />
                              <span>+ RFQ</span>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

          </main>

        </div>

      </div>
    </div>
  );
};
