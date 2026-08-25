import React from 'react';
import { useNavigation } from '../context/NavigationContext';
import { 
  Building2, 
  Truck, 
  Sparkles, 
  Layers, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  Boxes, 
  Printer, 
  FileSpreadsheet, 
  Send,
  Stamp,
  Check
} from 'lucide-react';

export const SolutionsPage: React.FC = () => {
  const { setCurrentRoute, openCorporateEnquiry } = useNavigation();

  const businessSolutions = [
    {
      id: 'corporate-procurement',
      title: 'Corporate Procurement & Institutional Supply',
      subtitle: 'Centralized procurement for multinational corporations, banks, IT hubs & law firms',
      description: 'Streamline enterprise supplies with unified vendor consolidation. Windcom provides bulk invoicing, master carton dispatch, scheduled periodic deliveries, and dedicated account management.',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
      imageAlt: 'Corporate Boardroom and Executive Meeting Stationery Setup',
      badge: 'Annual Rate Contracts',
      icon: Building2,
      points: [
        'Dedicated corporate rate contracts with pre-negotiated annual price locks',
        'Consolidated delivery of executive diaries, filing records, and office stationeries',
        'Direct GSTIN compliant e-invoicing and corporate credit options',
        'Low-variance SKU accuracy with verified quality tolerance'
      ],
      ctaText: 'Request Institutional Rate Contract'
    },
    {
      id: 'wholesale-distribution',
      title: 'Wholesale & Stockist Network Distribution',
      subtitle: 'Fast-moving carton fulfillment for regional stationery distributors and retail chains',
      description: 'Empower retail networks with top-tier brands (Worldone, 24+ signature journal series, Rangeela, Fine Art). We maintain high inventory buffers for rapid dispatch.',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
      imageAlt: 'Master Warehousing and Carton Logistics Facility',
      badge: 'Master Carton Dispatch',
      icon: Truck,
      points: [
        'Volume-tiered wholesale discounts based on master carton MOQs',
        'Comprehensive marketing support, POS display kits, and physical catalogue binders',
        'Priority logistics routing for regional hubs across India',
        'Protection of regional channel distribution integrity'
      ],
      ctaText: 'Apply for Stockist / Dealership'
    },
    {
      id: 'custom-branding',
      title: 'Corporate Gifting & Custom Debossing / Foiling',
      subtitle: 'Personalized leadership planners, conference portfolios & annual diaries',
      description: 'Elevate corporate events, leadership summits, and client appreciation with custom-branded journals. We offer blind debossing, metallic foil stamping, and bespoke packaging sleeves.',
      image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
      imageAlt: 'Artisan Hot Foil Stamping and Blind Debossing on Luxury Leatherette Journals',
      badge: 'Hot Foil & Blind Deboss',
      icon: Sparkles,
      points: [
        'Precision blind debossing of company logos on vegan thermo-PU covers',
        'Gold, Silver & Rose-Gold metallic foil stamping on cover surfaces',
        'Custom printed insert pages for company milestones, vision statements, and calendars',
        'Executive gift-box packaging with branded ribbons and pen loops'
      ],
      ctaText: 'Inquire About Custom Debossing'
    },
    {
      id: 'multi-category-consolidation',
      title: 'Multi-Category Product Consolidation',
      subtitle: 'Eliminate multi-vendor friction across filing, fine art, and commercial accounts',
      description: 'Why manage multiple separate suppliers when Windcom aggregates four master product domains under one logistics umbrella? Minimize freight overhead and administrative paperwork.',
      image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80',
      imageAlt: 'Multi-Category Stationery Flatlay of Files, Planners, and Art Media',
      badge: 'Single PO Consolidation',
      icon: Layers,
      points: [
        'Single Purchase Order (PO) covering filing, diaries, art pads, and account books',
        'Consolidated pallet packaging reducing cargo damage and transport costs',
        'Unified point of contact for order tracking, replacements, and billing',
        'Access to full 100+ product ecosystem from one portal'
      ],
      ctaText: 'Consolidate Your Procurement'
    }
  ];

  const customizationStyles = [
    {
      name: 'Precision Blind Debossing',
      description: 'Hydraulic heat pressing into thermo-reactive PU leather for a rich, darkened tone-on-tone indented corporate mark.',
      image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
      bestFor: 'Executive Diaries, FLUCT Series, Portfolios'
    },
    {
      name: 'Metallic Gold & Silver Foil Stamping',
      description: 'Reflective metallic foil heat-bonded to cover surfaces for high-contrast prestige and milestone celebration gifting.',
      image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=600&q=80',
      bestFor: 'VIP Gift Editions, Annual Planners, Awards'
    },
    {
      name: 'Bespoke Insert Pages & Milestones',
      description: 'Full-color 100 GSM printed tip-in leaves featuring CEO messages, company values, branches, and custom calendar schedules.',
      image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=600&q=80',
      bestFor: 'Employee Onboarding & Annual AGM Kits'
    },
    {
      name: 'Executive Gift Box Packaging',
      description: 'Rigid magnetic luxury presentation boxes with custom printed belly bands, satin pull ribbons, and premium pen pairings.',
      image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=600&q=80',
      bestFor: 'Client Appreciation & Leadership Summits'
    }
  ];

  return (
    <div className="bg-stone-50 min-h-screen pb-20 pt-8" id="corporate-solutions-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Hero Section */}
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-stone-200 shadow-2xs space-y-6 relative overflow-hidden">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-red-50 text-red-600">
              <ShieldCheck className="w-5 h-5" />
            </span>
            <span className="text-xs font-bold text-red-600 uppercase tracking-wider">
              B2B Enterprise Distribution & Solutions
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-stone-900 tracking-tight leading-tight">
            Corporate Solutions & Distribution Capabilities
          </h1>

          <p className="text-sm sm:text-base text-stone-600 max-w-3xl leading-relaxed font-normal">
            Windcom Distributions Pvt. Ltd. operates as your dedicated corporate distribution bridge, connecting premier manufacturing facilities with enterprise buyers, regional distributors, and educational institutions.
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <button
              onClick={() => openCorporateEnquiry()}
              className="px-6 py-3.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs sm:text-sm font-bold transition-colors shadow-md shadow-red-600/20 flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Contact Distribution Specialist</span>
            </button>
            <button
              onClick={() => setCurrentRoute('products')}
              className="px-5 py-3.5 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-xl text-xs sm:text-sm font-bold transition-colors border border-stone-300"
            >
              Explore Our Portfolio
            </button>
          </div>
        </div>

        {/* 4 Solutions Deep Dive with Images */}
        <div className="space-y-8">
          {businessSolutions.map((sol, idx) => {
            const Icon = sol.icon;

            return (
              <div
                key={sol.id}
                className="bg-white rounded-3xl border border-stone-200 overflow-hidden p-8 sm:p-10 shadow-2xs space-y-6 hover:border-stone-400 transition-all duration-300"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-stone-100">
                  <div className="flex items-start gap-4">
                    <div className="p-3.5 rounded-2xl bg-stone-900 text-white shrink-0">
                      <Icon className="w-6 h-6 text-red-400" />
                    </div>
                    <div>
                      <span className="text-xs font-mono font-bold text-red-600 uppercase tracking-wider">
                        Enterprise Capability 0{idx + 1}
                      </span>
                      <h2 className="text-xl sm:text-2xl font-bold text-stone-900 mt-0.5">
                        {sol.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-stone-500 mt-1">
                        {sol.subtitle}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => openCorporateEnquiry()}
                    className="px-5 py-3 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold transition-colors flex items-center gap-2 self-start lg:self-auto shrink-0"
                  >
                    <span>{sol.ctaText}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-red-400" />
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  
                  {/* Visual Image Preview Card */}
                  <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-stone-200 group h-64 lg:h-72 bg-stone-900">
                    <img
                      src={sol.image}
                      alt={sol.imageAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent" />
                    <span className="absolute bottom-4 left-4 px-3 py-1 bg-red-600 text-white text-[11px] font-bold rounded-lg shadow-sm">
                      {sol.badge}
                    </span>
                  </div>

                  {/* Bullet Points */}
                  <div className="lg:col-span-7 space-y-4">
                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-medium">
                      {sol.description}
                    </p>

                    <div className="space-y-2.5 pt-2">
                      {sol.points.map((pt, pIdx) => (
                        <div key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-700">
                          <CheckCircle2 className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {/* Customization Options Grid */}
        <div className="bg-white rounded-3xl border border-stone-200 p-8 sm:p-12 space-y-8 shadow-2xs">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-red-600 uppercase tracking-wider">
              <Stamp className="w-4 h-4" />
              <span>Factory Direct Customization</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight">
              Corporate Branding, Debossing & Bespoke Packaging
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 max-w-2xl leading-relaxed">
              Equipped with hydraulic blind debossing presses, precision foil stamping units, and custom box manufacturing lines.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {customizationStyles.map((style, i) => (
              <div
                key={i}
                className="rounded-2xl border border-stone-200 bg-stone-50/60 p-5 space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="relative rounded-xl overflow-hidden h-36 border border-stone-200 bg-stone-900">
                    <img
                      src={style.image}
                      alt={style.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover opacity-90"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-stone-900">{style.name}</h3>
                    <p className="text-xs text-stone-600 mt-1 leading-relaxed">{style.description}</p>
                  </div>
                </div>

                <div className="pt-2 border-t border-stone-200/80 text-[11px] text-stone-500">
                  <strong className="text-stone-700">Ideal for:</strong> {style.bestFor}
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 flex justify-center">
            <button
              onClick={() => openCorporateEnquiry()}
              className="px-8 py-3.5 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs sm:text-sm font-bold transition-colors flex items-center gap-2"
            >
              <Send className="w-4 h-4 text-red-400" />
              <span>Request Custom Debossing Quotation</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
