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
  Briefcase,
  Send
} from 'lucide-react';

export const CollectionsPage: React.FC = () => {
  const { navigateToCollection, openCorporateEnquiry } = useNavigation();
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
    <div className="bg-stone-50 min-h-screen pb-20 pt-8" id="brands-collections-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Editorial Header Banner */}
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-stone-200 shadow-2xs space-y-6">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-red-50 text-red-600">
              <Sparkles className="w-5 h-5" />
            </span>
            <span className="text-xs font-bold text-red-600 uppercase tracking-wider">
              Signature Design Lines & Brand Stories
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-2">
              <h1 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight leading-tight">
                Brands & Signature Collections
              </h1>
              <p className="text-sm sm:text-base text-stone-600 leading-relaxed font-normal">
                Discover distinct executive journal lines (FLUCT, FLUCT ROYAL, EKO, HUE, SWAY, DAILY NOTES) alongside master archival filing and fine art studio collections.
              </p>
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search collection or brand..."
                className="w-full text-xs pl-10 pr-4 py-3 bg-stone-50 border border-stone-300 rounded-xl placeholder:text-stone-400 focus:outline-hidden focus:bg-white focus:border-red-600 transition-colors"
              />
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 pt-4 border-t border-stone-100">
            {[
              { id: 'all', label: 'All Collections' },
              { id: 'journal', label: 'Executive Journals (24+ Lines)' },
              { id: 'filing', label: 'Worldone Archival Filing' },
              { id: 'art', label: 'Fine Art Studio Series' },
              { id: 'office', label: 'Commercial Office Series' }
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setSelectedFilter(f.id as any)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                  selectedFilter === f.id
                    ? 'bg-stone-900 text-white border-stone-900 shadow-xs'
                    : 'bg-stone-50 text-stone-700 border-stone-200 hover:border-stone-400'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCollections.map((col) => (
            <div
              key={col.id}
              className="bg-white rounded-3xl border border-stone-200 hover:border-stone-400 shadow-2xs hover:shadow-xl transition-all duration-300 p-6 sm:p-7 flex flex-col justify-between space-y-5 group"
            >
              <div className="space-y-4">
                <div className="relative rounded-2xl overflow-hidden h-52 bg-stone-900 border border-stone-200">
                  <img
                    src={col.image}
                    alt={col.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-95"
                    loading="lazy"
                  />
                  {col.badge && (
                    <span className="absolute top-3 left-3 text-[10.5px] font-bold text-white bg-red-600 px-3 py-1 rounded-full shadow-sm">
                      {col.badge}
                    </span>
                  )}
                  <span className="absolute bottom-3 right-3 text-[10px] font-mono font-medium text-stone-200 bg-stone-900/80 backdrop-blur-xs px-2.5 py-1 rounded-md border border-stone-700">
                    {col.catalogue}
                  </span>
                </div>

                <div className="space-y-1">
                  <span className="text-[11px] font-bold text-red-600 uppercase tracking-wide">
                    {col.brand}
                  </span>
                  <h3 className="font-bold text-xl text-stone-900 group-hover:text-red-600 transition-colors">
                    {col.name}
                  </h3>
                  <p className="text-xs font-semibold text-stone-700">
                    {col.tagline}
                  </p>
                  <p className="text-xs text-stone-600 mt-2 line-clamp-2 leading-relaxed">
                    {col.description}
                  </p>
                </div>

                <div className="space-y-2 pt-3 border-t border-stone-100">
                  {col.highlights.slice(0, 3).map((h, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-stone-600">
                      <Check className="w-3.5 h-3.5 text-red-600 shrink-0" />
                      <span className="truncate font-medium">{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-stone-100 flex items-center gap-2">
                <button
                  onClick={() => navigateToCollection(col.name)}
                  className="flex-1 py-3 px-4 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-2"
                >
                  <span>Explore {col.name} Series</span>
                  <ArrowRight className="w-3.5 h-3.5 text-red-400" />
                </button>

                <button
                  onClick={() => openCorporateEnquiry()}
                  className="py-3 px-3.5 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 rounded-xl text-xs font-bold transition-colors"
                  title="Enquire about this line"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
