import React, { useState } from 'react';
import { PRODUCTS } from '../../data/products';
import { useNavigation } from '../../context/NavigationContext';
import { useEnquiry } from '../../context/EnquiryContext';
import { 
  Compass, 
  ArrowRight, 
  Plus, 
  Sparkles, 
  Building2, 
  Palette, 
  FileText, 
  BookOpen, 
  Scale, 
  Check 
} from 'lucide-react';

export const SmartProductFinder: React.FC = () => {
  const [selectedIndustry, setSelectedIndustry] = useState<string>('corporate');
  const [selectedNeed, setSelectedNeed] = useState<string>('all');

  const { navigateToProduct, setCurrentRoute } = useNavigation();
  const { addToEnquiry } = useEnquiry();

  const industries = [
    { id: 'corporate', label: 'Corporate & Executive', icon: Building2, desc: 'Leadership diaries, executive binders & portfolios' },
    { id: 'art', label: 'Fine Art & Creative', icon: Palette, desc: '100% Cotton watercolour, sketchbooks & primed paper' },
    { id: 'office', label: 'Commercial & Accounting', icon: Scale, desc: 'NCR duplicate cash memos, ledgers & desk planners' },
    { id: 'archival', label: 'Archival Filing & Audit', icon: FileText, desc: 'Heavy-duty lever arch files, 4-D binders & sheet protectors' }
  ];

  const industryFilters: Record<string, { needs: { id: string; label: string }[]; filterFn: (p: any) => boolean }> = {
    corporate: {
      needs: [
        { id: 'all', label: 'All Executive Items' },
        { id: 'gilded', label: 'Luxury & Gilded Edges' },
        { id: 'sustainable', label: 'Eco & Recycled' },
        { id: 'conference', label: 'Zipper Portfolios' },
        { id: 'planner', label: 'Hybrid & Weekly Planners' }
      ],
      filterFn: (p) => {
        if (selectedNeed === 'gilded') return p.collection === 'FLUCT ROYAL' || p.tags.includes('Gilded Edges');
        if (selectedNeed === 'sustainable') return p.collection === 'EKO' || p.tags.includes('Eco Friendly');
        if (selectedNeed === 'conference') return p.subcategory === 'conference-folders';
        if (selectedNeed === 'planner') return p.collection === 'WFO' || p.collection === 'DAILY NOTES';
        return p.category === 'journals' || p.subcategory === 'conference-folders';
      }
    },
    art: {
      needs: [
        { id: 'all', label: 'All Art Media' },
        { id: 'watercolour', label: '300 GSM 100% Cotton' },
        { id: 'hardbound', label: '150 GSM Pro Sketcher' },
        { id: 'spiral', label: 'Wire-O Field Sketchbooks' },
        { id: 'specialty', label: 'Black & Acrylic Primed' }
      ],
      filterFn: (p) => {
        if (selectedNeed === 'watercolour') return p.gsm === 300 || p.subcategory === 'watercolour-paper';
        if (selectedNeed === 'hardbound') return p.subcategory === 'hardbound-sketch';
        if (selectedNeed === 'spiral') return p.subcategory === 'sketchbooks-wireo';
        if (selectedNeed === 'specialty') return p.subcategory === 'acrylic-oil-paper' || p.subcategory === 'toned-specialty-paper';
        return p.category === 'art-craft';
      }
    },
    office: {
      needs: [
        { id: 'all', label: 'All Office Records' },
        { id: 'ncr', label: 'Carbonless NCR (Cash Memo / Challan)' },
        { id: 'ledger', label: 'Hardbound Accounts & Registers' },
        { id: 'notebooks', label: 'Rangeela 5-Subject Books' },
        { id: 'planner', label: 'Desk Tear-Off Planners' }
      ],
      filterFn: (p) => {
        if (selectedNeed === 'ncr') return p.subcategory === 'commercial-books';
        if (selectedNeed === 'ledger') return p.subcategory === 'account-registers';
        if (selectedNeed === 'notebooks') return p.subcategory === 'subject-college-books';
        if (selectedNeed === 'planner') return p.subcategory === 'desk-accessories';
        return p.category === 'office-products';
      }
    },
    archival: {
      needs: [
        { id: 'all', label: 'All Filing Systems' },
        { id: 'lever-arch', label: '70mm Lever Arch (500 Sheets)' },
        { id: '4d-ring', label: '4-D Heavy Binders' },
        { id: 'display', label: 'Ultra-Clear Display Books' },
        { id: 'protectors', label: '11-Hole Sheet Protectors' }
      ],
      filterFn: (p) => {
        if (selectedNeed === 'lever-arch') return p.ringType?.includes('Lever Arch');
        if (selectedNeed === '4d-ring') return p.ringType?.includes('4-D');
        if (selectedNeed === 'display') return p.subcategory === 'display-books';
        if (selectedNeed === 'protectors') return p.subcategory === 'sheet-protectors';
        return p.category === 'business-stationery';
      }
    }
  };

  const currentConfig = industryFilters[selectedIndustry] || industryFilters.corporate;
  const filteredProducts = PRODUCTS.filter(currentConfig.filterFn).slice(0, 4);

  return (
    <section className="py-16 bg-white border-b border-stone-200" id="smart-product-discovery">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-bold text-red-600 uppercase tracking-wider">
              <Compass className="w-4 h-4" />
              <span>Smart Recommendation Engine</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
              Find the Right Product for Your Business Requirement
            </h2>
          </div>
          <p className="text-xs text-stone-500 max-w-md">
            Select your industry application and technical specifications to receive verified catalogue suggestions.
          </p>
        </div>

        {/* Step 1: Industry Category Selector */}
        <div className="mb-6">
          <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-2.5">
            Step 1: Select Industry Application / Purpose
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {industries.map((ind) => {
              const Icon = ind.icon;
              const isSelected = ind.id === selectedIndustry;
              return (
                <button
                  key={ind.id}
                  onClick={() => {
                    setSelectedIndustry(ind.id);
                    setSelectedNeed('all');
                  }}
                  className={`p-4 rounded-xl border text-left transition-all flex items-start gap-3 ${
                    isSelected
                      ? 'bg-red-50/50 border-red-600 shadow-xs ring-1 ring-red-600/30'
                      : 'bg-stone-50/80 border-stone-200 hover:border-stone-300 hover:bg-stone-100/60'
                  }`}
                >
                  <div
                    className={`p-2 rounded-lg shrink-0 ${
                      isSelected ? 'bg-red-600 text-white' : 'bg-white border border-stone-200 text-stone-700'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className={`font-bold text-xs ${isSelected ? 'text-red-950' : 'text-stone-900'}`}>
                      {ind.label}
                    </h4>
                    <p className="text-[11px] text-stone-500 mt-0.5 leading-snug">
                      {ind.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Attribute Sub-filter Pills */}
        <div className="mb-8 p-4 bg-stone-50 rounded-xl border border-stone-200/80">
          <label className="block text-xs font-bold text-stone-600 mb-2">
            Step 2: Filter by Technical Specification / Feature:
          </label>
          <div className="flex flex-wrap gap-2">
            {currentConfig.needs.map((need) => {
              const isNeedActive = need.id === selectedNeed;
              return (
                <button
                  key={need.id}
                  onClick={() => setSelectedNeed(need.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
                    isNeedActive
                      ? 'bg-stone-900 text-white border-stone-900 shadow-xs'
                      : 'bg-white text-stone-700 border-stone-300 hover:border-stone-400 hover:bg-stone-100'
                  }`}
                >
                  {need.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Recommended Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl border border-stone-200 hover:border-red-400 p-4 space-y-3 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between group"
            >
              <div className="space-y-2.5">
                <div className="relative rounded-lg overflow-hidden h-40 bg-stone-100 border border-stone-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  <div className="absolute top-2 left-2 font-mono text-[9.5px] font-bold text-stone-800 bg-white/95 px-2 py-0.5 rounded shadow-xs border border-stone-200">
                    {product.sku}
                  </div>
                </div>

                <div>
                  <span className="text-[11px] font-bold text-red-600">
                    {product.collection || product.brand}
                  </span>
                  <h4 
                    onClick={() => navigateToProduct(product.id)}
                    className="font-bold text-xs sm:text-sm text-stone-900 group-hover:text-red-600 transition-colors line-clamp-1 cursor-pointer mt-0.5"
                  >
                    {product.name}
                  </h4>
                  <p className="text-[11px] text-stone-500 line-clamp-2 mt-1 leading-relaxed">
                    {product.description}
                  </p>
                </div>
              </div>

              {/* Specs & Action */}
              <div className="pt-2 border-t border-stone-100 space-y-2">
                <div className="flex justify-between text-[11px] text-stone-500">
                  <span>Available Sizes:</span>
                  <span className="font-semibold text-stone-800">{product.sizes.join(', ')}</span>
                </div>
                {product.gsm && (
                  <div className="flex justify-between text-[11px] text-stone-500">
                    <span>Paper GSM:</span>
                    <span className="font-mono font-semibold text-stone-900">{product.gsm} GSM</span>
                  </div>
                )}

                <div className="flex gap-2 pt-1">
                  <button
                    onClick={() => navigateToProduct(product.id)}
                    className="flex-1 py-2 px-2 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-lg text-xs font-semibold transition-colors text-center"
                  >
                    View Specs
                  </button>
                  <button
                    onClick={() => addToEnquiry(product, 1)}
                    className="py-2 px-3 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-1 shadow-2xs"
                    title="Add to B2B Enquiry"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Enquire</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-8 pt-4 flex flex-wrap items-center justify-between text-xs text-stone-500">
          <span>Can't find a specific product code or custom specification?</span>
          <button
            onClick={() => setCurrentRoute('products')}
            className="font-bold text-red-600 hover:text-red-700 flex items-center gap-1"
          >
            Search Complete 100+ Product Database <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </section>
  );
};
