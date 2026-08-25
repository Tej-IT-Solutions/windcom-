import React from 'react';
import { PRODUCTS } from '../../data/products';
import { useNavigation } from '../../context/NavigationContext';
import { ArrowRight, Layers } from 'lucide-react';

export const EditorialProductShowcase: React.FC = () => {
  const { navigateToProduct, setCurrentRoute } = useNavigation();

  // Curate 4 representative products across domains
  const showcaseProducts = PRODUCTS.filter((p) =>
    [
      'jnl-fluct-royal',
      'wo-lev-arch-70',
      'art-wc-300-rough',
      'off-reg-accounts-200',
    ].includes(p.id)
  );

  const displayItems =
    showcaseProducts.length >= 4 ? showcaseProducts : PRODUCTS.slice(0, 4);

  return (
    <section
      className="py-20 bg-stone-50 border-b border-stone-200"
      id="product-showcase"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-bold text-red-600 uppercase tracking-wider">
              <Layers className="w-4 h-4" />
              <span>Product Portfolio</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
              Selected Product Portfolio
            </h2>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed font-normal">
              A considered selection from Windcom’s wider product portfolio,
              representing the breadth, quality and versatility of the categories
              we supply to business and institutional customers.
            </p>
          </div>

          <button
            onClick={() => setCurrentRoute('products')}
            className="self-start md:self-auto px-5 py-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold transition-colors flex items-center gap-2 shrink-0"
          >
            <span>Explore Complete Portfolio</span>
            <ArrowRight className="w-4 h-4 text-red-400" />
          </button>
        </div>

        {/* Editorial Product Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {displayItems.map((prod) => (
            <div
              key={prod.id}
              className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col group"
            >
              {/* Product Image – editorial treatment */}
              <div className="relative h-80 bg-stone-100 overflow-hidden">
                {/* Soft background layer */}
                <div className="absolute inset-0 bg-gradient-to-br from-stone-50 via-stone-100 to-stone-200/80" />

                {/* Product image */}
                <div className="relative h-full w-full flex items-center justify-center p-10">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="max-h-full max-w-full object-contain drop-shadow-xl group-hover:scale-[1.04] transition-transform duration-500 ease-out"
                    loading="lazy"
                    onError={(e) => {
                      // Graceful fallback if image fails
                      const target = e.currentTarget;
                      target.style.display = 'none';
                      const parent = target.parentElement;
                      if (parent) {
                        parent.innerHTML = `
                          <div class="flex flex-col items-center justify-center h-full text-stone-400">
                            <svg class="w-12 h-12 mb-2 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <span class="text-xs font-medium">Image unavailable</span>
                          </div>
                        `;
                      }
                    }}
                  />
                </div>
              </div>

              {/* Editorial Content */}
              <div className="p-6 sm:p-8 space-y-5 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  {/* Category */}
                  <span className="text-[11px] font-bold text-red-600 uppercase tracking-wider">
                    {prod.categoryName}
                  </span>

                  {/* Product name */}
                  <h3 className="text-xl font-extrabold text-stone-900 leading-snug group-hover:text-red-600 transition-colors">
                    {prod.name}
                  </h3>

                  {/* Short corporate description */}
                  <p className="text-sm text-stone-600 leading-relaxed line-clamp-3">
                    {prod.description}
                  </p>
                </div>

                {/* Single clean CTA */}
                <div className="pt-2">
                  <button
                    onClick={() => navigateToProduct(prod.id)}
                    className="inline-flex items-center gap-2 text-sm font-bold text-stone-900 hover:text-red-600 transition-colors group/btn"
                  >
                    <span>Explore Product</span>
                    <ArrowRight className="w-4 h-4 text-red-500 group-hover/btn:translate-x-1 transition-transform" />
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