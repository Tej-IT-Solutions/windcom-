import React, { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { PRODUCTS } from '../data/products';
import { 
  ArrowLeft, 
  Send, 
  ShieldCheck, 
  FileText, 
  Sparkles, 
  ChevronRight, 
  Printer, 
  Share2, 
  Building2, 
  CheckCircle2, 
  Layers, 
  Eye, 
  Stamp,
  Boxes,
  Award
} from 'lucide-react';

export const ProductDetailPage: React.FC = () => {
  const { 
    selectedProductId, 
    setCurrentRoute, 
    navigateToCategory, 
    navigateToProduct, 
    navigateToCatalogueViewer,
    openCorporateEnquiry 
  } = useNavigation();

  const product = PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0];

  const [activeImage, setActiveImage] = useState(product.image);
  const [isCopied, setIsCopied] = useState(false);

  // Gallery of images (product main image + additional)
  const allImages = [product.image, ...(product.additionalImages || [])];

  // Related products from same category or collection
  const relatedProducts = PRODUCTS.filter(
    (p) => (p.category === product.category || p.collection === product.collection) && p.id !== product.id
  ).slice(0, 3);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  const getCatalogueId = (cat: string) => {
    if (cat.includes('Worldone')) return 'worldone';
    if (cat.includes('Journal')) return 'journal-2026';
    if (cat.includes('Art')) return 'art-2026';
    return 'office-2026';
  };

  return (
    <div className="bg-stone-50 min-h-screen py-10" id="product-profile-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Top Breadcrumb & Document Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white px-6 py-4 rounded-2xl border border-stone-200 shadow-2xs text-xs text-stone-500">
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setCurrentRoute('products')}
              className="hover:text-stone-900 font-semibold flex items-center gap-1.5 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Our Portfolio</span>
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
            <button
              onClick={() => navigateToCategory(product.category)}
              className="hover:text-stone-900 font-semibold transition-colors"
            >
              {product.categoryName}
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
            <span className="font-bold text-stone-900 truncate max-w-xs">{product.name}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold transition-colors flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Profile</span>
            </button>
            <button
              onClick={handleShare}
              className="px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold transition-colors flex items-center gap-1.5"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{isCopied ? 'Copied' : 'Share'}</span>
            </button>
          </div>
        </div>

        {/* Main Product Profile Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Large Visual Imagery Frame */}
          <div className="lg:col-span-6 space-y-4">
            <div className="bg-white rounded-3xl border border-stone-200 p-8 sm:p-12 flex items-center justify-center min-h-[420px] lg:min-h-[500px] shadow-sm relative overflow-hidden">
              <img
                src={activeImage}
                alt={product.name}
                className="max-h-[380px] max-w-full object-contain drop-shadow-xl transition-all duration-300"
              />
              
              <div className="absolute top-4 left-4">
                <span className="text-xs font-mono font-bold bg-stone-900 text-white px-3 py-1 rounded-lg">
                  SKU: {product.sku}
                </span>
              </div>

              {product.collection && (
                <div className="absolute bottom-4 left-4">
                  <span className="text-xs font-bold text-red-700 bg-red-50 border border-red-200 px-3 py-1 rounded-lg">
                    {product.collection} Line
                  </span>
                </div>
              )}
            </div>

            {/* Thumbnail selector if multiple images */}
            {allImages.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {allImages.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(img)}
                    className={`w-20 h-20 rounded-xl bg-white border p-2 shrink-0 transition-all ${
                      activeImage === img
                        ? 'border-red-600 ring-2 ring-red-600/20'
                        : 'border-stone-200 hover:border-stone-400'
                    }`}
                  >
                    <img src={img} alt="Thumbnail" className="w-full h-full object-contain" />
                  </button>
                ))}
              </div>
            )}

            {/* Catalogue Source Box */}
            <div className="p-5 rounded-2xl bg-stone-900 text-white flex items-center justify-between">
              <div className="space-y-0.5">
                <span className="text-[11px] text-red-400 font-bold uppercase tracking-wider block">
                  Source Reference Document
                </span>
                <span className="text-sm font-bold text-stone-200">
                  {product.catalogue}
                </span>
              </div>

              <button
                onClick={() => navigateToCatalogueViewer(getCatalogueId(product.catalogue))}
                className="px-4 py-2 bg-stone-800 hover:bg-stone-700 text-white rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 border border-stone-700"
              >
                <FileText className="w-3.5 h-3.5 text-red-400" />
                <span>View Catalogue Page</span>
              </button>
            </div>

          </div>

          {/* Right Column: Corporate Specifications & Narrative */}
          <div className="lg:col-span-6 space-y-6">
            
            <div className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 space-y-6 shadow-2xs">
              
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-red-600 uppercase tracking-wider">
                    {product.brand} • {product.categoryName}
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight leading-tight">
                  {product.name}
                </h1>
                <p className="text-sm text-stone-600 leading-relaxed pt-1">
                  {product.description}
                </p>
              </div>

              {/* Primary Call to Action */}
              <div className="pt-2">
                <button
                  onClick={() => openCorporateEnquiry(product)}
                  className="w-full py-4 px-6 bg-red-600 hover:bg-red-700 text-white rounded-2xl text-sm font-bold transition-all shadow-md shadow-red-600/20 flex items-center justify-center gap-2.5 group"
                  id="product-profile-enquiry-btn"
                >
                  <Send className="w-4 h-4" />
                  <span>Enquire About This Product / Request Rate Card</span>
                </button>
              </div>

              {/* Features List */}
              <div className="space-y-3 pt-4 border-t border-stone-100">
                <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider">
                  Engineered Features & Build Quality
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {product.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-stone-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Technical Specifications Table */}
              <div className="space-y-3 pt-4 border-t border-stone-100">
                <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider">
                  Technical Specifications
                </h3>
                
                <div className="rounded-2xl border border-stone-200 overflow-hidden text-xs">
                  <div className="grid grid-cols-2 p-3 bg-stone-50 border-b border-stone-200">
                    <span className="text-stone-500 font-semibold">Specification Parameter</span>
                    <span className="text-stone-900 font-bold">Standard Value</span>
                  </div>

                  {product.gsm && (
                    <div className="grid grid-cols-2 p-3 border-b border-stone-100">
                      <span className="text-stone-500">Paper Weight / GSM:</span>
                      <span className="font-semibold text-stone-900">{product.gsm} GSM Acid-Free</span>
                    </div>
                  )}

                  {product.sizes && product.sizes.length > 0 && (
                    <div className="grid grid-cols-2 p-3 border-b border-stone-100">
                      <span className="text-stone-500">Size Formats:</span>
                      <span className="font-semibold text-stone-900">{product.sizes.join(', ')}</span>
                    </div>
                  )}

                  {product.ringType && (
                    <div className="grid grid-cols-2 p-3 border-b border-stone-100">
                      <span className="text-stone-500">Mechanism:</span>
                      <span className="font-semibold text-stone-900">{product.ringType}</span>
                    </div>
                  )}

                  {product.packaging && (
                    <div className="grid grid-cols-2 p-3 border-b border-stone-100">
                      <span className="text-stone-500">Standard Packaging:</span>
                      <span className="font-semibold text-stone-900">{product.packaging}</span>
                    </div>
                  )}

                  {Object.entries(product.specifications || {}).map(([k, v], i) => (
                    <div key={i} className="grid grid-cols-2 p-3 border-b border-stone-100 last:border-0">
                      <span className="text-stone-500">{k}:</span>
                      <span className="font-semibold text-stone-900">{v}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Corporate Applications & Customization */}
              <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-stone-900">
                  <Stamp className="w-4 h-4 text-red-600" />
                  <span>Institutional Applications & OEM Options</span>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Suitable for executive boardrooms, corporate training kits, university archival systems, and custom client gifting. Windcom supports precision blind debossing and metallic foil stamping for orders meeting minimum corporate volume requirements.
                </p>
              </div>

            </div>

          </div>

        </div>

        {/* Related Products from same portfolio domain */}
        {relatedProducts.length > 0 && (
          <div className="space-y-6 pt-10 border-t border-stone-200">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold text-stone-900">
                Related Portfolio Products
              </h3>
              <button
                onClick={() => navigateToCategory(product.category)}
                className="text-xs font-bold text-red-600 hover:text-red-700 flex items-center gap-1"
              >
                <span>View All in {product.categoryName}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProducts.map((rel) => (
                <div
                  key={rel.id}
                  className="bg-white rounded-2xl border border-stone-200 p-5 flex flex-col justify-between space-y-4 hover:border-stone-400 transition-all group"
                >
                  <div className="space-y-3">
                    <div className="h-40 rounded-xl bg-stone-50 p-3 flex items-center justify-center">
                      <img src={rel.image} alt={rel.name} className="max-h-full max-w-full object-contain" />
                    </div>
                    <div>
                      <div className="text-[11px] font-semibold text-red-600">{rel.brand}</div>
                      <h4 className="font-bold text-sm text-stone-900 group-hover:text-red-600 transition-colors">
                        {rel.name}
                      </h4>
                      <p className="text-xs text-stone-500 line-clamp-2 mt-1">
                        {rel.description}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => navigateToProduct(rel.id)}
                    className="w-full py-2.5 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold transition-colors"
                  >
                    View Product Profile
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
