import React, { useState } from 'react';
import { useEnquiry } from '../context/EnquiryContext';
import { 
  Building2, 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  FileText, 
  Printer, 
  Sparkles,
  MessageSquare
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { submitEnquiry } = useEnquiry();

  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    businessType: 'Corporate Procurement' as any,
    email: '',
    phone: '',
    city: '',
    state: '',
    gstNumber: '',
    deliveryTimeline: 'Immediate / Within 15 Days',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submissionId, setSubmissionId] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await submitEnquiry(formData);
      setSubmissionId(res.id);
      setIsSubmitted(true);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-stone-50 min-h-screen pb-20 pt-6" id="corporate-contact-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="bg-white p-8 sm:p-10 rounded-3xl border border-stone-200 shadow-2xs space-y-3">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-red-100 text-red-700">
              <Mail className="w-4 h-4" />
            </span>
            <span className="text-xs font-bold text-red-600 uppercase tracking-wider">
              B2B Communications Desk
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
            Connect with Windcom Distributions
          </h1>

          <p className="text-xs sm:text-sm text-stone-500 max-w-2xl leading-relaxed">
            Submit your wholesale RFQ, request physical catalogue binder samples, or discuss custom executive journal logo debossing for your organization.
          </p>
        </div>

        {/* Contact Split View: Info + Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Office Details & Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Facility & Logistics Image Card */}
            {/* <div className="rounded-2xl overflow-hidden border border-stone-200 bg-white shadow-2xs group">
              <div className="relative h-44 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80"
                  alt="Windcom Distributions Corporate Office, Pune"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent flex items-end p-4 text-white">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-red-400 block">
                      Corporate Office & Distribution Desk
                    </span>
                    <span className="text-xs font-bold text-white">
                      Windcom Distributions Pvt. Ltd., Pune
                    </span>
                  </div>
                </div>
              </div>
            </div> */}

            {/* Quick Contact Box */}
            <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-2xs space-y-5">
              <h3 className="font-bold text-sm text-stone-900 uppercase tracking-wider flex items-center gap-2">
                <Building2 className="w-4 h-4 text-red-600" />
                Corporate Distribution Headquarters
              </h3>

              <div className="space-y-4 text-xs text-stone-600">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-stone-900 block">Windcom Distributions Pvt. Ltd.</strong>
                    <span>Bunglow No. 7, Champasmruti,</span><br />
                    <span>Shri Shiv Shankar Society,</span><br />
                    <span>Shivashankar Society,</span><br />
                    <span>Shivaprasad Housing Society,</span><br />
                    <span>Dattawadi, Parwati,</span><br />
                    <span>Pune, Maharashtra 411030</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-stone-900 block">Official Enquiries & RFQ:</strong>
                    <a 
                      href="mailto:info@windcomgroup.com" 
                      className="text-stone-700 font-mono hover:text-red-600 transition-colors block"
                    >
                      info@windcomgroup.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-stone-900 block">Distribution Desk & WhatsApp:</strong>
                    <a 
                      href="tel:+919850902038" 
                      className="text-stone-700 font-mono hover:text-red-600 transition-colors block"
                    >
                      +91 99850 902038
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-stone-900 block">Business Hours:</strong>
                    <span>Monday – Saturday</span><br />
                    <span>10:00 AM – 7:00 PM IST</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Physical Sample Binder Swatch Kit Box */}
            {/* <div className="bg-stone-900 text-white p-5 rounded-2xl border border-stone-800 space-y-3 relative overflow-hidden">
              <div className="flex items-center gap-3">
                <img
                  src="https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=200&q=80"
                  alt="Physical Catalogue Sample Kit"
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 rounded-xl object-cover border border-stone-700 shrink-0"
                />
                <div>
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-red-400 uppercase tracking-wider">
                    <Sparkles className="w-3 h-3" />
                    <span>Free For Qualified Buyers</span>
                  </div>
                  <h4 className="font-bold text-xs sm:text-sm text-white">
                    Request Physical Sample Binder Kit
                  </h4>
                  <p className="text-[11px] text-stone-400">
                    Includes paper GSM swatch cards, cover PU swatches & physical 2026 binders.
                  </p>
                </div>
              </div>
            </div> */}

            {/* Direct WhatsApp Action */}
            <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-200 text-emerald-950 space-y-3">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-emerald-700" />
                <h4 className="font-bold text-sm">Direct WhatsApp Wholesale Desk</h4>
              </div>
              <p className="text-xs text-emerald-800 leading-relaxed">
                Need urgent stock check, master carton price confirmation, or quick sample dispatch? Chat directly with our distribution officers.
              </p>
              <a
                href="https://wa.me/919820000000?text=Hello%20Windcom%20Distributions,%20I%20would%20like%20to%20inquire%20about%20catalogue%20procurement."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold transition-colors shadow-xs"
              >
                <span>Open WhatsApp Desk</span>
              </a>
            </div>

          </div>

          {/* Right Column: Business Inquiry Form */}
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-stone-200 shadow-2xs">
            {isSubmitted ? (
              <div className="text-center py-12 space-y-4 animate-in zoom-in-95 duration-200">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-stone-900">
                  Enquiry Successfully Received
                </h3>
                <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 max-w-md mx-auto text-left text-xs space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-stone-500">Reference ID:</span>
                    <span className="font-mono font-bold text-red-600">{submissionId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-500">Organization:</span>
                    <span className="font-semibold text-stone-800">{formData.companyName}</span>
                  </div>
                </div>
                <p className="text-xs text-stone-600 max-w-md mx-auto leading-relaxed">
                  Thank you for reaching out to Windcom Distributions Pvt. Ltd. Our corporate procurement desk will review your specifications and contact you with the official rate card and MOQ breakdown.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-5 py-2.5 bg-stone-900 text-white rounded-xl text-xs font-bold hover:bg-stone-800 transition-colors"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <h3 className="font-bold text-base text-stone-900">
                    Official B2B RFQ & Partnership Inquiry
                  </h3>
                  <p className="text-xs text-stone-500">
                    Please provide your business credentials for authorized dealer and institutional pricing.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      Contact Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. Anand Mehta"
                      className="w-full text-xs px-3 py-2 border border-stone-300 rounded-lg focus:outline-hidden focus:border-red-600 focus:ring-1 focus:ring-red-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      Company / Firm Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      placeholder="e.g. Prime Enterprise Supplies"
                      className="w-full text-xs px-3 py-2 border border-stone-300 rounded-lg focus:outline-hidden focus:border-red-600 focus:ring-1 focus:ring-red-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      Business Type *
                    </label>
                    <select
                      value={formData.businessType}
                      onChange={(e) => setFormData({ ...formData, businessType: e.target.value as any })}
                      className="w-full text-xs px-3 py-2 border border-stone-300 rounded-lg focus:outline-hidden focus:border-red-600 bg-white"
                    >
                      <option value="Corporate Procurement">Corporate Procurement</option>
                      <option value="Wholesaler / Stockist">Wholesaler / Stockist</option>
                      <option value="Retailer / Store">Stationery Retailer</option>
                      <option value="Educational / Art Institute">Educational / Art Institute</option>
                      <option value="Exporter">Exporter / International</option>
                      <option value="Other">Other</option>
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
                      placeholder="e.g. 27AAAAA0000A1Z5"
                      className="w-full text-xs px-3 py-2 border border-stone-300 rounded-lg focus:outline-hidden focus:border-red-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      Official Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="purchase@firm.com"
                      className="w-full text-xs px-3 py-2 border border-stone-300 rounded-lg focus:outline-hidden focus:border-red-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      Phone / Mobile *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full text-xs px-3 py-2 border border-stone-300 rounded-lg focus:outline-hidden focus:border-red-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      City & State *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      placeholder="e.g. Pune, Maharashtra"
                      className="w-full text-xs px-3 py-2 border border-stone-300 rounded-lg focus:outline-hidden focus:border-red-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      Target Timeline
                    </label>
                    <select
                      value={formData.deliveryTimeline}
                      onChange={(e) => setFormData({ ...formData, deliveryTimeline: e.target.value })}
                      className="w-full text-xs px-3 py-2 border border-stone-300 rounded-lg focus:outline-hidden focus:border-red-600 bg-white"
                    >
                      <option value="Immediate / Within 15 Days">Immediate / Within 15 Days</option>
                      <option value="Within 30 Days">Within 30 Days</option>
                      <option value="Annual Rate Contract">Annual Rate Contract</option>
                      <option value="Samples Evaluation First">Samples Evaluation First</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Requirement Details / SKUs / Customization Notes
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Specify catalogue names, SKU codes, volume requirements, corporate debossing requirements, or request a physical sample catalogue kit..."
                    className="w-full text-xs px-3 py-2 border border-stone-300 rounded-lg focus:outline-hidden focus:border-red-600"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  {isSubmitting ? 'Submitting Inquiry...' : 'Submit Official B2B Request'}
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};