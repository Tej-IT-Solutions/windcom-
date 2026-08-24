import React from 'react';
import { CATALOGUES } from '../../data/catalogues';
import { useNavigation } from '../../context/NavigationContext';
import { 
  FileText, 
  ArrowRight, 
  Download, 
  Eye, 
  BookOpen, 
  Layers 
} from 'lucide-react';

export const CatalogueShowcase: React.FC = () => {
  const { navigateToCatalogueViewer, setCurrentRoute } = useNavigation();

  return (
    <section className="py-16 sm:py-20 bg-white border-b border-stone-200" id="catalogue-showcase">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-red-600 uppercase tracking-wider">
              <BookOpen className="w-4 h-4" />
              <span>Official 2026 Source Documents</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-stone-900 tracking-tight">
              Master Product Catalogues
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 max-w-xl leading-relaxed">
              Explore and download the 4 primary source catalogues. Inspect page-by-page indexes, detailed SKU tables, and technical tolerances.
            </p>
          </div>

          <button
            onClick={() => setCurrentRoute('catalogues')}
            className="text-xs sm:text-sm font-bold text-red-600 hover:text-red-700 inline-flex items-center gap-1.5 self-start md:self-auto group transition-colors"
          >
            <span>Catalogue Hub & Digital Viewer</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* 4 Catalogue Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATALOGUES.map((cat) => (
            <div
              key={cat.id}
              className="rounded-2xl border border-stone-200 bg-stone-50/60 hover:bg-white hover:border-red-400 hover:shadow-lg transition-all p-5 flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-3">
                {/* Cover Preview Container */}
                <div className="relative rounded-xl overflow-hidden h-44 bg-stone-100 border border-stone-200">
                  <img
                    src={cat.coverImage}
                    alt={cat.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-2.5 left-2.5 font-mono text-[10px] font-bold text-white bg-stone-900/90 px-2 py-0.5 rounded backdrop-blur-xs">
                    {cat.code}
                  </div>
                  <div className="absolute bottom-2.5 right-2.5 text-[10px] font-bold text-white bg-red-600 px-2 py-0.5 rounded shadow-xs">
                    {cat.pageCount} Pages
                  </div>
                </div>

                <div>
                  <span className="text-[11px] font-mono text-stone-500 font-semibold uppercase">
                    {cat.year} Edition • {cat.fileSize}
                  </span>
                  <h4 className="font-bold text-sm text-stone-900 mt-1 leading-snug group-hover:text-red-600 transition-colors">
                    {cat.title}
                  </h4>
                  <p className="text-xs text-stone-500 mt-2 line-clamp-3 leading-relaxed">
                    {cat.description}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-stone-200/80 space-y-2">
                <button
                  onClick={() => navigateToCatalogueViewer(cat.id)}
                  className="w-full py-2.5 px-3 bg-stone-900 hover:bg-red-600 text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View Digital Catalogue</span>
                </button>

                <div className="flex items-center justify-between text-[11px] text-stone-500 pt-1">
                  <span className="truncate max-w-[160px]">Source: {cat.sourceFilename}</span>
                  <span className="font-semibold text-stone-700">PDF</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
