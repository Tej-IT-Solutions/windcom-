import React, { useState } from 'react';
import { COLLECTIONS } from '../data/collections';
import { useNavigation } from '../context/NavigationContext';
import { 
  Sparkles, 
  ArrowRight, 
  Search, 
  Check, 
  BookOpen, 
  FolderArchive, 
  Palette, 
  Briefcase 
} from 'lucide-react';

export const CollectionsPage: React.FC = () => {
  const { navigateToCollection, setCurrentRoute } = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'journal' | 'filing' | 'art' | 'office'>('all');

  const filteredCollections = COLLECTIONS.filter((c) => {
    // Category match
    if (selectedFilter === 'journal' && !c.catalogue.includes('Journal')) return false;
    if (selectedFilter === 'filing' && !c.catalogue.includes('Worldone')) return false;
    if (selectedFilter === 'art' && !c.catalogue.includes('Art')) return false;
    if (selectedFilter === 'office' && !c.catalogue.includes('Office')) return false;

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        c.name.toLowerCase().includes(q) ||
        c.tagline.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.highlights.some((h) => h.toLowerCase().includes(q))
      );
    }
    return true;
  });

  return (
    <div className="bg-stone-50 min-h-screen pb-20 pt-6" id="collections-directory-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-stone-200 shadow-2xs space-y-3">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-red-100 text-red-700">
              <Sparkles className="w-4 h-4" />
            </span>
            <span className="text-xs font-bold text-red-600 uppercase tracking-wider">
              Signature Product Portfolios
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
                24+ Signature Journal & Product Series
              </h1>
              <p className="text-xs sm:text-sm text-stone-500 mt-1 max-w-2xl">
                Explore distinct designer journal collections (FLUCT, ROYAL, EKO, HUE, SWAY, WFO, POSH) alongside archival filing and fine art product lines.
              </p>
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search collection name..."
                className="w-full text-xs pl-9 pr-3 py-2 bg-stone-50 border border-stone-200 rounded-xl placeholder:text-stone-400 focus:outline-hidden focus:bg-white focus:border-red-600"
              />
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 pt-4 border-t border-stone-100">
            {[
              { id: 'all', label: 'All Collections' },
              { id: 'journal', label: 'Executive Journals (24+ Lines)' },
              { id: 'filing', label: 'Worldone Archival Filing' },
              { id: 'art', label: 'Fine Art Media' },
              { id: 'office', label: 'Commercial Office Series' }
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setSelectedFilter(f.id as any)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
                  selectedFilter === f.id
                    ? 'bg-stone-900 text-white border-stone-900 shadow-xs'
                    : 'bg-stone-50 text-stone-700 border-stone-200 hover:border-stone-300'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCollections.map((col) => (
            <div
              key={col.id}
              className="bg-white rounded-2xl border border-stone-200 hover:border-red-400 shadow-2xs hover:shadow-md transition-all p-5 flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-3">
                <div className="relative rounded-xl overflow-hidden h-48 bg-stone-100 border border-stone-200/80">
                  <img
                    src={col.image}
                    alt={col.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  {col.badge && (
                    <span className="absolute top-2.5 left-2.5 text-[10px] font-bold text-white bg-red-600 px-2 py-0.5 rounded shadow-xs">
                      {col.badge}
                    </span>
                  )}
                  <span className="absolute bottom-2.5 right-2.5 text-[9.5px] font-semibold text-stone-800 bg-white/95 backdrop-blur-xs px-2 py-0.5 rounded border border-stone-200">
                    {col.catalogue}
                  </span>
                </div>

                <div>
                  <span className="text-[11px] font-bold text-red-600">
                    {col.brand}
                  </span>
                  <h3 className="font-bold text-base text-stone-900 group-hover:text-red-600 transition-colors mt-0.5">
                    {col.name}
                  </h3>
                  <p className="text-xs font-semibold text-stone-700 mt-0.5">
                    {col.tagline}
                  </p>
                  <p className="text-xs text-stone-500 mt-2 line-clamp-2 leading-relaxed">
                    {col.description}
                  </p>
                </div>

                <div className="space-y-1 pt-2 border-t border-stone-100">
                  {col.highlights.slice(0, 3).map((h, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 text-[11px] text-stone-600">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span className="truncate">{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                <span className="text-[11px] text-stone-400 font-mono">
                  {col.specsSummary || 'Standard Specifications'}
                </span>
                <button
                  onClick={() => navigateToCollection(col.name)}
                  className="px-3.5 py-1.5 bg-stone-900 hover:bg-red-600 text-white rounded-lg text-xs font-bold transition-colors flex items-center gap-1 shrink-0"
                >
                  <span>Filter Products</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
