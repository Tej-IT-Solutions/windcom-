import React from 'react';
import { CATEGORIES } from '../../data/categories';
import { useNavigation } from '../../context/NavigationContext';
import { 
  ArrowRight, 
  FolderArchive, 
  BookOpen, 
  Palette, 
  Briefcase, 
  CheckCircle2, 
  FileText 
} from 'lucide-react';

export const CategoryEcosystem: React.FC = () => {
  const { navigateToCategory, navigateToSubcategory } = useNavigation();

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'FolderArchive': return FolderArchive;
      case 'BookOpen': return BookOpen;
      case 'Palette': return Palette;
      case 'Briefcase': return Briefcase;
      default: return FileText;
    }
  };

  return (
    <section className="py-16 sm:py-20 bg-stone-50 border-b border-stone-200" id="category-ecosystem">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="max-w-3xl space-y-2 mb-12">
          <div className="flex items-center gap-1.5 text-xs font-bold text-red-600 uppercase tracking-wider">
            <FolderArchive className="w-4 h-4" />
            <span>Structured Product Hierarchy</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-stone-900 tracking-tight">
            Four Core Product Categories
          </h2>
          <p className="text-sm text-stone-600 leading-relaxed font-normal">
            Every product line is systematically organized according to official manufacturer catalogue standards with verified SKUs, material gauges, and carton packaging.
          </p>
        </div>

        {/* 4 Large Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {CATEGORIES.map((cat) => {
            const Icon = getCategoryIcon(cat.iconName);

            return (
              <div
                key={cat.id}
                className="rounded-2xl bg-white border border-stone-200 shadow-sm hover:shadow-md hover:border-red-300 transition-all overflow-hidden flex flex-col justify-between group"
              >
                {/* Top Media Header */}
                <div className="relative h-56 overflow-hidden bg-stone-100">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/30 to-transparent" />
                  
                  {/* Floating Badges */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="p-2 rounded-lg bg-stone-900/90 text-white backdrop-blur-xs shadow-sm">
                      <Icon className="w-5 h-5 text-red-500" />
                    </span>
                    <span className="text-xs font-bold text-white bg-red-600 px-2.5 py-1 rounded-md shadow-xs">
                      {cat.catalogueSource}
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="text-xl font-bold leading-tight">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-stone-300 line-clamp-1 mt-0.5">
                      {cat.tagline}
                    </p>
                  </div>
                </div>

                {/* Subcategories list */}
                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {cat.description}
                  </p>

                  <div className="space-y-2 pt-2 border-t border-stone-100">
                    <span className="text-[11px] font-bold text-stone-400 uppercase tracking-wider">
                      Key Subcategory Ranges:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {cat.subcategories.slice(0, 4).map((sub) => (
                        <button
                          key={sub.id}
                          onClick={() => navigateToSubcategory(cat.id, sub.id)}
                          className="text-left p-2 rounded-lg bg-stone-50 hover:bg-red-50 hover:text-red-700 text-stone-700 text-xs font-semibold transition-colors flex items-center justify-between group/sub"
                        >
                          <span className="truncate">{sub.name}</span>
                          <ArrowRight className="w-3 h-3 text-stone-400 group-hover/sub:text-red-600 shrink-0" />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Card Action */}
                  <div className="pt-4 flex items-center justify-between">
                    <span className="text-xs font-medium text-stone-500">
                      {cat.subcategories.length} Verified Subcategories
                    </span>
                    <button
                      onClick={() => navigateToCategory(cat.id)}
                      className="px-4 py-2 bg-stone-900 hover:bg-red-600 text-white rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5"
                    >
                      <span>Explore Category</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
