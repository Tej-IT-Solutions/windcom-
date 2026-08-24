import React from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { 
  ShieldCheck, 
  Layers, 
  Boxes, 
  CheckCircle2, 
  Sparkles, 
  Clock, 
  Truck, 
  FileSpreadsheet, 
  ArrowRight,
  Check
} from 'lucide-react';

export const WhyWindcom: React.FC = () => {
  const { setCurrentRoute } = useNavigation();

  const strengths = [
    {
      title: 'Four Consolidated Product Pillars',
      description: 'Single-source procurement across Business Stationery, Luxury Corporate Journals, Hobby Art & Craft, and Commercial Office Records.',
      image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=600&q=80',
      badge: '4 Master Catalogues',
      icon: Boxes
    },
    {
      title: 'Verified Technical Specifications',
      description: 'Every product is strictly documented with genuine paper GSM, ring mechanism capacities, leaf counts, and master carton dimensions.',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80',
      badge: 'Verified GSM & MOQs',
      icon: FileSpreadsheet
    },
    {
      title: 'Bespoke Corporate Branding & Debossing',
      description: 'Support for corporate blind debossing, foil stamping, and customized corporate packaging on executive journal lines.',
      image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
      badge: 'Factory Custom Deboss',
      icon: Sparkles
    },
    {
      title: 'Structured B2B Wholesale Quotation Desk',
      description: 'Dedicated enquiry routing for institutional procurement, retailer orders, government tenders, and export consolidation.',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80',
      badge: 'SLA Guaranteed Desk',
      icon: ShieldCheck
    }
  ];

  return (
    <section className="py-16 sm:py-20 bg-stone-50 border-b border-stone-200" id="why-windcom">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-2 mb-12">
          <div className="flex items-center gap-1.5 text-xs font-bold text-red-600 uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>Corporate Differentiators</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-stone-900 tracking-tight">
            Why Partner with Windcom Distributions
          </h2>
          <p className="text-sm text-stone-600 leading-relaxed font-normal">
            As your dedicated business partner, Windcom provides catalogue transparency, reliable multi-category consolidation, and institutional fulfillment.
          </p>
        </div>

        {/* 4 Strengths Grid with Visual Images */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {strengths.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-white border border-stone-200 shadow-2xs hover:border-red-300 transition-all overflow-hidden flex flex-col justify-between group"
              >
                <div className="relative h-40 overflow-hidden bg-stone-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-stone-950/20 to-transparent" />
                  <div className="absolute top-3 left-3 p-2 rounded-lg bg-white/90 backdrop-blur-xs text-red-600 shadow-xs">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="absolute bottom-2.5 right-3 px-2 py-0.5 bg-stone-900/80 backdrop-blur-xs text-white text-[10px] font-bold rounded">
                    {item.badge}
                  </span>
                </div>

                <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <h3 className="font-bold text-sm sm:text-base text-stone-900 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-stone-500 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-stone-100 flex items-center gap-1.5 text-[11px] font-semibold text-red-600">
                    <Check className="w-3.5 h-3.5" />
                    <span>Verified Quality Standard</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Business Partnership CTA Strip */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-stone-900 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl relative overflow-hidden">
          <div className="absolute -right-8 -bottom-8 w-64 h-64 bg-red-600/10 rounded-full blur-2xl pointer-events-none" />
          <div className="space-y-1 text-center md:text-left relative z-10">
            <span className="text-xs font-bold text-red-400 uppercase tracking-wider">
              Institutional & Wholesale Relationships
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              “YOUR BUSINESS PARTNER...” For Seamless Distribution
            </h3>
            <p className="text-xs text-stone-400 max-w-xl">
              Connect with our procurement and distribution desk to establish regular stock supply, receive sample kits, or submit tender requirements.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0 relative z-10">
            <button
              onClick={() => setCurrentRoute('contact')}
              className="px-5 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold transition-colors shadow-sm"
            >
              Start Partner Dialogue
            </button>
            <button
              onClick={() => setCurrentRoute('solutions')}
              className="px-5 py-3 bg-stone-800 hover:bg-stone-700 text-stone-200 rounded-xl text-xs font-bold transition-colors border border-stone-700"
            >
              Explore Solutions
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

