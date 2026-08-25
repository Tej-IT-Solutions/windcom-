import React, { useState } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { 
  X, 
  Send, 
  CheckCircle2, 
  Building2, 
  Mail, 
  Phone, 
  MapPin, 
  ShieldCheck, 
  FileText,
  Briefcase,
  Printer
} from 'lucide-react';

export const CorporateEnquiryModal: React.FC = () => {
  const { isEnquiryModalOpen, setIsEnquiryModalOpen, enquiryProductContext, setEnquiryProductContext } = useNavigation();

  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    businessType: 'Corporate / Enterprise Procurement',
    email: '',
    phone: '',
    city: '',
    gstNumber: '',
    procurementVolume: 'Volume Wholesale Sourcing',
    requirementDomain: enquiryProductContext ? enquiryProductContext.categoryName : 'Multi-Domain Corporate Sourcing',
    notes: enquiryProductContext ? `Inquiry regarding ${enquiryProductContext.name} (${enquiryProductContext.sku})` : ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [rfqRef, setRfqRef] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isEnquiryModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.companyName || !formData.email || !formData.phone) return;

    setIsSubmitting(true);
    setTimeout(() => {
      const generatedId = `WND-CORP-${Math.floor(100000 + Math.random() * 900000)}`;
      setRfqRef(generatedId);
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  const handleClose = () => {
    setIsEnquiryModalOpen(false);
    setIsSubmitted(false);
    setEnquiryProductContext(null);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200"
      id="corporate-enquiry-modal"
      onClick={handleClose}
    >
      <div 
        className="relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-stone-200 overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Strip */}
        <div className="bg-stone-900 text-white px-6 sm:px-8 py-5 flex items-center justify-between border-b border-stone-800">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span className="text-[11px] font-bold uppercase tracking-widest text-red-400">
                Windcom Distributions Pvt. Ltd.
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold tracking-tight">
              Corporate & B2B Business Enquiry
            </h3>
          </div>

          <button
            onClick={handleClose}
            className="text-stone-400 hover:text-white p-2 rounded-xl transition-colors hover:bg-stone-800"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 max-h-[80vh] overflow-y-auto">
          {isSubmitted ? (
            <div className="text-center py-6 space-y-5 animate-in fade-in duration-200">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <h4 className="text-2xl font-extrabold text-stone-900 tracking-tight">
                  Business Requirement Logged
                </h4>
                <p className="text-sm text-stone-600 max-w-md mx-auto leading-relaxed">
                  Thank you for reaching out to Windcom Distributions. Our institutional procurement desk will review your requirements and respond with formal rate cards, catalogue documentation, and delivery timelines.
                </p>
              </div>

              {/* Reference Details Box */}
              <div className="bg-stone-50 border border-stone-200 rounded-2xl p-4 sm:p-5 max-w-md mx-auto text-left space-y-2.5 text-xs">
                <div className="flex justify-between items-center pb-2 border-b border-stone-200">
                  <span className="text-stone-500 font-semibold">Enquiry Reference:</span>
                  <span className="font-mono font-bold text-red-600 text-sm">{rfqRef}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-stone-500">Company:</span>
                  <span className="font-bold text-stone-900">{formData.companyName}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-stone-500">Representative:</span>
                  <span className="font-semibold text-stone-800">{formData.fullName}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-stone-500">Contact Desk:</span>
                  <span className="font-semibold text-stone-800">{formData.email} • {formData.phone}</span>
                </div>
              </div>

              <div className="pt-3 flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  onClick={handleClose}
                  className="px-6 py-3 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold transition-colors"
                >
                  Return to Website
                </button>
                <button
                  onClick={handlePrint}
                  className="px-5 py-3 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-2 border border-stone-300"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Acknowledgment</span>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Optional Product Context Banner */}
              {enquiryProductContext && (
                <div className="p-3.5 bg-red-50/60 border border-red-200 rounded-2xl flex items-center gap-3.5">
                  <img
                    src={enquiryProductContext.image}
                    alt={enquiryProductContext.name}
                    className="w-12 h-12 object-contain rounded-lg bg-white border border-stone-200 p-1 shrink-0"
                  />
                  <div className="text-xs">
                    <div className="font-bold text-red-900">Enquiry regarding: {enquiryProductContext.name}</div>
                    <div className="text-stone-600 text-[11px]">
                      SKU: <strong className="font-mono text-stone-900">{enquiryProductContext.sku}</strong> • {enquiryProductContext.categoryName} ({enquiryProductContext.catalogue})
                    </div>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-stone-800 block">
                    Contact Person Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. Anand Kumar"
                    className="w-full text-xs px-3.5 py-2.5 border border-stone-300 rounded-xl bg-stone-50 focus:bg-white focus:outline-hidden focus:border-red-600 transition-colors"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-stone-800 block">
                    Company / Organization Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    placeholder="e.g. Apex Corporation Ltd."
                    className="w-full text-xs px-3.5 py-2.5 border border-stone-300 rounded-xl bg-stone-50 focus:bg-white focus:outline-hidden focus:border-red-600 transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-stone-800 block">
                    Official Business Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="purchase@company.com"
                    className="w-full text-xs px-3.5 py-2.5 border border-stone-300 rounded-xl bg-stone-50 focus:bg-white focus:outline-hidden focus:border-red-600 transition-colors"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-stone-800 block">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98200 XXXXX"
                    className="w-full text-xs px-3.5 py-2.5 border border-stone-300 rounded-xl bg-stone-50 focus:bg-white focus:outline-hidden focus:border-red-600 transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-stone-800 block">
                    Business / Channel Model
                  </label>
                  <select
                    value={formData.businessType}
                    onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                    className="w-full text-xs px-3.5 py-2.5 border border-stone-300 rounded-xl bg-stone-50 focus:bg-white focus:outline-hidden focus:border-red-600"
                  >
                    <option value="Corporate / Enterprise Procurement">Corporate / Enterprise Procurement</option>
                    <option value="Wholesale Distributor / Stockist">Wholesale Distributor / Stockist</option>
                    <option value="Retail Stationer / Multi-Store Chain">Retail Stationer / Multi-Store Chain</option>
                    <option value="Educational / Academic Institute">Educational / Academic Institute</option>
                    <option value="Government / PSU Tender">Government / PSU Tender</option>
                    <option value="OEM / Custom Debossing Client">OEM / Custom Debossing Client</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-stone-800 block">
                    Delivery Hub / City
                  </label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="e.g. Mumbai, Delhi, Bengaluru"
                    className="w-full text-xs px-3.5 py-2.5 border border-stone-300 rounded-xl bg-stone-50 focus:bg-white focus:outline-hidden focus:border-red-600"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-stone-800 block">
                  Procurement Scope & Requirement Details
                </label>
                <textarea
                  rows={3}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Specify product lines of interest (Filing, Executive Diaries, Fine Art, Registers), estimated quantities, customization requests (debossing/foil), or tender specifications..."
                  className="w-full text-xs px-3.5 py-2.5 border border-stone-300 rounded-xl bg-stone-50 focus:bg-white focus:outline-hidden focus:border-red-600"
                />
              </div>

              {/* Bottom Assurance */}
              <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 flex items-center justify-between text-[11px] text-stone-500">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-red-600 shrink-0" />
                  <span>Direct Corporate Factory Warranty & Sourcing SLAs</span>
                </div>
                <span className="font-semibold text-stone-700">Official Rate Cards</span>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs sm:text-sm font-bold transition-all shadow-md shadow-red-600/20 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <span>Transmitting Enquiry...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Corporate Business Enquiry</span>
                    </>
                  )}
                </button>
              </div>

            </form>
          )}
        </div>
      </div>
    </div>
  );
};
