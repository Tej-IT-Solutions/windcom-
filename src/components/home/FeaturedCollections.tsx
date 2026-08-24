import React from 'react';
import { COLLECTIONS } from '../../data/collections';
import { useNavigation } from '../../context/NavigationContext';
import { 
  Sparkles, 
  ArrowRight, 
  Check, 
  Layers, 
  ExternalLink 
} from 'lucide-react';

export const FeaturedCollections: React.FC = () => {
  const { navigateToCollection, setCurrentRoute } = useNavigation();

  // Featured flagship collections
  const featured = COLLECTIONS.filter((c) => 
    c.id === 'fluct' || 
    c.id === 'fluct-royal' || 
    c.id === 'worldone-binders' || 
    c.id === 'cotton-watercolour' || 
    c.id === 'eko' || 
    c.id === 'rangeela-series'
  );

  return (
    <section className="py-16 sm:py-20 bg-white border-b border-stone-200" id="featured-collections">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-red-600 uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>Editorial Showcase</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-stone-900 tracking-tight">
              Featured Signature Collections
            </h2>
          </div>

          <button
            onClick={() => setCurrentRoute('brands')}
            className="text-xs sm:text-sm font-bold text-red-600 hover:text-red-700 inline-flex items-center gap-1.5 self-start md:self-auto group transition-colors"
          >
            <span>View All 24+ Collections</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((col) => (
            <div
              key={col.id}
              className="rounded-2xl border border-stone-200 bg-stone-50/50 hover:bg-white hover:border-red-300 hover:shadow-md transition-all p-6 flex flex-col justify-between group space-y-4"
            >
              <div className="space-y-3">
                
                {/* Media Image */}
                <div className="relative rounded-xl overflow-hidden h-48 bg-stone-100 border border-stone-200/80">
                  <img
                    src={col.image}
                    alt={col.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  {col.badge && (
                    <span className="absolute top-3 left-3 text-[10.5px] font-bold text-white bg-red-600 px-2.5 py-1 rounded-md shadow-xs">
                      {col.badge}
                    </span>
                  )}
                  <span className="absolute bottom-3 right-3 text-[10px] font-semibold text-stone-800 bg-white/95 backdrop-blur-xs px-2 py-0.5 rounded border border-stone-200">
                    {col.catalogue}
                  </span>
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-red-600">
                      {col.brand}
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-stone-900 mt-0.5 group-hover:text-red-600 transition-colors">
                    {col.name}
                  </h4>
                  <p className="text-xs font-medium text-stone-700 mt-0.5">
                    {col.tagline}
                  </p>
                  <p className="text-xs text-stone-500 mt-2 line-clamp-2 leading-relaxed">
                    {col.description}
                  </p>
                </div>

                {/* Highlights List */}
                <div className="space-y-1.5 pt-2 border-t border-stone-200/60">
                  {col.highlights.slice(0, 3).map((h, i) => (
                    <div key={i} className="flex items-center gap-2 text-[11.5px] text-stone-600">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span className="truncate">{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Action */}
              <div className="pt-3 border-t border-stone-200/60 flex items-center justify-between">
                <span className="text-[11px] font-mono text-stone-500 truncate max-w-[170px]">
                  {col.specsSummary || 'Standard Specifications'}
                </span>
                <button
                  onClick={() => navigateToCollection(col.name)}
                  className="px-3.5 py-2 bg-stone-900 hover:bg-red-600 text-white rounded-lg text-xs font-bold transition-colors flex items-center gap-1 shrink-0"
                >
                  <span>Explore Series</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
