import React from 'react';
import { PRODUCTS } from '../../data/products';
import { useNavigation } from '../../context/NavigationContext';
import { useEnquiry } from '../../context/EnquiryContext';
import { 
  Plus, 
  Eye, 
  ArrowRight, 
  Layers, 
  CheckCircle2, 
  Sparkles 
} from 'lucide-react';

export const VisualProductWall: React.FC = () => {
  const { navigateToProduct, setCurrentRoute } = useNavigation();
  const { addToEnquiry } = useEnquiry();

  // Pick diverse products representing all 4 catalogues
  const wallProducts = PRODUCTS.slice(0, 6);

  return (
    <section className="py-16 sm:py-20 bg-stone-50 border-b border-stone-200" id="visual-product-wall">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-red-600 uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>Signature Visual Layout</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-stone-900 tracking-tight">
              Catalogue Visual Product Wall
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 max-w-xl leading-relaxed">
              Curated product engineering across business archival binders, executive debossed thermal journals, fine art cotton pads, and commercial legal books.
            </p>
          </div>

          <button
            onClick={() => setCurrentRoute('products')}
            className="px-4 py-2.5 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold transition-colors flex items-center gap-2 self-start md:self-auto"
          >
            <span>View Complete Catalogue</span>
            <ArrowRight className="w-4 h-4 text-red-400" />
          </button>
        </div>

        {/* Asymmetrical Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[240px]">
          
          {/* Item 1: Large Featured Card (2x2 on desktop) */}
          {wallProducts[0] && (
            <div
              onClick={() => navigateToProduct(wallProducts[0].id)}
              className="md:col-span-2 md:row-span-2 relative rounded-2xl overflow-hidden bg-white border border-stone-200 shadow-sm hover:shadow-xl hover:border-red-400 transition-all cursor-pointer group flex flex-col justify-end p-6"
            >
              <img
                src={wallProducts[0].image}
                alt={wallProducts[0].name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/40 to-transparent" />
              
              <div className="relative text-white space-y-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-red-400 bg-stone-950/80 px-2.5 py-0.5 rounded border border-stone-700">
                    {wallProducts[0].sku}
                  </span>
                  <span className="text-xs font-bold text-white bg-red-600 px-2 py-0.5 rounded">
                    Featured Archival
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold leading-tight">
                  {wallProducts[0].name}
                </h3>
                <p className="text-xs text-stone-300 max-w-lg line-clamp-2">
                  {wallProducts[0].description}
                </p>

                <div className="pt-3 flex items-center justify-between">
                  <span className="text-xs text-stone-400">
                    {wallProducts[0].sizes.join(', ')} • {wallProducts[0].ringType || 'Standard'}
                  </span>
                  <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={() => addToEnquiry(wallProducts[0], 1)}
                      className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-bold transition-colors flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add to Enquiry
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Item 2 to 5 */}
          {wallProducts.slice(1, 5).map((product) => (
            <div
              key={product.id}
              onClick={() => navigateToProduct(product.id)}
              className="relative rounded-2xl overflow-hidden bg-white border border-stone-200 shadow-sm hover:shadow-lg hover:border-red-400 transition-all cursor-pointer group flex flex-col justify-end p-4"
            >
              <img
                src={product.image}
                alt={product.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-950/30 to-transparent" />
              
              <div className="relative text-white space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold text-red-400 bg-stone-950/80 px-2 py-0.5 rounded border border-stone-700">
                    {product.sku}
                  </span>
                  {product.gsm && (
                    <span className="text-[10px] font-mono text-stone-300">
                      {product.gsm} GSM
                    </span>
                  )}
                </div>
                <h4 className="font-bold text-xs sm:text-sm text-white line-clamp-1 leading-snug">
                  {product.name}
                </h4>
                <p className="text-[10.5px] text-stone-300 line-clamp-1">
                  {product.categoryName}
                </p>

                <div className="pt-1.5 flex items-center justify-between" onClick={(e) => e.stopPropagation()}>
                  <span className="text-[10px] text-stone-400">
                    {product.sizes[0]}
                  </span>
                  <button
                    onClick={() => addToEnquiry(product, 1)}
                    className="p-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-[10.5px] font-bold transition-colors flex items-center gap-1"
                    title="Add to Enquiry"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};
