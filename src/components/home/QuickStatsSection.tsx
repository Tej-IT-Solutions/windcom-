import React from 'react';
import { 
  BookOpen, 
  Layers, 
  FileCheck2, 
  Boxes, 
  Sparkles,
  ShieldCheck 
} from 'lucide-react';

export const QuickStatsSection: React.FC = () => {
  const verifiedStats = [
    {
      value: '4',
      label: 'Official Master Catalogues',
      sublabel: 'Worldone, Journal 2026, Art 2026 & Office Products',
      icon: BookOpen
    },
    {
      value: '24+',
      label: 'Signature Journal Collections',
      sublabel: 'FLUCT, EKO, ROYAL, HUE, SWAY, WFO, POSH & more',
      icon: Sparkles
    },
    {
      value: '4',
      label: 'Core Product Ecosystems',
      sublabel: 'Business Filing, Journals, Fine Art & Office Records',
      icon: Boxes
    },
    {
      value: '100+',
      label: 'Structured Specifications',
      sublabel: 'GSM 56 to 400, 2-D/4-D mechanisms, NCR formats',
      icon: FileCheck2
    }
  ];

  return (
    <section className="py-12 bg-stone-50 border-b border-stone-200" id="quick-stats-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-red-600 uppercase tracking-wider mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span>Verified Catalogue Scope</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-stone-900 tracking-tight">
              Distribution Breadth & Portfolio Depth
            </h2>
          </div>
          <p className="text-xs text-stone-500 max-w-md">
            Directly compiled from official 2026 product specifications and verified manufacturer source documents.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {verifiedStats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white border border-stone-200 shadow-2xs hover:border-red-300 transition-all space-y-2 group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight group-hover:text-red-600 transition-colors font-mono">
                    {stat.value}
                  </span>
                  <div className="p-2.5 rounded-xl bg-stone-50 group-hover:bg-red-50 text-stone-600 group-hover:text-red-600 transition-colors border border-stone-100">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-xs sm:text-sm text-stone-900">
                    {stat.label}
                  </h4>
                  <p className="text-[11.5px] text-stone-500 mt-0.5 leading-relaxed">
                    {stat.sublabel}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
