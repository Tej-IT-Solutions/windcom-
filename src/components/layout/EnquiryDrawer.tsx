import React, { useState } from 'react';
import { useEnquiry } from '../../context/EnquiryContext';
import { useNavigation } from '../../context/NavigationContext';
import { 
  X, 
  Trash2, 
  Send, 
  FileText, 
  Printer, 
  CheckCircle2, 
  ArrowRight,
  Building2,
  Phone,
  Mail,
  MapPin,
  Clock,
  Sparkles,
  FileSpreadsheet,
  PackageCheck,
  ShieldCheck,
  Briefcase
} from 'lucide-react';

export const EnquiryDrawer: React.FC = () => {
  const { 
    enquiryItems, 
    isEnquiryDrawerOpen, 
    setIsEnquiryDrawerOpen, 
    updateQuantity, 
    updateItemNotes, 
    removeFromEnquiry, 
    clearEnquiry, 
    totalItemsCount,
    submitEnquiry 
  } = useEnquiry();

  const { setCurrentRoute } = useNavigation();

  const [isSubmittingMode, setIsSubmittingMode] = useState(false);
  const [isSubmittedSuccess, setIsSubmittedSuccess] = useState(false);
  const [lastSubmissionId, setLastSubmissionId] = useState<string>('');

  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    businessType: 'Wholesaler / Stockist' as any,
    gstNumber: '',
    email: '',
    phone: '',
    city: '',
    state: '',
    deliveryTimeline: 'Immediate / Within 15 Days',
    message: ''
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isEnquiryDrawerOpen) return null;

  const handlePrintSummary = () => {
    window.print();
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.fullName.trim()) errors.fullName = 'Contact Name is required';
    if (!formData.companyName.trim()) errors.companyName = 'Company Name is required';
    if (!formData.email.trim() || !formData.email.includes('@')) errors.email = 'Valid Business Email is required';
    if (!formData.phone.trim() || formData.phone.length < 8) errors.phone = 'Valid Phone / WhatsApp number is required';
    if (!formData.city.trim()) errors.city = 'City / Location is required';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsProcessing(true);
    try {
      const res = await submitEnquiry(formData);
      setLastSubmissionId(res.id);
      setIsSubmittedSuccess(true);
      setIsSubmittingMode(false);
    } catch (err) {
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden bg-stone-950/60 backdrop-blur-xs flex justify-end animate-in fade-in duration-150"
      id="windcom-enquiry-drawer"
      onClick={() => setIsEnquiryDrawerOpen(false)}
    >
      <div
        className="relative w-full max-w-xl bg-white h-full shadow-2xl flex flex-col justify-between border-l border-stone-200 animate-in slide-in-from-right duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between bg-stone-50/90">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-stone-900 text-red-500">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-stone-900 flex items-center gap-2">
                Corporate RFQ & Rate Schedule
                {enquiryItems.length > 0 && (
                  <span className="text-xs px-2 py-0.5 rounded-full bg-red-100 text-red-800 font-bold">
                    {enquiryItems.length} SKUs Selected
                  </span>
                )}
              </h3>
              <p className="text-xs text-stone-500">
                Consolidated enterprise quote & institutional rate inquiry
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsEnquiryDrawerOpen(false)}
            className="p-2 text-stone-400 hover:text-stone-700 hover:bg-stone-200 rounded-lg transition-colors"
            aria-label="Close drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* STATE 1: Submitted Confirmation */}
          {isSubmittedSuccess ? (
            <div className="text-center py-10 px-4 space-y-4 animate-in zoom-in-95 duration-200">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="text-xl font-bold text-stone-900">
                Corporate RFQ Dispatched!
              </h4>
              <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 text-left space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-stone-500 font-medium">RFQ Reference:</span>
                  <span className="font-mono font-bold text-red-600">{lastSubmissionId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500 font-medium">Company:</span>
                  <span className="font-semibold text-stone-800">{formData.companyName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500 font-medium">Contact Desk:</span>
                  <span className="font-semibold text-stone-800">{formData.fullName} ({formData.phone})</span>
                </div>
              </div>
              <p className="text-xs text-stone-600 leading-relaxed max-w-md mx-auto">
                Thank you for submitting your procurement requirement. Our corporate distribution desk at Windcom Distributions Pvt. Ltd. will review your catalogue specifications and provide the official B2B wholesale rate card, carton packing list, and delivery timelines.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row gap-2 justify-center">
                <button
                  onClick={() => {
                    setIsSubmittedSuccess(false);
                    setIsEnquiryDrawerOpen(false);
                    setCurrentRoute('products');
                  }}
                  className="px-4 py-2.5 bg-stone-900 text-white rounded-lg text-xs font-bold hover:bg-stone-800 transition-colors"
                >
                  Return to Master Catalogue
                </button>
                <button
                  onClick={handlePrintSummary}
                  className="px-4 py-2.5 bg-stone-100 text-stone-800 rounded-lg text-xs font-bold hover:bg-stone-200 transition-colors flex items-center justify-center gap-1.5 border border-stone-300"
                >
                  <Printer className="w-4 h-4" />
                  Print RFQ Summary
                </button>
              </div>
            </div>
          ) : isSubmittingMode ? (
            /* STATE 2: Business Quotation Details Form */
            <form onSubmit={handleFormSubmit} className="space-y-4 animate-in fade-in duration-150">
              <div className="flex items-center justify-between pb-2 border-b border-stone-200">
                <div>
                  <h4 className="font-bold text-sm text-stone-900">
                    Step 2: Corporate & Procurement Credentials
                  </h4>
                  <p className="text-xs text-stone-500">
                    Provide organization details for formal rate card and invoice generation
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsSubmittingMode(false)}
                  className="text-xs text-stone-500 hover:text-stone-900 font-semibold underline"
                >
                  ← Edit SKUs
                </button>
              </div>

              {/* Form Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Contact Person Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. Rajesh Sharma"
                    className="w-full text-xs px-3 py-2 border border-stone-300 rounded-lg focus:outline-hidden focus:border-red-600 focus:ring-1 focus:ring-red-600"
                  />
                  {formErrors.fullName && <p className="text-[10px] text-red-600 mt-0.5">{formErrors.fullName}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Enterprise / Company Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    placeholder="e.g. Apex Corporate Supplies"
                    className="w-full text-xs px-3 py-2 border border-stone-300 rounded-lg focus:outline-hidden focus:border-red-600 focus:ring-1 focus:ring-red-600"
                  />
                  {formErrors.companyName && <p className="text-[10px] text-red-600 mt-0.5">{formErrors.companyName}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Business Model / Channel *
                  </label>
                  <select
                    value={formData.businessType}
                    onChange={(e) => setFormData({ ...formData, businessType: e.target.value as any })}
                    className="w-full text-xs px-3 py-2 border border-stone-300 rounded-lg bg-white focus:outline-hidden focus:border-red-600"
                  >
                    <option value="Wholesaler / Stockist">Wholesaler / Stockist</option>
                    <option value="Corporate / Institutional Procurement">Corporate / Institutional Procurement</option>
                    <option value="Retail Stationer / Chain">Retail Stationer / Chain</option>
                    <option value="Government / PSU Tender">Government / PSU Tender</option>
                    <option value="OEM / Custom Debossing Client">OEM / Custom Debossing Client</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    GSTIN / Tax ID (Optional)
                  </label>
                  <input
                    type="text"
                    value={formData.gstNumber}
                    onChange={(e) => setFormData({ ...formData, gstNumber: e.target.value })}
                    placeholder="27AAAAA0000A1Z5"
                    className="w-full text-xs px-3 py-2 border border-stone-300 rounded-lg uppercase focus:outline-hidden focus:border-red-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Official Business Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="purchase@company.com"
                    className="w-full text-xs px-3 py-2 border border-stone-300 rounded-lg focus:outline-hidden focus:border-red-600"
                  />
                  {formErrors.email && <p className="text-[10px] text-red-600 mt-0.5">{formErrors.email}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98200 XXXXX"
                    className="w-full text-xs px-3 py-2 border border-stone-300 rounded-lg focus:outline-hidden focus:border-red-600"
                  />
                  {formErrors.phone && <p className="text-[10px] text-red-600 mt-0.5">{formErrors.phone}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Destination City / Logistics Hub *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="e.g. Mumbai / Pune / Delhi"
                    className="w-full text-xs px-3 py-2 border border-stone-300 rounded-lg focus:outline-hidden focus:border-red-600"
                  />
                  {formErrors.city && <p className="text-[10px] text-red-600 mt-0.5">{formErrors.city}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Required Supply Timeline
                  </label>
                  <select
                    value={formData.deliveryTimeline}
                    onChange={(e) => setFormData({ ...formData, deliveryTimeline: e.target.value })}
                    className="w-full text-xs px-3 py-2 border border-stone-300 rounded-lg bg-white focus:outline-hidden focus:border-red-600"
                  >
                    <option value="Immediate / Within 15 Days">Immediate / Within 15 Days</option>
                    <option value="Monthly Contractual Consignment">Monthly Contractual Consignment</option>
                    <option value="Quarterly Institutional Schedule">Quarterly Institutional Schedule</option>
                    <option value="Annual Rate Contract (ARC)">Annual Rate Contract (ARC)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  Additional Notes (Tender Ref, Factory Debossing, Custom Inserts)
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Mention custom blind debossing requirements, special packing requests, or tender reference numbers..."
                  className="w-full text-xs px-3 py-2 border border-stone-300 rounded-lg focus:outline-hidden focus:border-red-600"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full py-3.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-red-600/20 flex items-center justify-center gap-2"
                >
                  {isProcessing ? (
                    <span>Processing RFQ Transmission...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Formal Corporate RFQ</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          ) : enquiryItems.length === 0 ? (
            /* STATE 3: Empty State */
            <div className="text-center py-16 px-4 space-y-4">
              <div className="w-16 h-16 rounded-full bg-stone-100 text-stone-400 flex items-center justify-center mx-auto">
                <FileSpreadsheet className="w-8 h-8 text-stone-400" />
              </div>
              <h4 className="font-bold text-base text-stone-800">
                Corporate RFQ Schedule is Currently Empty
              </h4>
              <p className="text-xs text-stone-500 max-w-sm mx-auto leading-relaxed">
                Add SKUs from our Master Catalogues (Worldone Filing, Journal 2026, Fine Art & Office Products) to compile a consolidated wholesale quotation or rate contract inquiry.
              </p>
              <div className="flex flex-col sm:flex-row gap-2 justify-center pt-2">
                <button
                  onClick={() => {
                    setIsEnquiryDrawerOpen(false);
                    setCurrentRoute('products');
                  }}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-stone-900 text-white rounded-lg text-xs font-bold hover:bg-stone-800 transition-colors"
                >
                  Browse Master Catalogue
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    setIsEnquiryDrawerOpen(false);
                    setCurrentRoute('contact');
                  }}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-stone-100 text-stone-800 rounded-lg text-xs font-bold hover:bg-stone-200 border border-stone-300 transition-colors"
                >
                  Direct Enterprise Contact
                </button>
              </div>
            </div>
          ) : (
            /* STATE 4: Items List */
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-stone-200">
                <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">
                  Consolidated Catalogue SKUs ({enquiryItems.length})
                </span>
                <button
                  onClick={clearEnquiry}
                  className="text-xs text-red-600 hover:text-red-800 font-semibold flex items-center gap-1"
                >
                  <Trash2 className="w-3 h-3" />
                  Clear Schedule
                </button>
              </div>

              {/* Items mapping */}
              <div className="space-y-3">
                {enquiryItems.map((item) => (
                  <div
                    key={item.product.id}
                    className="p-4 rounded-xl border border-stone-200 bg-white hover:border-stone-300 transition-all space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          referrerPolicy="no-referrer"
                          className="w-14 h-14 rounded-lg object-cover bg-stone-100 border border-stone-200 shrink-0"
                        />
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-mono text-[10px] font-bold px-1.5 py-0.2 bg-stone-100 text-stone-700 rounded border border-stone-200">
                              {item.product.sku}
                            </span>
                            <span className="text-[11px] font-semibold text-red-600">
                              {item.product.collection || item.product.brand}
                            </span>
                          </div>
                          <h5 className="font-bold text-xs sm:text-sm text-stone-900 mt-0.5">
                            {item.product.name}
                          </h5>
                          <p className="text-[11px] text-stone-500">
                            {item.product.categoryName} • {item.product.catalogue}
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={() => removeFromEnquiry(item.product.id)}
                        className="text-stone-400 hover:text-red-600 p-1 rounded-md transition-colors"
                        title="Remove SKU"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Specification & Packaging Breakdown */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-stone-100 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="text-stone-500 font-medium">Format:</span>
                        <span className="font-semibold text-stone-800 bg-stone-100 px-2 py-0.5 rounded">
                          {item.selectedSize}
                        </span>
                      </div>

                      <div className="text-stone-500 text-[11px]">
                        Master Pack: <strong className="text-stone-800">{item.product.packaging || 'Standard Carton'}</strong>
                      </div>
                    </div>

                    {/* Line Notes input */}
                    <div>
                      <input
                        type="text"
                        value={item.notes || ''}
                        onChange={(e) => updateItemNotes(item.product.id, e.target.value)}
                        placeholder="Target volume, logo debossing, or packaging instructions..."
                        className="w-full text-[11px] px-2.5 py-1.5 bg-stone-50 border border-stone-200 rounded-lg placeholder:text-stone-400 focus:outline-hidden focus:bg-white focus:border-red-600"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Drawer Footer Actions */}
        {!isSubmittedSuccess && enquiryItems.length > 0 && (
          <div className="p-6 border-t border-stone-200 bg-stone-50 space-y-3">
            {!isSubmittingMode ? (
              <>
                <div className="flex items-center justify-between text-xs font-semibold text-stone-700">
                  <span>Consolidated Schedule:</span>
                  <span className="text-stone-900 font-bold">
                    {enquiryItems.length} Products Selected
                  </span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setIsSubmittingMode(true)}
                    className="flex-1 py-3 px-4 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Proceed to RFQ Submission Form</span>
                  </button>
                  <button
                    onClick={handlePrintSummary}
                    className="p-3 bg-white border border-stone-300 hover:bg-stone-100 rounded-xl text-stone-700 transition-colors"
                    title="Print Specification Schedule"
                  >
                    <Printer className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex items-center justify-center gap-1 text-[10px] text-stone-500">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Wholesale rate card with tiered volume slabs will be generated.</span>
                </div>
              </>
            ) : null}
          </div>
        )}

      </div>
    </div>
  );
};
