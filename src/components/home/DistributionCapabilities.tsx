import React from 'react';
import { useNavigation } from '../../context/NavigationContext';
import {
  Truck,
  Boxes,
  Building2,
  Stamp,
  Layers,
  Handshake,
  ArrowRight,
  ShieldCheck,
  Send,
} from 'lucide-react';

export const DistributionCapabilities: React.FC = () => {
  const { setCurrentRoute, openCorporateEnquiry } = useNavigation();

  const capabilities = [
    {
      icon: Truck,
      title: 'B2B Distribution & Supply',
      description:
        'Reliable product supply for distributors, dealers, retailers, corporate buyers and institutional customers, supported by organized order processing and dispatch coordination.',
      tag: 'B2B Supply',
    },
    {
      icon: Boxes,
      title: 'Wholesale & Channel Supply',
      description:
        'Structured wholesale supply for dealers, stockists and channel partners with product availability, commercial coordination and repeat-order support.',
      tag: 'Wholesale Supply',
    },
    {
      icon: Building2,
      title: 'Institutional & Corporate Supply',
      description:
        'Product supply solutions for offices, educational institutions, organizations and corporate procurement requirements, including bulk and recurring needs.',
      tag: 'Institutional Supply',
    },
    {
      icon: Stamp,
      title: 'Corporate Branding & Customization',
      description:
        'Support for selected corporate requirements such as branded stationery, customized journals, packaging and other approved product personalization options.',
      tag: 'Customization',
    },
    {
      icon: Layers,
      title: 'Multi-Category Sourcing',
      description:
        'Simplify procurement by sourcing stationery, filing products, journals, art materials and office products through a consolidated business relationship.',
      tag: 'Single Source',
    },
    {
      icon: Handshake,
      title: 'Dealer & Distribution Partnerships',
      description:
        'Long-term channel relationships supported through product information, catalogue assistance, commercial coordination and responsive account support.',
      tag: 'Channel Partnership',
    },
  ];

  return (
    <section
      className="py-20 bg-stone-50 text-stone-900 border-b border-stone-200"
      id="distribution-capabilities"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-red-600 uppercase tracking-widest">
            <ShieldCheck className="w-4 h-4" />
            <span>Business Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-stone-900">
            Built for Reliable Business Supply
          </h2>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            From wholesale and channel distribution to institutional and
            corporate requirements, Windcom provides structured sourcing and
            supply support across a diverse product portfolio.
          </p>
        </div>

        {/* Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((cap, i) => {
            const Icon = cap.icon;
            return (
              <div
                key={i}
                className="rounded-2xl bg-white border border-stone-200 hover:border-red-300 p-7 space-y-4 transition-all hover:shadow-lg duration-200 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl bg-stone-50 border border-stone-200 text-red-600 flex items-center justify-center group-hover:scale-105 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-stone-500 bg-stone-100 px-2.5 py-1 rounded-md border border-stone-200">
                      {cap.tag}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-stone-900 group-hover:text-red-600 transition-colors">
                      {cap.title}
                    </h3>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      {cap.description}
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-stone-100">
                  <span className="text-[11px] font-semibold text-stone-500">
                    Windcom Business Capability
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="rounded-3xl bg-white border border-stone-200 p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-xl font-bold text-stone-900">
              Have a Bulk, Corporate or Institutional Requirement?
            </h3>
            <p className="text-xs text-stone-600">
              Share your requirement with our team and we’ll help you identify
              the right products, quantities and supply options.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => openCorporateEnquiry()}
              className="px-6 py-3.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs transition-colors flex items-center gap-2 shadow-md shadow-red-600/20"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Send a Business Enquiry</span>
            </button>
            <button
              onClick={() => setCurrentRoute('solutions')}
              className="px-5 py-3.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 font-semibold text-xs transition-colors border border-stone-300"
            >
              <span>Explore Our Solutions</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};