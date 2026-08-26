import React from 'react';
import { WindcomLogo } from '../common/WindcomLogo';
import { useNavigation } from '../../context/NavigationContext';
import { 
  FileText, 
  ArrowRight, 
  ShieldCheck, 
  Download, 
  Send, 
  Building2, 
  Layers, 
  BookOpen, 
  CheckCircle2, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink,
  Clock
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { setCurrentRoute, navigateToCategory, navigateToCatalogueViewer } = useNavigation();

  return (
    <footer className="bg-stone-950 text-stone-300 pt-16 pb-12 border-t border-stone-800" id="windcom-corporate-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Corporate Branding & Quick CTA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-stone-800/80">
          
          <div className="lg:col-span-6 space-y-4">
            <WindcomLogo size="lg" variant="light" showTagline={true} />
            <p className="text-xs sm:text-sm text-stone-400 max-w-xl leading-relaxed mt-3">
              <strong className="text-stone-200">Windcom Distributions Pvt. Ltd.</strong> is a dedicated corporate product distribution and business supply partner. We aggregate, curate, and deliver comprehensive product portfolios spanning Business Archival Filing, Executive Corporate Journals, Fine Art Media, and Commercial Office Records to enterprises, institutions, wholesalers, and retail networks.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-900 border border-stone-800 text-[11px] font-semibold text-red-400">
                <ShieldCheck className="w-3.5 h-3.5" />
                Verified B2B Distribution Partner
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-900 border border-stone-800 text-[11px] font-semibold text-stone-300">
                <FileText className="w-3.5 h-3.5" />
                Official 2026 Master Catalogues
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between bg-stone-900/60 p-6 rounded-2xl border border-stone-800">
            <div>
              <span className="text-xs font-bold text-red-500 uppercase tracking-wider">
                B2B Procurement & Distribution Enquiries
              </span>
              <h4 className="text-lg font-bold text-white mt-1">
                Partner with Windcom for Reliable Supply & Portfolio Depth
              </h4>
              <p className="text-xs text-stone-400 mt-1 leading-relaxed">
                Connect with our distribution desk for wholesale rate cards, institutional supply contracts, sample review kits, or customized corporate journal debossing.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 mt-4 pt-4 border-t border-stone-800">
              <button
                onClick={() => setCurrentRoute('contact')}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 shadow-xs"
              >
                <Send className="w-3.5 h-3.5" />
                Initiate Business Enquiry
              </button>
              <button
                onClick={() => setCurrentRoute('catalogues')}
                className="px-4 py-2 bg-stone-800 hover:bg-stone-700 text-stone-200 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5 text-stone-400" />
                Download PDF Catalogues
              </button>
            </div>
          </div>

        </div>

        {/* Directory Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 py-12 border-b border-stone-800/80 text-xs">
          
          {/* Column 1: Product Ecosystems */}
          <div className="space-y-3">
            <h5 className="font-bold text-stone-100 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-xs bg-red-600" />
              Product Ecosystem
            </h5>
            <ul className="space-y-2 text-stone-400">
              <li>
                <button
                  onClick={() => navigateToCategory('business-stationery')}
                  className="hover:text-red-400 transition-colors text-left"
                >
                  Business Stationery (Worldone)
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateToCategory('journals')}
                  className="hover:text-red-400 transition-colors text-left"
                >
                  Journals & Executive Planners
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateToCategory('art-craft')}
                  className="hover:text-red-400 transition-colors text-left"
                >
                  Hobby, Fine Art & Craft
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateToCategory('office-products')}
                  className="hover:text-red-400 transition-colors text-left"
                >
                  Office Products & Records
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentRoute('brands')}
                  className="hover:text-red-400 transition-colors text-left font-semibold text-stone-300"
                >
                  View All 24+ Collections →
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Official Catalogues */}
          <div className="space-y-3">
            <h5 className="font-bold text-stone-100 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-xs bg-red-600" />
              2026 Catalogues
            </h5>
            <ul className="space-y-2 text-stone-400">
              <li>
                <button
                  onClick={() => navigateToCatalogueViewer('worldone')}
                  className="hover:text-red-400 transition-colors flex items-center gap-1.5 text-left"
                >
                  <FileText className="w-3 h-3 text-red-500 shrink-0" />
                  <span>Worldone Catalogue</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateToCatalogueViewer('journal-2026')}
                  className="hover:text-red-400 transition-colors flex items-center gap-1.5 text-left"
                >
                  <FileText className="w-3 h-3 text-red-500 shrink-0" />
                  <span>Journal Catalogue 2026</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateToCatalogueViewer('art-2026')}
                  className="hover:text-red-400 transition-colors flex items-center gap-1.5 text-left"
                >
                  <FileText className="w-3 h-3 text-red-500 shrink-0" />
                  <span>Art Catalogue 2026</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateToCatalogueViewer('office-2026')}
                  className="hover:text-red-400 transition-colors flex items-center gap-1.5 text-left"
                >
                  <FileText className="w-3 h-3 text-red-500 shrink-0" />
                  <span>Office Products 2026</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Corporate Solutions */}
          <div className="space-y-3">
            <h5 className="font-bold text-stone-100 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-xs bg-red-600" />
              Business Solutions
            </h5>
            <ul className="space-y-2 text-stone-400">
              <li>
                <button
                  onClick={() => setCurrentRoute('solutions')}
                  className="hover:text-red-400 transition-colors text-left"
                >
                  Corporate Procurement & Supply
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentRoute('solutions')}
                  className="hover:text-red-400 transition-colors text-left"
                >
                  Wholesale & Stockist Distribution
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentRoute('solutions')}
                  className="hover:text-red-400 transition-colors text-left"
                >
                  Custom Debossing & Corporate Gifting
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentRoute('solutions')}
                  className="hover:text-red-400 transition-colors text-left"
                >
                  Educational & Art Institute Contracts
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentRoute('solutions')}
                  className="hover:text-red-400 transition-colors text-left"
                >
                  Multi-Category Consolidation
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Corporate Information */}
          <div className="space-y-3">
            <h5 className="font-bold text-stone-100 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-xs bg-red-600" />
              Organization
            </h5>
            <ul className="space-y-2 text-stone-400">
              <li>
                <button
                  onClick={() => setCurrentRoute('about')}
                  className="hover:text-red-400 transition-colors text-left"
                >
                  About Windcom Distributions
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentRoute('about')}
                  className="hover:text-red-400 transition-colors text-left"
                >
                  Distribution Relationship Model
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentRoute('contact')}
                  className="hover:text-red-400 transition-colors text-left"
                >
                  Corporate Offices & Helpdesk
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentRoute('enquiry')}
                  className="hover:text-red-400 transition-colors text-left"
                >
                  Quotation & Sample Request Desk
                </button>
              </li>
            </ul>
          </div>

          {/* Column 5: Brand & Attribution Note */}
          <div className="space-y-3 bg-stone-900/40 p-4 rounded-xl border border-stone-800/80">
            <h5 className="font-bold text-stone-200 uppercase tracking-wider text-[10.5px]">
              Brand & Attribution Note
            </h5>
            <p className="text-[11px] text-stone-400 leading-relaxed">
              Windcom Distributions Pvt. Ltd. serves as the corporate distributor. Represented brands including Worldone and associated catalogue collections remain the intellectual property and manufacturing domains of their respective trademark holders.
            </p>
          </div>

        </div>

        {/* Contact & Corporate Office */}
        <div className="py-10 border-b border-stone-800/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Address */}
            <div className="lg:col-span-5 space-y-3">
              <h5 className="font-bold text-stone-100 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-red-500" />
                Contact & Corporate Office
              </h5>
              <div className="text-stone-400 text-xs leading-relaxed space-y-1">
                <p className="font-semibold text-stone-200">Windcom Distributions Pvt. Ltd.</p>
                <p>Bunglow No. 7, Champasmruti,</p>
                <p>Shri Shiv Shankar Society,</p>
                <p>Shivashankar Society,</p>
                <p>Shivaprasad Housing Society,</p>
                <p>Dattawadi, Parwati,</p>
                <p>Pune, Maharashtra 411030</p>
              </div>
            </div>

            {/* Emails */}
            <div className="lg:col-span-3 space-y-3">
              <h5 className="font-bold text-stone-100 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-red-500" />
                Official Enquiries & RFQ
              </h5>
              <ul className="space-y-2 text-xs text-stone-400">
                <li>
                  <a 
                    href="mailto:info@windcomgroup.com" 
                    className="hover:text-red-400 transition-colors flex items-center gap-1.5"
                  >
                    info@windcomgroup.com
                  </a>
                </li>
              </ul>
            </div>

            {/* Phones */}
            <div className="lg:col-span-2 space-y-3">
              <h5 className="font-bold text-stone-100 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-red-500" />
                Distribution Desk
              </h5>
              <ul className="space-y-2 text-xs text-stone-400">
                <li>
                  <a 
                    href="tel:+919850902038" 
                    className="hover:text-red-400 transition-colors"
                  >
                    +91 98509 02038
                  </a>
                </li>
              </ul>
            </div>

            {/* Business Hours */}
            <div className="lg:col-span-2 space-y-3">
              <h5 className="font-bold text-stone-100 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-red-500" />
                Business Hours
              </h5>
              <div className="text-xs text-stone-400 space-y-1">
                <p className="text-stone-200 font-medium">Monday – Saturday</p>
                <p>10:00 AM – 7:00 PM IST</p>
              </div>
            </div>

          </div>
        </div>

        {/* Bottom Legal, Attribution & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()}</span>
            <span className="font-bold text-stone-300">WINDCOM DISTRIBUTIONS PVT. LTD.</span>
            <span>All rights reserved.</span>
          </div>

          <div className="flex items-center gap-4 text-[11.5px]">
            <span className="text-red-500 font-semibold italic">“YOUR BUSINESS PARTNER...”</span>
            <span className="text-stone-600">|</span>
            <button onClick={() => setCurrentRoute('about')} className="hover:text-stone-300">Corporate Integrity</button>
            <span className="text-stone-600">|</span>
            <button onClick={() => setCurrentRoute('contact')} className="hover:text-stone-300">Contact Us</button>
          </div>
        </div>

      </div>
    </footer>
  );
};