import React from 'react';
import { WindcomLogo } from '../components/common/WindcomLogo';
import { useNavigation } from '../context/NavigationContext';
import { 
  ShieldCheck, 
  Building2, 
  Boxes, 
  Layers, 
  CheckCircle2, 
  FileText, 
  Sparkles, 
  ArrowRight,
  Handshake,
  Award,
  Globe2,
  Users,
  Truck,
  Check
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { setCurrentRoute } = useNavigation();

  const infrastructureItems = [
    {
      title: 'Central High-Bay Warehousing Hub',
      description: 'Over 45,000 sq. ft. of climate-monitored high-bay racking ensuring ready inventory of fast-moving Worldone files, 24+ journal collections, and commercial registers.',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
      badge: '45,000+ Sq. Ft. Facility'
    },
    {
      title: 'Precision Debossing & Customization Atelier',
      description: 'Dedicated hydraulic blind debossing and metallic foil stamping presses for institutional branding on vegan thermo-reactive PU journal covers.',
      image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
      badge: 'OEM Foil & Deboss'
    },
    {
      title: 'Master Swatch & Sample Archive',
      description: 'Comprehensive physical library housing complete paper GSM swatches, binding rings, cover leatherette swatches, and physical 2026 catalogue binders.',
      image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80',
      badge: 'Verified GSM Swatches'
    }
  ];

  return (
    <div className="bg-stone-50 min-h-screen pb-20 pt-6" id="corporate-about-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Corporate Profile Card */}
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-stone-200 shadow-2xs space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-stone-100">
            <div className="space-y-2">
              <WindcomLogo size="lg" showTagline={true} />
              <p className="text-xs sm:text-sm text-stone-500 font-medium">
                Corporate Identification: Windcom Distributions Pvt. Ltd. | B2B Distribution Partner
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="px-3.5 py-1.5 rounded-full bg-red-50 text-red-700 border border-red-200 text-xs font-bold">
                “YOUR BUSINESS PARTNER...”
              </span>
            </div>
          </div>

          {/* Hero Visual Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5 text-xs sm:text-sm text-stone-600 leading-relaxed">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
                Empowering Enterprises & Institutions Through Structured Catalogue Distribution
              </h2>
              <p>
                <strong>Windcom Distributions Pvt. Ltd.</strong> is a dedicated corporate supply and distribution organisation. We bridge the gap between world-class product manufacturers and high-demand commercial markets across corporate procurement, regional wholesalers, art institutions, and retail chains.
              </p>
              <p>
                Our curated distribution ecosystem brings together four official 2026 product catalogues: <strong>Worldone</strong> (Business Filing & Archival Systems), <strong>Journal 2026</strong> (24+ Signature Executive Diaries & Planners), <strong>Art 2026</strong> (Fine Art & 100% Cotton Rag Media), and <strong>Office Products 2026</strong> (Commercial NCR Account Books & Registers).
              </p>
              
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  onClick={() => setCurrentRoute('contact')}
                  className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold transition-colors shadow-xs flex items-center gap-2"
                >
                  <span>Connect with Distribution Desk</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setCurrentRoute('catalogues')}
                  className="px-4 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-xl text-xs font-bold transition-colors border border-stone-200"
                >
                  View 4 Master Catalogues
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-stone-200 shadow-sm group">
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80"
                alt="Windcom Corporate Headquarters and Executive Boardroom"
                referrerPolicy="no-referrer"
                className="w-full h-80 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent flex flex-col justify-end p-6 text-white">
                <div className="flex items-center gap-2 mb-1">
                  <Building2 className="w-4 h-4 text-red-400" />
                  <span className="text-xs font-bold uppercase tracking-wider text-red-400">
                    Corporate Center & Executive Distribution
                  </span>
                </div>
                <h4 className="text-base sm:text-lg font-bold">
                  Windcom Distributions Central Corporate Office
                </h4>
                <p className="text-xs text-stone-300 mt-1">
                  Managing nationwide B2B supply, wholesale partnerships, and corporate gifting contracts.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Corporate Distribution Architecture & Pillars */}
        <div className="space-y-4">
          <div className="max-w-3xl space-y-1">
            <span className="text-xs font-bold text-red-600 uppercase tracking-wider">
              Core Strategic Pillars
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-stone-900">
              Three Foundations of Reliable Corporate Supply
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-2xs group flex flex-col justify-between">
              <div className="relative h-48 overflow-hidden bg-stone-100">
                <img
                  src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80"
                  alt="Corporate & Institutional Supply"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 p-2 bg-white/90 backdrop-blur-xs text-red-600 rounded-lg shadow-xs">
                  <Building2 className="w-4 h-4" />
                </div>
              </div>
              <div className="p-6 space-y-2.5 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="font-bold text-base text-stone-900">Corporate & Institutional Supply</h3>
                  <p className="text-xs text-stone-500 leading-relaxed">
                    Supplying multinational companies, banking networks, and IT hubs with annual rate contracts, corporate debossed executive journals, and desk supplies.
                  </p>
                </div>
                <div className="pt-3 border-t border-stone-100 flex items-center gap-1 text-[11px] font-bold text-red-600">
                  <Check className="w-3.5 h-3.5" />
                  <span>Annual Rate Contracts & Credit Terms</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-2xs group flex flex-col justify-between">
              <div className="relative h-48 overflow-hidden bg-stone-100">
                <img
                  src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80"
                  alt="Wholesale Channel Support"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 p-2 bg-white/90 backdrop-blur-xs text-red-600 rounded-lg shadow-xs">
                  <Layers className="w-4 h-4" />
                </div>
              </div>
              <div className="p-6 space-y-2.5 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="font-bold text-base text-stone-900">Wholesale Channel Support</h3>
                  <p className="text-xs text-stone-500 leading-relaxed">
                    Partnering with regional stationery distributors, providing master carton inventory, physical POS display kits, and regional distribution protection.
                  </p>
                </div>
                <div className="pt-3 border-t border-stone-100 flex items-center gap-1 text-[11px] font-bold text-red-600">
                  <Check className="w-3.5 h-3.5" />
                  <span>Master Carton MOQs & Priority Logistics</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-2xs group flex flex-col justify-between">
              <div className="relative h-48 overflow-hidden bg-stone-100">
                <img
                  src="https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=600&q=80"
                  alt="Attribution & Trademark Integrity"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 p-2 bg-white/90 backdrop-blur-xs text-red-600 rounded-lg shadow-xs">
                  <Award className="w-4 h-4" />
                </div>
              </div>
              <div className="p-6 space-y-2.5 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="font-bold text-base text-stone-900">Attribution & Trademark Integrity</h3>
                  <p className="text-xs text-stone-500 leading-relaxed">
                    Windcom distributes genuine, original manufactured products. All catalogue trademarks (Worldone, FLUCT, Rangeela) remain the property of their respective manufacturers.
                  </p>
                </div>
                <div className="pt-3 border-t border-stone-100 flex items-center gap-1 text-[11px] font-bold text-red-600">
                  <Check className="w-3.5 h-3.5" />
                  <span>100% Genuine Manufacturer Sourcing</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Distribution Infrastructure & Logistics Showcase */}
        <div className="bg-white p-8 sm:p-10 rounded-3xl border border-stone-200 shadow-2xs space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs font-bold text-red-600 uppercase tracking-wider">
                Distribution Infrastructure
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-stone-900">
                Scale, Quality Verification & Ready Inventory
              </h3>
            </div>
            <p className="text-xs text-stone-500 max-w-md">
              Our fulfillment network guarantees accurate master carton packing, verified GSM weights, and secure logistics handling.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {infrastructureItems.map((item, idx) => (
              <div
                key={idx}
                className="bg-stone-50 rounded-2xl border border-stone-200 overflow-hidden space-y-4 hover:border-stone-300 transition-all group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 right-3 px-2.5 py-1 bg-stone-900/85 backdrop-blur-xs text-white text-[10px] font-bold rounded-md">
                    {item.badge}
                  </span>
                </div>
                <div className="p-5 pt-0 space-y-2">
                  <h4 className="font-bold text-sm text-stone-900">
                    {item.title}
                  </h4>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Brand Attribution & Compliance Note */}
        <div className="bg-stone-900 text-white p-8 sm:p-10 rounded-3xl space-y-4 shadow-xl relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-red-600/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex items-center gap-2 text-xs font-bold text-red-400 uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>Corporate Compliance & Relationship Disclosure</span>
          </div>

          <h3 className="text-xl font-bold text-white">
            Manufacturer Intellectual Property & Attribution Notice
          </h3>

          <p className="text-xs text-stone-300 leading-relaxed max-w-4xl">
            Windcom Distributions Pvt. Ltd. is an independent B2B corporate distributor. Products featured in this portal are sourced from the official 2026 manufacturer catalogues. Worldone, FLUCT, FLUCT ROYAL, EKO, HUE, SWAY, WFO, POSH, Rangeela, and associated product line names are trademarks of their respective manufacturing entities. Windcom Distributions ensures authorized corporate channel representation, verified quality compliance, and genuine product fulfillment.
          </p>
        </div>

      </div>
    </div>
  );
};

