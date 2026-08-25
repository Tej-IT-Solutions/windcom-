import React from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { 
  ShieldCheck, 
  Boxes, 
  Sparkles, 
  Truck, 
  FileSpreadsheet, 
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

export const WhyWindcom: React.FC = () => {
  const { setCurrentRoute } = useNavigation();

  const strengths = [
    {
      title: 'Four Unified Master Domains',
      description: 'Single-source procurement across Business Filing, Executive Journals, Fine Art Media, and Commercial Office Records.',
      image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=600&q=80',
      badge: '4 Master Domains',
      icon: Boxes
    },
    {
      title: 'Verified Technical Specifications',
      description: 'Strictly documented paper GSM, ring mechanism gauge, leaf counts, and master carton packaging parameters.',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80',
      badge: 'Certified Material Specs',
      icon: FileSpreadsheet
    },
    {
      title: 'Enterprise Debossing & Custom OEM',
      description: 'Precision blind debossing, metallic foil stamping, custom tipped-in inserts, and bespoke executive gift boxed sets.',
      image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
      badge: 'Factory OEM Customization',
      icon: Sparkles
    },
    {
      title: 'Dedicated Institutional Supply Desk',
      description: 'Structured procurement handling for wholesale distributors, corporate enterprises, universities, and government tenders.',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80',
      badge: 'SLA Guaranteed Supply',
      icon: ShieldCheck
    }
  ];

  return (
    <section className="py-20 bg-white border-b border-stone-200" id="why-windcom">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-red-600 uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>Corporate Strengths & Advantages</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
            Why Leading Enterprises Choose Windcom
          </h2>
          <p className="text-sm sm:text-base text-stone-600 leading-relaxed font-normal">
            As your strategic corporate partner, Windcom provides multi-category sourcing efficiency, transparent manufacturing compliance, and dedicated institutional logistics.
          </p>
        </div>

        {/* 4 Strengths Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {strengths.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="rounded-3xl bg-stone-50 border border-stone-200 hover:border-stone-400 hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between group"
              >
                <div className="relative h-44 overflow-hidden bg-stone-900">
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent" />
                  
                  <div className="absolute top-3.5 left-3.5 p-2 rounded-xl bg-white/90 backdrop-blur-xs text-red-600 shadow-sm">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="absolute bottom-3 right-3 px-2.5 py-1 bg-stone-900/90 backdrop-blur-xs text-white text-[10px] font-mono font-bold rounded-lg border border-stone-700">
                    {item.badge}
                  </span>
                </div>

                <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <h3 className="font-bold text-base text-stone-900 leading-snug group-hover:text-red-600 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-stone-200/80 flex items-center gap-1 text-[11px] font-semibold text-stone-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-red-600" />
                    <span>Standardized B2B Terms</span>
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
