import React, { useState } from 'react';
import { CATEGORIES } from '../../data/categories';
import { PRODUCTS } from '../../data/products';
import { useNavigation } from '../../context/NavigationContext';
import { useEnquiry } from '../../context/EnquiryContext';
import { 
  Sparkles, 
  FolderArchive, 
  BookOpen, 
  Palette, 
  Briefcase, 
  ArrowRight, 
  Layers, 
  Plus, 
  Check, 
  ExternalLink 
} from 'lucide-react';

export const ProductConstellation: React.FC = () => {
  const [activeCategoryId, setActiveCategoryId] = useState<string>('business-stationery');
  const [activeSubcategoryId, setActiveSubcategoryId] = useState<string>('ring-binders');

  const { navigateToCategory, navigateToSubcategory, navigateToProduct } = useNavigation();
  const { addToEnquiry } = useEnquiry();

  const activeCategory = CATEGORIES.find((c) => c.id === activeCategoryId) || CATEGORIES[0];
  
  // Filter representative products for the selected category & subcategory
  const activeProducts = PRODUCTS.filter((p) => {
    if (p.category !== activeCategoryId) return false;
    if (activeSubcategoryId && p.subcategory === activeSubcategoryId) return true;
    return true;
  }).slice(0, 3);

  const getCategoryIcon = (id: string) => {
    switch (id) {
      case 'business-stationery': return FolderArchive;
      case 'journals': return BookOpen;
      case 'art-craft': return Palette;
      case 'office-products': return Briefcase;
      default: return Layers;
    }
  };

  return (
    <section className="py-16 sm:py-20 bg-stone-900 text-white relative overflow-hidden" id="product-universe">
      {/* Background Decorative Grids and Radial Glows */}
      <div className="absolute inset-0 bg-radial from-stone-800/60 via-stone-900 to-stone-950 opacity-90 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-950/80 border border-red-800 text-xs font-bold text-red-400">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Signature Interactive Experience</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            The Windcom Product Universe
          </h2>

          <p className="text-xs sm:text-sm text-stone-400 leading-relaxed font-normal">
            An interactive constellation map connecting Windcom’s 4 core product domains. Select an ecosystem node to explore subcategories and inspect live product specifications.
          </p>
        </div>

        {/* Constellation Central Node Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-8">
          {CATEGORIES.map((cat) => {
            const Icon = getCategoryIcon(cat.id);
            const isSelected = cat.id === activeCategoryId;

            return (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategoryId(cat.id);
                  setActiveSubcategoryId(cat.subcategories[0]?.id || '');
                }}
                className={`p-4 sm:p-5 rounded-2xl border text-left transition-all relative overflow-hidden group ${
                  isSelected
                    ? 'bg-stone-800/95 border-red-500 shadow-lg shadow-red-950/50 ring-1 ring-red-500/50'
                    : 'bg-stone-900/80 border-stone-800 hover:border-stone-700 hover:bg-stone-800/50'
                }`}
              >
                {isSelected && (
                  <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500 animate-ping" />
                )}

                <div className="flex items-center gap-3 mb-3">
                  <div
                    className={`p-2.5 rounded-xl transition-colors ${
                      isSelected
                        ? 'bg-red-600 text-white'
                        : 'bg-stone-800 text-stone-400 group-hover:text-stone-200'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono font-semibold text-stone-400 uppercase tracking-wider">
                    Domain
                  </span>
                </div>

                <h4
                  className={`font-bold text-sm sm:text-base leading-snug transition-colors ${
                    isSelected ? 'text-white' : 'text-stone-300 group-hover:text-white'
                  }`}
                >
                  {cat.name}
                </h4>

                <p className="text-[11px] text-stone-400 mt-1 line-clamp-1">
                  {cat.catalogueSource}
                </p>
              </button>
            );
          })}
        </div>

        {/* Dynamic Branching Content Container */}
        <div className="rounded-2xl bg-stone-950/80 border border-stone-800 p-6 sm:p-8 backdrop-blur-md">
          
          {/* Active Category Header Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-stone-800/80 gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-red-500 uppercase">
                  Selected Domain:
                </span>
                <span className="text-xs text-stone-400">
                  {activeCategory.catalogueSource}
                </span>
              </div>
              <h3 className="text-xl font-bold text-white mt-0.5">
                {activeCategory.name}
              </h3>
              <p className="text-xs text-stone-400 mt-1 max-w-2xl leading-relaxed">
                {activeCategory.description}
              </p>
            </div>

            <button
              onClick={() => navigateToCategory(activeCategory.id)}
              className="px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs flex items-center gap-1.5 self-start md:self-auto shrink-0 transition-colors shadow-xs"
            >
              <span>Explore All {activeCategory.name}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Subcategory Interactive Branch Tabs */}
          <div className="pt-6">
            <h5 className="text-[11px] font-bold text-stone-400 uppercase tracking-wider mb-3">
              Explore Subcategory Branches:
            </h5>
            <div className="flex flex-wrap gap-2 mb-8">
              {activeCategory.subcategories.map((sub) => {
                const isSubActive = sub.id === activeSubcategoryId;
                return (
                  <button
                    key={sub.id}
                    onClick={() => setActiveSubcategoryId(sub.id)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
                      isSubActive
                        ? 'bg-red-600/20 text-red-400 border-red-500/80 shadow-xs'
                        : 'bg-stone-900 text-stone-400 border-stone-800 hover:text-stone-200 hover:border-stone-700'
                    }`}
                  >
                    {sub.name}
                  </button>
                );
              })}
            </div>

            {/* Representative Products Grid for this node */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {activeProducts.map((product) => (
                <div
                  key={product.id}
                  className="rounded-xl bg-stone-900 border border-stone-800 hover:border-red-500/50 p-4 space-y-3 transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-2.5">
                    <div className="relative rounded-lg overflow-hidden h-36 bg-stone-950 border border-stone-800">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90"
                      />
                      <div className="absolute top-2 left-2 font-mono text-[9.5px] font-bold text-white bg-stone-950/80 px-2 py-0.5 rounded border border-stone-700">
                        {product.sku}
                      </div>
                    </div>

                    <div>
                      <span className="text-[11px] font-semibold text-red-400">
                        {product.collection || product.brand}
                      </span>
                      <h4 
                        onClick={() => navigateToProduct(product.id)}
                        className="font-bold text-sm text-white group-hover:text-red-400 transition-colors line-clamp-1 cursor-pointer mt-0.5"
                      >
                        {product.name}
                      </h4>
                      <p className="text-[11px] text-stone-400 line-clamp-2 mt-1 leading-relaxed">
                        {product.description}
                      </p>
                    </div>
                  </div>

                  {/* Product Micro Specifications */}
                  <div className="pt-2 border-t border-stone-800 space-y-2 text-[11px]">
                    <div className="flex justify-between text-stone-400">
                      <span>Format / Sizes:</span>
                      <span className="text-stone-200 font-medium">{product.sizes.join(', ')}</span>
                    </div>
                    {product.gsm && (
                      <div className="flex justify-between text-stone-400">
                        <span>Paper Weight:</span>
                        <span className="text-stone-200 font-mono font-medium">{product.gsm} GSM</span>
                      </div>
                    )}
                    {product.ringType && (
                      <div className="flex justify-between text-stone-400">
                        <span>Mechanism:</span>
                        <span className="text-stone-200 font-medium">{product.ringType}</span>
                      </div>
                    )}

                    <div className="flex gap-2 pt-1">
                      <button
                        onClick={() => navigateToProduct(product.id)}
                        className="flex-1 py-1.5 px-2 bg-stone-800 hover:bg-stone-700 text-stone-200 rounded-lg text-xs font-semibold text-center transition-colors"
                      >
                        Specs Detail
                      </button>
                      <button
                        onClick={() => addToEnquiry(product, 1)}
                        className="p-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors flex items-center justify-center"
                        title="Add to Enquiry"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
