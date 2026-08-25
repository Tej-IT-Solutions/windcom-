import React, { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { PRODUCTS } from '../data/products';
import { CATEGORIES } from '../data/categories';
import { ProductCategoryType, Product } from '../types';
import { 
  FolderArchive, 
  BookOpen, 
  Palette, 
  Briefcase, 
  ArrowRight, 
  Send, 
  CheckCircle2, 
  Eye, 
  ShieldCheck, 
  FileText,
  Sparkles,
  Layers
} from 'lucide-react';

export const ProductListingPage: React.FC = () => {
  const { filters, setFilters, navigateToProduct, openCorporateEnquiry, navigateToCatalogueViewer } = useNavigation();

  const [activeDomain, setActiveDomain] = useState<ProductCategoryType | 'all'>(
    (filters.category as ProductCategoryType) || 'all'
  );

  const getDomainIcon = (id: string) => {
    switch (id) {
      case 'business-stationery': return FolderArchive;
      case 'journals': return BookOpen;
      case 'art-craft': return Palette;
      case 'office-products': return Briefcase;
      default: return Layers;
    }
  };

  const domainTabs = [
    { id: 'all', name: 'Complete Portfolio' },
    { id: 'business-stationery', name: 'Business Stationery' },
    { id: 'journals', name: 'Journals & Organizers' },
    { id: 'art-craft', name: 'Hobby, Art & Craft' },
    { id: 'office-products', name: 'Office Products & Records' }
  ];

  // Filter categories to show
  const activeCategories = activeDomain === 'all' 
    ? CATEGORIES 
    : CATEGORIES.filter(c => c.id === activeDomain);

  return (
    <div className="bg-white min-h-screen" id="corporate-portfolio-page">
      
      {/* Editorial Page Hero */}
      <section className="bg-stone-900 text-white border-b border-stone-800 py-16 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-subtle-grid pointer-events-none opacity-30" />
        <div className="absolute -top-24 right-10 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-800 text-stone-300 text-xs font-semibold border border-stone-700">
            <span className="w-2 h-2 rounded-full bg-red-500" />
            <span className="text-red-400 font-bold uppercase">“YOUR BUSINESS PARTNER...”</span>
            <span>• Corporate Product Sourcing</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white max-w-4xl leading-tight">
            Our Corporate Portfolio
          </h1>

          <p className="text-stone-300 text-base sm:text-lg max-w-3xl leading-relaxed font-normal">
            A comprehensive overview of Windcom's four master product domains. Sourced from certified manufacturing lines with verified paper weights, mechanical durability, and corporate customization readiness.
          </p>

          {/* Domain Selector Pills */}
          <div className="pt-6 flex flex-wrap gap-2 sm:gap-3">
            {domainTabs.map((tab) => {
              const isActive = activeDomain === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveDomain(tab.id as any);
                    setFilters(prev => ({ ...prev, category: tab.id }));
                  }}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                    isActive
                      ? 'bg-red-600 text-white shadow-md shadow-red-600/20'
                      : 'bg-stone-800 text-stone-300 hover:bg-stone-700 hover:text-white border border-stone-700'
                  }`}
                >
                  {tab.name}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Domain Editorial Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-24">
        {activeCategories.map((category) => {
          const Icon = getDomainIcon(category.id);
          const domainProducts = PRODUCTS.filter(p => p.category === category.id);

          return (
            <section
              key={category.id}
              className="space-y-12 scroll-mt-24"
              id={`domain-${category.id}`}
            >
              {/* Category Story Header Card */}
              <div className="rounded-3xl bg-stone-50 border border-stone-200 overflow-hidden shadow-2xs">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-10 lg:p-12">
                  
                  {/* Left: Domain Story */}
                  <div className="lg:col-span-7 space-y-5">
                    <div className="flex items-center gap-2">
                      <span className="p-2 rounded-xl bg-stone-900 text-white">
                        <Icon className="w-5 h-5 text-red-400" />
                      </span>
                      <span className="text-xs font-mono font-bold text-red-600 uppercase tracking-wider">
                        Master Domain • {category.catalogueSource}
                      </span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-stone-900 tracking-tight">
                      {category.name}
                    </h2>

                    <p className="text-sm font-semibold text-stone-700">
                      {category.tagline}
                    </p>

                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                      {category.description}
                    </p>

                    {/* Subcategories */}
                    <div className="pt-2">
                      <span className="text-[11px] font-bold text-stone-400 uppercase tracking-wider block mb-2">
                        Product Series & Configurations:
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {category.subcategories.map((sub) => (
                          <div
                            key={sub.id}
                            className="flex items-start gap-2 p-2 rounded-xl bg-white border border-stone-200/80 text-xs text-stone-800"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
                            <div>
                              <div className="font-semibold text-stone-900">{sub.name}</div>
                              <div className="text-[11px] text-stone-500 line-clamp-1">{sub.description}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 flex flex-wrap items-center gap-3">
                      <button
                        onClick={() => openCorporateEnquiry()}
                        className="px-5 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-colors flex items-center gap-2 shadow-xs"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Discuss {category.name} Requirement</span>
                      </button>

                      <button
                        onClick={() => {
                          const catIdMap: Record<string, string> = {
                            'business-stationery': 'worldone',
                            'journals': 'journal-2026',
                            'art-craft': 'art-2026',
                            'office-products': 'office-2026'
                          };
                          navigateToCatalogueViewer(catIdMap[category.id] || 'worldone');
                        }}
                        className="px-4 py-3 rounded-xl bg-white hover:bg-stone-100 text-stone-800 text-xs font-bold transition-colors border border-stone-300 flex items-center gap-2"
                      >
                        <FileText className="w-3.5 h-3.5 text-red-600" />
                        <span>View Source Catalogue</span>
                      </button>
                    </div>
                  </div>

                  {/* Right: Domain Visual Photography */}
                  <div className="lg:col-span-5">
                    <div className="relative rounded-2xl overflow-hidden h-72 lg:h-96 bg-stone-900 border border-stone-200 shadow-md">
                      <img
                        src={category.image}
                        alt={category.name}
                        className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <div className="text-[11px] font-mono text-stone-300 uppercase">
                          Corporate Specification Standard
                        </div>
                        <div className="text-base font-bold">
                          {category.catalogueSource}
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              {/* Selected Product Families Grid */}
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-stone-200 pb-3">
                  <h3 className="text-xl font-bold text-stone-900 flex items-center gap-2">
                    <span>Key Product Lines in {category.name}</span>
                    <span className="text-xs font-mono font-normal text-stone-500 bg-stone-100 px-2 py-0.5 rounded">
                      {domainProducts.length} Profiled Series
                    </span>
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {domainProducts.map((prod) => (
                    <div
                      key={prod.id}
                      className="bg-white rounded-2xl border border-stone-200 hover:border-stone-400 hover:shadow-lg transition-all duration-300 p-5 flex flex-col justify-between space-y-4 group"
                    >
                      <div className="space-y-3">
                        
                        {/* Image Frame */}
                        <div className="relative h-48 rounded-xl bg-stone-50 p-4 flex items-center justify-center border border-stone-100 overflow-hidden">
                          <img
                            src={prod.image}
                            alt={prod.name}
                            className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500"
                            loading="lazy"
                          />
                          <span className="absolute top-2.5 left-2.5 font-mono text-[10px] font-bold text-stone-600 bg-white/90 backdrop-blur-xs px-2 py-0.5 rounded border border-stone-200">
                            {prod.sku}
                          </span>
                          {prod.collection && (
                            <span className="absolute bottom-2.5 right-2.5 text-[10px] font-bold text-red-700 bg-red-50/90 px-2 py-0.5 rounded border border-red-200">
                              {prod.collection}
                            </span>
                          )}
                        </div>

                        <div className="space-y-1">
                          <div className="text-[11px] font-semibold text-red-600">
                            {prod.subcategory}
                          </div>
                          <h4 className="font-bold text-base text-stone-900 group-hover:text-red-600 transition-colors leading-snug">
                            {prod.name}
                          </h4>
                          <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed pt-0.5">
                            {prod.description}
                          </p>
                        </div>

                        {/* Specs Chips */}
                        <div className="flex flex-wrap gap-1.5 pt-2">
                          {prod.gsm && (
                            <span className="text-[10.5px] px-2 py-0.5 bg-stone-100 text-stone-700 font-medium rounded">
                              {prod.gsm} GSM
                            </span>
                          )}
                          {prod.sizes && prod.sizes.length > 0 && (
                            <span className="text-[10.5px] px-2 py-0.5 bg-stone-100 text-stone-700 font-medium rounded">
                              {prod.sizes[0]}
                            </span>
                          )}
                          {prod.ringType && (
                            <span className="text-[10.5px] px-2 py-0.5 bg-stone-100 text-stone-700 font-medium rounded">
                              {prod.ringType}
                            </span>
                          )}
                        </div>

                      </div>

                      {/* Actions */}
                      <div className="pt-3 border-t border-stone-100 flex items-center gap-2">
                        <button
                          onClick={() => navigateToProduct(prod.id)}
                          className="flex-1 py-2.5 px-3 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                        >
                          <Eye className="w-3.5 h-3.5 text-red-400" />
                          <span>View Product Profile</span>
                        </button>

                        <button
                          onClick={() => openCorporateEnquiry(prod)}
                          className="py-2.5 px-3 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 rounded-xl text-xs font-bold transition-colors"
                          title="Enquire about this product"
                        >
                          <Send className="w-3.5 h-3.5" />
                        </button>
                      </div>

                    </div>
                  ))}
                </div>
              </div>

            </section>
          );
        })}
      </div>

    </div>
  );
};
