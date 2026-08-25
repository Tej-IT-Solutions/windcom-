import React from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { 
  Building2, 
  Target, 
  Layers, 
  Truck, 
  ShieldCheck, 
  ArrowRight,
  Sparkles,
  Users
} from 'lucide-react';

export const CorporateIntro: React.FC = () => {
  const { setCurrentRoute } = useNavigation();

  return (
    <section className="py-20 bg-stone-50 border-b border-stone-200" id="corporate-intro">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Corporate Story */}
          <div className="lg:col-span-6 space-y-6">
            
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-red-600 uppercase tracking-wider">
                <Building2 className="w-4 h-4" />
                <span>About Windcom Distributions</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight leading-tight">
                Your Strategic Business Partner for Institutional & B2B Distribution.
              </h2>
            </div>

            <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
              Windcom Distributions Pvt. Ltd. operates as a specialized master distributor and corporate solutions provider. We bridge world-class manufacturing excellence with the demanding procurement requirements of corporate enterprises, educational institutions, government organizations, and extensive regional wholesale networks.
            </p>

            <p className="text-stone-600 text-sm leading-relaxed">
              By consolidating four authoritative master product domains under a single institutional umbrella, Windcom streamlines procurement cycles, eliminates fragmented multi-vendor logistics, and provides consistent material quality with verified specifications.
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <button
                onClick={() => setCurrentRoute('about')}
                className="px-5 py-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold transition-colors flex items-center gap-2"
              >
                <span>Read Full Company Profile</span>
                <ArrowRight className="w-3.5 h-3.5 text-red-400" />
              </button>
              
              <button
                onClick={() => setCurrentRoute('solutions')}
                className="px-5 py-3 rounded-xl bg-white hover:bg-stone-100 text-stone-800 text-xs font-bold transition-colors border border-stone-300"
              >
                <span>Explore B2B Solutions</span>
              </button>
            </div>

          </div>

          {/* Right Column: 4 Strategic Corporate Pillars */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            <div className="p-6 rounded-2xl bg-white border border-stone-200 shadow-2xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center font-bold">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-stone-900">
                Single-Source Efficiency
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Procure business filing, executive journals, fine art media, and commercial registers through one verified master distributor.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-stone-200 shadow-2xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-stone-900 text-white flex items-center justify-center font-bold">
                <ShieldCheck className="w-5 h-5 text-red-400" />
              </div>
              <h3 className="font-bold text-sm text-stone-900">
                Manufacturing Integrity
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Direct factory-backed warranties, accurate GSM paper weights, and rigorous dimensional tolerance compliance.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-stone-200 shadow-2xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-stone-900 text-white flex items-center justify-center font-bold">
                <Truck className="w-5 h-5 text-red-400" />
              </div>
              <h3 className="font-bold text-sm text-stone-900">
                Scheduled Logistics SLAs
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Reliable palletized and master-carton dispatches to regional warehouses, corporate hubs, and campus depots.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-stone-200 shadow-2xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center font-bold">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-stone-900">
                Enterprise Customization
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Precision blind debossing, gold/silver foil stamping, custom tipped-in sheets, and tailored corporate presentation kits.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
