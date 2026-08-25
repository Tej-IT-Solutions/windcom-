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
  CheckCircle2,
} from 'lucide-react';

// Local override for Business Stationery image + positioning
import businessStationeryImage from '../../assets/images/organized-office-files.jpg';

export const CorporatePortfolioDomains: React.FC = () => {
  const { navigateToCategory, setCurrentRoute } = useNavigation();

  const getDomainIcon = (iconName: string) => {
    switch (iconName) {
      case 'FolderArchive':
        return FolderArchive;
      case 'BookOpen':
        return BookOpen;
      case 'Palette':
        return Palette;
      case 'Briefcase':
        return Briefcase;
      default:
        return FileText;
    }
  };

  // Soft corporate overrides (keeps data layer clean)
  const getDisplayData = (cat: (typeof CATEGORIES)[0], idx: number) => {
    if (cat.id === 'business-stationery' || idx === 0) {
      return {
        image: businessStationeryImage,
        tagline: 'Precision Document Management, Premium Binders & Executive Filing Systems',
      };
    }
    return {
      image: cat.image,
      tagline: cat.tagline,
    };
  };

  return (
    <section
      className="py-20 bg-white border-b border-stone-200"
      id="portfolio-domains"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-bold text-red-600 uppercase tracking-wider">
              <FolderArchive className="w-4 h-4" />
              <span>Our Portfolio</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
              Four Areas. One Business Partner.
            </h2>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed font-normal">
              A structured product portfolio designed for corporate, institutional
              and professional procurement requirements.
            </p>
          </div>

          <button
            onClick={() => setCurrentRoute('products')}
            className="self-start md:self-auto px-5 py-3 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold transition-colors flex items-center gap-2 border border-stone-300 shrink-0"
          >
            <span>View Complete Portfolio</span>
            <ArrowRight className="w-4 h-4 text-red-600" />
          </button>
        </div>

        {/* Four Portfolio Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {CATEGORIES.map((cat, idx) => {
            const Icon = getDomainIcon(cat.iconName);
            const display = getDisplayData(cat, idx);

            return (
              <div
                key={cat.id}
                className="rounded-3xl bg-stone-50 border border-stone-200 hover:border-stone-400 transition-all overflow-hidden flex flex-col justify-between group shadow-2xs hover:shadow-lg duration-300"
              >
                {/* Image Header */}
                <div className="relative h-64 overflow-hidden bg-stone-900">
                  <img
                    src={display.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/40 to-transparent" />

                  {/* Top: only icon (no Domain 0X, no catalogue name) */}
                  <div className="absolute top-5 left-5">
                    <span className="p-2.5 rounded-xl bg-white/10 backdrop-blur-md text-white border border-white/20 inline-flex">
                      <Icon className="w-5 h-5 text-red-400" />
                    </span>
                  </div>

                  {/* Bottom Title */}
                  <div className="absolute bottom-5 left-5 right-5 text-white space-y-1">
                    <h3 className="text-2xl font-bold tracking-tight">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-stone-300 line-clamp-2">
                      {display.tagline}
                    </p>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 sm:p-8 space-y-6 flex-1 flex flex-col justify-between">
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                    {cat.description}
                  </p>

                  {/* Key lines (kept, but de-emphasised) */}
                  <div className="space-y-2.5 pt-4 border-t border-stone-200/80">
                    <span className="text-[11px] font-bold text-stone-400 uppercase tracking-wider block">
                      Focus Areas
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {cat.subcategories.slice(0, 4).map((sub) => (
                        <div
                          key={sub.id}
                          className="flex items-start gap-2 text-xs text-stone-700 bg-white p-2.5 rounded-xl border border-stone-200/80"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
                          <span className="font-semibold">{sub.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="pt-2">
                    <button
                      onClick={() => navigateToCategory(cat.id)}
                      className="w-full py-3.5 px-4 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-2 group/btn shadow-xs"
                    >
                      <span>Explore {cat.name}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-red-400 group-hover/btn:translate-x-1 transition-transform" />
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