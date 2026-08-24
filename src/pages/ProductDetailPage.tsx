import React, { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { useEnquiry } from '../context/EnquiryContext';
import { PRODUCTS } from '../data/products';
import { 
  ArrowLeft, 
  Layers, 
  Share2, 
  Printer, 
  ShieldCheck, 
  BookOpen, 
  Boxes, 
  CheckCircle2, 
  FileText, 
  Sparkles,
  ChevronRight,
  Send,
  Building2,
  FileSpreadsheet,
  Download,
  PhoneCall,
  Check,
  PackageCheck,
  Stamp,
  Clock,
  FileCheck
} from 'lucide-react';

export const ProductDetailPage: React.FC = () => {
  const { selectedProductId, setCurrentRoute, navigateToCategory, navigateToProduct, navigateToCatalogueViewer } = useNavigation();
  const { addToEnquiry, toggleCompare, isProductInCompare, setIsEnquiryDrawerOpen } = useEnquiry();

  const product = PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0];

  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || 'Standard');
  const [estimatedVolume, setEstimatedVolume] = useState<string>('50 - 250 Units (Wholesale MOQ)');
  const [customNotes, setCustomNotes] = useState<string>('');
  const [isCopied, setIsCopied] = useState(false);
  const [isDirectQuoteModalOpen, setIsDirectQuoteModalOpen] = useState(false);
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);
  const [quoteForm, setQuoteForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    city: '',
    gst: '',
    requirementType: 'Wholesale Stockist Distribution'
  });

  // Derived related products in same category/collection
  const relatedProducts = PRODUCTS.filter(
    (p) => (p.category === product.category || p.collection === product.collection) && p.id !== product.id
  ).slice(0, 3);

  const inCompare = isProductInCompare(product.id);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleAddToRFQSchedule = () => {
    addToEnquiry(product, 1, selectedSize, undefined, `${estimatedVolume}. ${customNotes}`);
    setIsEnquiryDrawerOpen(true);
  };

  const handlePrintDossier = () => {
    window.print();
  };

  const handleDirectQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quoteForm.name || !quoteForm.company || !quoteForm.email || !quoteForm.phone) return;
    setQuoteSubmitted(true);
  };

  return (
    <div className="bg-stone-50 min-h-screen pb-20 pt-6" id="product-detail-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Breadcrumb Navigation & Corporate Document Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white px-5 py-3.5 rounded-xl border border-stone-200 text-xs text-stone-500 shadow-2xs">
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setCurrentRoute('products')}
              className="hover:text-stone-900 font-medium flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Master Catalogue</span>
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
            <button
              onClick={() => navigateToCategory(product.category)}
              className="hover:text-stone-900 font-medium"
            >
              {product.categoryName}
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
            <span className="font-bold text-stone-900 truncate max-w-xs">{product.name}</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrintDossier}
              className="p-1.5 hover:bg-stone-100 rounded-lg text-stone-600 transition-colors flex items-center gap-1.5 font-semibold text-xs border border-stone-200"
              title="Print Specification Dossier"
            >
              <Printer className="w-3.5 h-3.5 text-stone-700" />
              <span>Print Technical Dossier</span>
            </button>

            <button
              onClick={handleShare}
              className="p-1.5 hover:bg-stone-100 rounded-lg text-stone-600 transition-colors flex items-center gap-1 font-semibold text-xs border border-stone-200"
              title="Copy Link"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{isCopied ? 'Copied' : 'Share'}</span>
            </button>
          </div>
        </div>

        {/* Main Product Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Product Visuals */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative rounded-2xl overflow-hidden bg-white border border-stone-200 shadow-sm p-6 h-[420px] sm:h-[480px] flex items-center justify-center">
              <img
                src={product.image}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="max-h-full max-w-full object-contain rounded-xl"
              />
              <div className="absolute top-4 left-4 font-mono text-xs font-bold text-stone-900 bg-stone-100/95 backdrop-blur-xs px-3 py-1 rounded-md border border-stone-300 shadow-xs">
                SKU: {product.sku}
              </div>
              {product.collection && (
                <div className="absolute top-4 right-4 text-xs font-bold text-white bg-red-600 px-3 py-1 rounded-md shadow-xs">
                  {product.collection}
                </div>
              )}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] text-stone-600 bg-white/90 backdrop-blur-xs px-3.5 py-1.5 rounded-lg border border-stone-200">
                <span className="font-semibold">2026 Master Catalogue Specification</span>
                <span className="text-red-700 font-bold">HSN: 4820 (GST 18%)</span>
              </div>
            </div>

            {/* Quick Specs Callout Strip */}
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="bg-white p-3 rounded-xl border border-stone-200 shadow-2xs">
                <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">Standard Sizes</span>
                <span className="text-xs font-bold text-stone-800">{product.sizes.join(', ')}</span>
              </div>
              <div className="bg-white p-3 rounded-xl border border-stone-200 shadow-2xs">
                <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">Paper Weight</span>
                <span className="text-xs font-bold text-red-600 font-mono">{product.gsm ? `${product.gsm} GSM` : 'Poly/Board'}</span>
              </div>
              <div className="bg-white p-3 rounded-xl border border-stone-200 shadow-2xs">
                <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">Master Packaging</span>
                <span className="text-xs font-bold text-stone-800 truncate block">{product.packaging || 'Standard Carton'}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Specification & B2B Corporate Procurement Actions */}
          <div className="lg:col-span-6 space-y-6">
            
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-stone-200 shadow-sm space-y-5">
              
              {/* Category & Title */}
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-red-600 uppercase tracking-wide">
                    {product.brand} • {product.categoryName}
                  </span>
                  <span className="text-stone-300">|</span>
                  <button
                    onClick={() => navigateToCatalogueViewer(product.catalogue.includes('Worldone') ? 'worldone' : product.catalogue.includes('Journal') ? 'journal-2026' : product.catalogue.includes('Art') ? 'art-2026' : 'office-2026')}
                    className="text-xs font-medium text-stone-500 hover:text-stone-800 underline flex items-center gap-1"
                  >
                    <BookOpen className="w-3 h-3 text-red-500" />
                    {product.catalogue} {product.cataloguePage ? `(Pg ${product.cataloguePage})` : ''}
                  </button>
                </div>

                <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight mt-1.5">
                  {product.name}
                </h1>

                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed mt-2">
                  {product.description}
                </p>
              </div>

              {/* Tag Highlights */}
              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-stone-100">
                {product.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] font-medium bg-stone-100 text-stone-700 px-2.5 py-1 rounded-md border border-stone-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Size Selector */}
              <div className="space-y-2 pt-3 border-t border-stone-100">
                <label className="text-xs font-bold text-stone-700 block">
                  Select Format / Dimensional Specification:
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all border ${
                        selectedSize === sz
                          ? 'bg-stone-900 text-white border-stone-900 shadow-xs ring-1 ring-stone-900'
                          : 'bg-stone-50 text-stone-700 border-stone-200 hover:border-stone-400 hover:bg-white'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              {/* Corporate Procurement Volume Tier */}
              <div className="space-y-2 pt-3 border-t border-stone-100">
                <label className="text-xs font-bold text-stone-700 block">
                  Target Procurement Volume Tier:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {[
                    '50 - 250 Units (Wholesale MOQ)',
                    '250 - 1,000 Units (Bulk Rate)',
                    '1,000+ Units (Enterprise SLA)'
                  ].map((vol) => (
                    <button
                      key={vol}
                      type="button"
                      onClick={() => setEstimatedVolume(vol)}
                      className={`p-2.5 rounded-xl text-left text-xs transition-all border ${
                        estimatedVolume === vol
                          ? 'bg-red-50 border-red-400 text-red-950 font-bold'
                          : 'bg-stone-50 border-stone-200 text-stone-600 hover:border-stone-300'
                      }`}
                    >
                      <div className="text-[11px]">{vol.split(' (')[0]}</div>
                      <div className="text-[10px] text-stone-500 font-medium">({vol.split(' (')[1]}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Corporate Customization Note (Deboss, Foil, Tender Reference) */}
              <div className="space-y-1.5 pt-3 border-t border-stone-100">
                <label className="text-xs font-bold text-stone-700 block flex items-center justify-between">
                  <span>Customization / Tender Reference (Optional):</span>
                  <span className="text-[10px] text-stone-400 font-normal">Debossing, Custom Covers, Tender ID</span>
                </label>
                <input
                  type="text"
                  value={customNotes}
                  onChange={(e) => setCustomNotes(e.target.value)}
                  placeholder="e.g. Blind deboss corporate logo on cover, scheduled delivery to 3 hubs..."
                  className="w-full text-xs px-3 py-2.5 border border-stone-300 rounded-xl bg-stone-50 focus:bg-white focus:outline-hidden focus:border-red-600"
                />
              </div>

              {/* Primary Corporate Action CTAs */}
              <div className="pt-4 space-y-3">
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => setIsDirectQuoteModalOpen(true)}
                    className="flex-1 py-3.5 px-6 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs sm:text-sm font-bold transition-all shadow-md shadow-red-600/20 flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Request Corporate Rate Card & Quotation</span>
                  </button>

                  <button
                    onClick={handleAddToRFQSchedule}
                    className="py-3.5 px-5 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-2 shadow-xs"
                    title="Add to Consolidated RFQ Schedule"
                  >
                    <FileText className="w-4 h-4 text-red-400" />
                    <span>Add to RFQ Schedule</span>
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => toggleCompare(product)}
                    className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition-colors border flex items-center justify-center gap-1.5 ${
                      inCompare
                        ? 'bg-stone-900 text-white border-stone-900'
                        : 'bg-stone-100 hover:bg-stone-200 text-stone-800 border-stone-300'
                    }`}
                  >
                    <Layers className="w-4 h-4" />
                    <span>{inCompare ? 'In Technical Comparison' : 'Compare Specifications'}</span>
                  </button>

                  <button
                    onClick={() => setCurrentRoute('contact')}
                    className="py-2.5 px-4 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl text-xs font-semibold border border-stone-300 flex items-center gap-1.5"
                  >
                    <PhoneCall className="w-3.5 h-3.5 text-stone-600" />
                    <span>Procurement Desk</span>
                  </button>
                </div>
              </div>

              {/* Corporate Compliance Callout */}
              <div className="pt-2 flex items-center justify-between text-[11px] text-stone-500 bg-stone-50 p-3 rounded-xl border border-stone-200">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Authorized Windcom Distributions Master SKU</span>
                </div>
                <span className="font-semibold text-stone-800">Direct Factory Warranty</span>
              </div>

            </div>

          </div>

        </div>

        {/* Detailed Technical Specification Sheet */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-stone-200 shadow-2xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 pb-4">
            <div>
              <h3 className="text-lg font-bold text-stone-900 flex items-center gap-2">
                <FileSpreadsheet className="w-5 h-5 text-red-600" />
                Technical Specification & Manufacturing Compliance Table
              </h3>
              <p className="text-xs text-stone-500">
                Verified manufacturing parameters extracted from official 2026 catalogue documentation
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-stone-700 bg-stone-100 px-3 py-1 rounded-md border border-stone-200">
                REF: {product.sku}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            
            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-2.5">
              <h4 className="font-bold text-stone-900 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                <PackageCheck className="w-3.5 h-3.5 text-red-600" />
                Dimensional & Structural Attributes
              </h4>
              <div className="divide-y divide-stone-200/80 space-y-1.5">
                <div className="flex justify-between pt-1.5">
                  <span className="text-stone-500">Standard Sizes:</span>
                  <span className="font-semibold text-stone-900">{product.sizes.join(', ')}</span>
                </div>
                {product.gsm && (
                  <div className="flex justify-between pt-1.5">
                    <span className="text-stone-500">Paper Weight (GSM):</span>
                    <span className="font-mono font-bold text-stone-900">{product.gsm} GSM</span>
                  </div>
                )}
                {product.ringType && (
                  <div className="flex justify-between pt-1.5">
                    <span className="text-stone-500">Binding / Ring Mechanism:</span>
                    <span className="font-semibold text-stone-900">{product.ringType}</span>
                  </div>
                )}
                {product.pages && (
                  <div className="flex justify-between pt-1.5">
                    <span className="text-stone-500">Page Count:</span>
                    <span className="font-semibold text-stone-900">{product.pages} Pages</span>
                  </div>
                )}
                {product.sheets && (
                  <div className="flex justify-between pt-1.5">
                    <span className="text-stone-500">Sheet Leaves:</span>
                    <span className="font-semibold text-stone-900">{product.sheets} Sheets</span>
                  </div>
                )}
                <div className="flex justify-between pt-1.5">
                  <span className="text-stone-500">Available Colorways:</span>
                  <span className="font-semibold text-stone-900">{product.colours.join(', ')}</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-2.5">
              <h4 className="font-bold text-stone-900 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                <Stamp className="w-3.5 h-3.5 text-red-600" />
                Procurement, Logistics & OEM Customization
              </h4>
              <div className="divide-y divide-stone-200/80 space-y-1.5">
                <div className="flex justify-between pt-1.5">
                  <span className="text-stone-500">Official Master Catalogue:</span>
                  <span className="font-semibold text-stone-900">{product.catalogue}</span>
                </div>
                <div className="flex justify-between pt-1.5">
                  <span className="text-stone-500">Catalogue Page Reference:</span>
                  <span className="font-semibold text-stone-900">{product.cataloguePage || 'Master Index'}</span>
                </div>
                <div className="flex justify-between pt-1.5">
                  <span className="text-stone-500">Outer Master Packaging:</span>
                  <span className="font-semibold text-stone-900">{product.packaging || 'Standard Export Master Carton'}</span>
                </div>
                <div className="flex justify-between pt-1.5">
                  <span className="text-stone-500">Corporate Branding Eligibility:</span>
                  <span className="font-semibold text-emerald-700">Blind Deboss, Gold/Silver Foil Stamping</span>
                </div>
                <div className="flex justify-between pt-1.5">
                  <span className="text-stone-500">Standard Dispatch SLA:</span>
                  <span className="font-semibold text-stone-900">Immediate Ex-Stock / 7-10 Days OEM</span>
                </div>
              </div>
            </div>

          </div>

          {/* Key Features Bullet List */}
          <div className="pt-2">
            <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider mb-3">
              Distinguishing Product Features
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {product.features.map((feat, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-stone-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related Catalogue Products */}
        {relatedProducts.length > 0 && (
          <div className="space-y-4 pt-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-stone-900">
                Related Catalogue Lines in {product.categoryName}
              </h3>
              <button
                onClick={() => navigateToCategory(product.category)}
                className="text-xs font-bold text-red-600 hover:text-red-700"
              >
                View Category Portfolio →
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {relatedProducts.map((rel) => (
                <div
                  key={rel.id}
                  onClick={() => navigateToProduct(rel.id)}
                  className="bg-white p-4 rounded-xl border border-stone-200 hover:border-red-400 cursor-pointer shadow-2xs hover:shadow-md transition-all space-y-2 group"
                >
                  <img
                    src={rel.image}
                    alt={rel.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-36 object-cover rounded-lg bg-stone-100 border border-stone-200 group-hover:scale-102 transition-transform"
                  />
                  <div className="font-mono text-[10px] font-bold text-red-600">
                    {rel.sku}
                  </div>
                  <h4 className="font-bold text-xs text-stone-900 group-hover:text-red-600 line-clamp-1">
                    {rel.name}
                  </h4>
                  <p className="text-[11px] text-stone-500 line-clamp-1">
                    {rel.sizes.join(', ')} {rel.gsm ? `• ${rel.gsm} GSM` : ''}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* DIRECT CORPORATE QUOTATION MODAL */}
      {isDirectQuoteModalOpen && (
        <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-stone-200 relative animate-in zoom-in-95 duration-150 max-h-[90vh] overflow-y-auto">
            
            {quoteSubmitted ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <Check className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-stone-900">Quotation Request Logged</h3>
                  <p className="text-xs text-stone-600">
                    Your formal rate inquiry for <strong className="text-stone-900">{product.name} ({product.sku})</strong> has been dispatched to our institutional desk.
                  </p>
                </div>
                <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 text-xs text-stone-700">
                  Ref ID: <strong className="font-mono text-red-600">WND-RFQ-{Math.floor(100000 + Math.random() * 900000)}</strong>
                </div>
                <button
                  onClick={() => {
                    setIsDirectQuoteModalOpen(false);
                    setQuoteSubmitted(false);
                  }}
                  className="w-full py-3 bg-stone-900 hover:bg-stone-800 text-white font-bold rounded-xl text-xs"
                >
                  Close & Return to Catalogue
                </button>
              </div>
            ) : (
              <form onSubmit={handleDirectQuoteSubmit} className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-stone-200">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-bold text-red-600 uppercase tracking-wider">
                      Official Rate Request
                    </span>
                    <h3 className="text-lg font-bold text-stone-900">
                      Corporate Quotation Inquiry
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsDirectQuoteModalOpen(false)}
                    className="text-stone-400 hover:text-stone-700 text-sm font-bold p-1"
                  >
                    ✕
                  </button>
                </div>

                {/* Product Summary Badge */}
                <div className="flex items-center gap-3 p-3 bg-stone-50 rounded-xl border border-stone-200 text-xs">
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 object-cover rounded-lg border border-stone-200 shrink-0"
                  />
                  <div>
                    <div className="font-mono text-[10px] font-bold text-red-600">{product.sku}</div>
                    <div className="font-bold text-stone-900 line-clamp-1">{product.name}</div>
                    <div className="text-[11px] text-stone-500">Spec: {selectedSize} • {estimatedVolume}</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="space-y-1">
                    <label className="font-bold text-stone-700 block">Contact Person *</label>
                    <input
                      type="text"
                      required
                      value={quoteForm.name}
                      onChange={(e) => setQuoteForm({ ...quoteForm, name: e.target.value })}
                      placeholder="Full Name"
                      className="w-full p-2.5 border border-stone-300 rounded-xl bg-white focus:outline-hidden focus:border-red-600"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-stone-700 block">Company / Enterprise *</label>
                    <input
                      type="text"
                      required
                      value={quoteForm.company}
                      onChange={(e) => setQuoteForm({ ...quoteForm, company: e.target.value })}
                      placeholder="Registered Company Name"
                      className="w-full p-2.5 border border-stone-300 rounded-xl bg-white focus:outline-hidden focus:border-red-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="space-y-1">
                    <label className="font-bold text-stone-700 block">Business Email *</label>
                    <input
                      type="email"
                      required
                      value={quoteForm.email}
                      onChange={(e) => setQuoteForm({ ...quoteForm, email: e.target.value })}
                      placeholder="procurement@company.com"
                      className="w-full p-2.5 border border-stone-300 rounded-xl bg-white focus:outline-hidden focus:border-red-600"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-stone-700 block">Phone / WhatsApp *</label>
                    <input
                      type="tel"
                      required
                      value={quoteForm.phone}
                      onChange={(e) => setQuoteForm({ ...quoteForm, phone: e.target.value })}
                      placeholder="+91 Phone Number"
                      className="w-full p-2.5 border border-stone-300 rounded-xl bg-white focus:outline-hidden focus:border-red-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="space-y-1">
                    <label className="font-bold text-stone-700 block">Delivery City / Hub</label>
                    <input
                      type="text"
                      value={quoteForm.city}
                      onChange={(e) => setQuoteForm({ ...quoteForm, city: e.target.value })}
                      placeholder="e.g. Mumbai, Bengaluru"
                      className="w-full p-2.5 border border-stone-300 rounded-xl bg-white focus:outline-hidden focus:border-red-600"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-stone-700 block">GSTIN (Optional)</label>
                    <input
                      type="text"
                      value={quoteForm.gst}
                      onChange={(e) => setQuoteForm({ ...quoteForm, gst: e.target.value })}
                      placeholder="GST Number"
                      className="w-full p-2.5 border border-stone-300 rounded-xl bg-white focus:outline-hidden focus:border-red-600 uppercase"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl text-xs transition-colors flex items-center justify-center gap-2 shadow-sm"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Formal Rate Request</span>
                  </button>
                  <p className="text-[11px] text-stone-400 text-center mt-2">
                    Official quotation will be transmitted via email within 24 business hours.
                  </p>
                </div>
              </form>
            )}

          </div>
        </div>
      )}
    </div>
  );
};
