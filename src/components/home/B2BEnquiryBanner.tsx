import React from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { useEnquiry } from '../../context/EnquiryContext';
import { 
  Send, 
  ShoppingBag, 
  Download, 
  ArrowRight, 
  ShieldCheck, 
  Sparkles,
  PhoneCall
} from 'lucide-react';

export const B2BEnquiryBanner: React.FC = () => {
  const { setCurrentRoute } = useNavigation();
  const { setIsEnquiryDrawerOpen, totalItemsCount } = useEnquiry();

  return (
    <section className="py-16 bg-white" id="b2b-enquiry-banner">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-stone-900 via-stone-900 to-stone-950 p-8 sm:p-12 lg:p-16 border border-stone-800 text-white shadow-2xl">
          
          {/* Subtle Glows */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-stone-700/20 rounded-full blur-2xl pointer-events-none" />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/80 border border-red-800 text-xs font-bold text-red-400">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Ready for Corporate Procurement</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
                Request an Official B2B Wholesale Quotation & Rate Card
              </h2>

              <p className="text-xs sm:text-sm text-stone-300 max-w-2xl leading-relaxed">
                Whether you require bulk deliveries of heavy-duty archival lever arch files, 24+ signature corporate journals with customized logo embossing, or fine art watercolour blocks, Windcom Distributions delivers consolidated supply with verified specifications.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-4">
                <button
                  onClick={() => setIsEnquiryDrawerOpen(true)}
                  className="px-6 py-3.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs sm:text-sm font-bold transition-all shadow-lg shadow-red-600/30 flex items-center gap-2 group"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Open Enquiry Basket ({totalItemsCount} items)</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => setCurrentRoute('contact')}
                  className="px-5 py-3.5 bg-stone-800 hover:bg-stone-700 text-stone-200 rounded-xl text-xs sm:text-sm font-bold transition-colors flex items-center gap-2 border border-stone-700"
                >
                  <PhoneCall className="w-4 h-4 text-red-400" />
                  <span>Contact Corporate Desk</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 bg-stone-800/80 p-6 rounded-2xl border border-stone-700 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-sm text-white flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-red-500" />
                  Procurement Guarantees
                </h4>
                <span className="text-[10px] uppercase font-bold text-red-400">Verified B2B</span>
              </div>

              {/* 3 Visual Image Previews */}
              <div className="grid grid-cols-3 gap-2 py-1">
                <div className="relative rounded-xl overflow-hidden h-16 border border-stone-700">
                  <img 
                    src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=300&q=80" 
                    alt="Executive Journals" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover" 
                  />
                  <div className="absolute inset-0 bg-stone-950/40 flex items-end p-1">
                    <span className="text-[9px] font-bold text-white leading-tight">Diaries</span>
                  </div>
                </div>
                <div className="relative rounded-xl overflow-hidden h-16 border border-stone-700">
                  <img 
                    src="https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=300&q=80" 
                    alt="Office Filing" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover" 
                  />
                  <div className="absolute inset-0 bg-stone-950/40 flex items-end p-1">
                    <span className="text-[9px] font-bold text-white leading-tight">Filing</span>
                  </div>
                </div>
                <div className="relative rounded-xl overflow-hidden h-16 border border-stone-700">
                  <img 
                    src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=300&q=80" 
                    alt="Fine Art Pads" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover" 
                  />
                  <div className="absolute inset-0 bg-stone-950/40 flex items-end p-1">
                    <span className="text-[9px] font-bold text-white leading-tight">Fine Art</span>
                  </div>
                </div>
              </div>

              <ul className="space-y-2.5 text-xs text-stone-300 pt-1">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  <span>Transparent Master Carton MOQs</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  <span>GST-compliant invoicing & documentation</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  <span>Consolidated dispatch across 4 categories</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  <span>OEM Debossing & Institutional Branding</span>
                </li>
              </ul>

              <div className="pt-2 border-t border-stone-700/80 text-[11px] text-stone-400">
                Windcom Distributions Pvt. Ltd. Official Portal
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
