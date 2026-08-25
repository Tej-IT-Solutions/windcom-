import React from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { 
  Send, 
  ArrowRight, 
  ShieldCheck, 
  Sparkles,
  PhoneCall,
  FileSpreadsheet
} from 'lucide-react';

export const B2BEnquiryBanner: React.FC = () => {
  const { setCurrentRoute, openCorporateEnquiry } = useNavigation();

  return (
    <section className="py-20 bg-stone-50" id="b2b-enquiry-banner">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-stone-900 via-stone-900 to-stone-950 p-8 sm:p-12 lg:p-16 border border-stone-800 text-white shadow-2xl">
          
          {/* Subtle Glows */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-stone-700/20 rounded-full blur-2xl pointer-events-none" />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-950/80 border border-red-800 text-xs font-bold text-red-400">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Ready for Corporate Procurement</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
                Request an Official B2B Rate Schedule & Corporate Quotation
              </h2>

              <p className="text-sm text-stone-300 max-w-2xl leading-relaxed">
                Whether you require bulk scheduled deliveries of heavy-duty archival lever arch files, 24+ signature corporate journals with customized blind debossing, fine art 100% cotton paper blocks, or commercial accounting registers, Windcom Distributions delivers unified B2B supply with verified specifications.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-4">
                <button
                  onClick={() => openCorporateEnquiry()}
                  className="px-7 py-4 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs sm:text-sm font-bold transition-all shadow-lg shadow-red-600/30 flex items-center gap-2 group"
                  id="footer-corporate-enquiry-btn"
                >
                  <Send className="w-4 h-4" />
                  <span>Request Corporate Rate Card</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => setCurrentRoute('contact')}
                  className="px-6 py-4 bg-stone-800 hover:bg-stone-700 text-stone-200 rounded-xl text-xs sm:text-sm font-bold transition-colors flex items-center gap-2 border border-stone-700"
                >
                  <PhoneCall className="w-4 h-4 text-red-400" />
                  <span>Contact Corporate Desk</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 bg-stone-800/80 p-6 sm:p-7 rounded-3xl border border-stone-700 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-stone-700">
                <h4 className="font-bold text-sm text-white flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-red-500" />
                  Procurement Guarantees
                </h4>
                <span className="text-[10px] font-mono uppercase font-bold text-stone-400">Institutional</span>
              </div>

              <div className="space-y-2.5 text-xs text-stone-300">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  <span>Standardized GST B2B Compliant Invoicing</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  <span>Factory Direct Warranty & Tolerance Compliance</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  <span>Scheduled Consolidated Pallet Dispatches</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  <span>Custom Blind Debossing & Foil Cresting</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => setCurrentRoute('catalogues')}
                  className="w-full py-2.5 px-3 bg-stone-900 hover:bg-stone-700 text-stone-300 rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 border border-stone-700"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5 text-red-400" />
                  <span>View Official 2026 Catalogues</span>
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
