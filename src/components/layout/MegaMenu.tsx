import React from 'react';
import { CATEGORIES } from '../../data/categories';
import { useNavigation } from '../../context/NavigationContext';
import { 
  FolderArchive, 
  BookOpen, 
  Palette, 
  Briefcase, 
  ArrowRight, 
  FileText, 
  Sparkles,
  ChevronRight
} from 'lucide-react';

interface MegaMenuProps {
  onClose: () => void;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({ onClose }) => {
  const { navigateToCategory, navigateToSubcategory, navigateToCatalogueViewer, setCurrentRoute } = useNavigation();

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'FolderArchive': return <FolderArchive className="w-4 h-4 text-red-600" />;
      case 'BookOpen': return <BookOpen className="w-4 h-4 text-red-600" />;
      case 'Palette': return <Palette className="w-4 h-4 text-red-600" />;
      case 'Briefcase': return <Briefcase className="w-4 h-4 text-red-600" />;
      default: return <FileText className="w-4 h-4 text-red-600" />;
    }
  };

  return (
    <div 
      className="absolute top-full left-0 right-0 bg-white border-b border-stone-200 shadow-2xl py-8 px-6 lg:px-12 z-50 animate-in fade-in slide-in-from-top-2 duration-200"
      id="windcom-mega-menu"
      onMouseLeave={onClose}
    >
      <div className="max-w-7xl mx-auto">
        {/* Top Header Bar */}
        <div className="flex flex-wrap items-center justify-between border-b border-stone-100 pb-4 mb-6">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-red-50 text-red-700 border border-red-200">
              Corporate Catalogues 2026
            </span>
            <span className="text-xs text-stone-500 font-medium">
              Explore 4 official product ecosystems & 100+ verified specifications
            </span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => {
                setCurrentRoute('products');
                onClose();
              }}
              className="text-xs font-bold text-red-600 hover:text-red-700 inline-flex items-center gap-1 group transition-colors"
            >
              Browse Complete Directory
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* 4 Category Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {CATEGORIES.map((cat) => (
            <div key={cat.id} className="flex flex-col space-y-3 group/col">
              {/* Category Header */}
              <div 
                onClick={() => {
                  navigateToCategory(cat.id);
                  onClose();
                }}
                className="cursor-pointer pb-2 border-b border-stone-100 flex items-center justify-between group-hover/col:border-red-300 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-md bg-stone-100 group-hover/col:bg-red-50 transition-colors">
                    {getCategoryIcon(cat.iconName)}
                  </div>
                  <h4 className="font-bold text-stone-900 text-sm group-hover/col:text-red-600 transition-colors">
                    {cat.name}
                  </h4>
                </div>
                <ChevronRight className="w-4 h-4 text-stone-400 group-hover/col:text-red-600 group-hover/col:translate-x-0.5 transition-all" />
              </div>

              <p className="text-[11.5px] text-stone-500 line-clamp-2 leading-relaxed">
                {cat.tagline}
              </p>

              {/* Subcategories list */}
              <ul className="space-y-1.5 pt-1">
                {cat.subcategories.slice(0, 5).map((sub) => (
                  <li key={sub.id}>
                    <button
                      onClick={() => {
                        navigateToSubcategory(cat.id, sub.id);
                        onClose();
                      }}
                      className="text-left w-full text-xs text-stone-600 hover:text-red-600 hover:bg-stone-50 py-1 px-1.5 rounded transition-all flex items-center justify-between group/sub"
                    >
                      <span className="truncate">{sub.name}</span>
                      <ArrowRight className="w-3 h-3 opacity-0 group-hover/sub:opacity-100 group-hover/sub:translate-x-0.5 text-red-600 transition-all shrink-0" />
                    </button>
                  </li>
                ))}
              </ul>

              {/* Catalogue Quick Jump Button */}
              <div className="pt-2 mt-auto">
                <button
                  onClick={() => {
                    const catIdMap: Record<string, string> = {
                      'business-stationery': 'worldone',
                      'journals': 'journal-2026',
                      'art-craft': 'art-2026',
                      'office-products': 'office-2026'
                    };
                    navigateToCatalogueViewer(catIdMap[cat.id] || 'worldone');
                    onClose();
                  }}
                  className="w-full text-left text-[11px] font-semibold text-stone-700 bg-stone-100 hover:bg-red-50 hover:text-red-700 px-2.5 py-1.5 rounded flex items-center justify-between transition-colors border border-stone-200/60"
                >
                  <span className="truncate">View {cat.catalogueSource}</span>
                  <FileText className="w-3 h-3 text-stone-400 shrink-0" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner Feature */}
        <div className="mt-8 pt-5 border-t border-stone-100 flex flex-wrap items-center justify-between bg-stone-50/70 -mx-6 lg:-mx-12 -mb-8 px-6 lg:px-12 py-3.5">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs text-stone-600 font-medium">
              Direct B2B Distribution: Wholesale orders, custom debossing & institutional contracts.
            </span>
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={() => {
                setCurrentRoute('brands');
                onClose();
              }}
              className="text-xs font-semibold text-stone-700 hover:text-red-600 transition-colors flex items-center gap-1"
            >
              <Sparkles className="w-3.5 h-3.5 text-red-600" />
              Explore All 24+ Journal Collections
            </button>
            <button
              onClick={() => {
                setCurrentRoute('solutions');
                onClose();
              }}
              className="text-xs font-bold text-red-600 hover:underline"
            >
              B2B Services & Procurement →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
