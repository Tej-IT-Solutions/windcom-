import React from 'react';
import { useEnquiry } from '../../context/EnquiryContext';
import { useNavigation } from '../../context/NavigationContext';
import { 
  X, 
  Trash2, 
  Plus, 
  Layers, 
  Check, 
  FileText,
  ShoppingBag,
  ArrowRight
} from 'lucide-react';

export const CompareDrawer: React.FC = () => {
  const { compareItems, isCompareDrawerOpen, setIsCompareDrawerOpen, removeFromCompare, clearCompare, addToEnquiry } = useEnquiry();
  const { navigateToProduct } = useNavigation();

  if (!isCompareDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden bg-stone-950/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 lg:p-10 animate-in fade-in duration-150"
      id="windcom-compare-modal"
      onClick={() => setIsCompareDrawerOpen(false)}
    >
      <div
        className="relative w-full max-w-6xl bg-white rounded-2xl shadow-2xl border border-stone-200 flex flex-col max-h-[90vh] overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between bg-stone-50">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-stone-900 text-red-500">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-stone-900">
                Product Specification Comparison ({compareItems.length}/4)
              </h3>
              <p className="text-xs text-stone-500">
                Compare technical attributes, GSM weights, mechanisms, and packing specifications
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {compareItems.length > 0 && (
              <button
                onClick={clearCompare}
                className="text-xs text-stone-500 hover:text-red-600 font-semibold transition-colors"
              >
                Clear All
              </button>
            )}
            <button
              onClick={() => setIsCompareDrawerOpen(false)}
              className="p-1.5 text-stone-400 hover:text-stone-700 rounded-lg hover:bg-stone-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Comparison Content */}
        <div className="flex-1 overflow-x-auto p-6">
          {compareItems.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <Layers className="w-12 h-12 text-stone-300 mx-auto" />
              <p className="text-sm font-semibold text-stone-700">No products currently selected for comparison</p>
              <p className="text-xs text-stone-500 max-w-xs mx-auto">
                Click the "Compare" button on any product card across the catalogue to view specifications side-by-side.
              </p>
            </div>
          ) : (
            <div className="min-w-[640px]">
              <div className="grid grid-cols-5 gap-4 border-b border-stone-200 pb-4">
                <div className="font-bold text-xs text-stone-400 uppercase tracking-wider self-end pb-2">
                  Product Overview
                </div>
                {compareItems.map((product) => (
                  <div key={product.id} className="relative space-y-2 group">
                    <button
                      onClick={() => removeFromCompare(product.id)}
                      className="absolute -top-2 -right-2 p-1 bg-stone-100 hover:bg-red-600 hover:text-white rounded-full text-stone-500 shadow-xs transition-colors z-10"
                      title="Remove from comparison"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-28 object-cover rounded-xl border border-stone-200 bg-stone-50"
                    />
                    <div className="font-mono text-[10px] font-bold text-red-600">
                      {product.sku}
                    </div>
                    <h5 className="font-bold text-xs text-stone-900 line-clamp-2 leading-tight">
                      {product.name}
                    </h5>
                    <button
                      onClick={() => addToEnquiry(product, 1)}
                      className="w-full py-1.5 px-2 bg-stone-900 hover:bg-red-600 text-white rounded-lg text-[11px] font-bold transition-colors flex items-center justify-center gap-1"
                    >
                      <Plus className="w-3 h-3" />
                      Add to Enquiry
                    </button>
                  </div>
                ))}
                {/* Empty slots placeholders */}
                {Array.from({ length: 4 - compareItems.length }).map((_, idx) => (
                  <div key={idx} className="border-2 border-dashed border-stone-200 rounded-xl flex items-center justify-center p-6 text-center">
                    <span className="text-[11px] text-stone-400 font-medium">+ Add Product</span>
                  </div>
                ))}
              </div>

              {/* Spec Rows */}
              <div className="divide-y divide-stone-100 text-xs">
                {/* Category & Collection */}
                <div className="grid grid-cols-5 gap-4 py-3 items-center">
                  <span className="font-semibold text-stone-500">Category / Collection</span>
                  {compareItems.map((p) => (
                    <div key={p.id} className="text-stone-800 font-medium">
                      {p.categoryName} <br />
                      <span className="text-[11px] text-red-600">{p.collection || p.brand}</span>
                    </div>
                  ))}
                  {Array.from({ length: 4 - compareItems.length }).map((_, i) => <div key={i} />)}
                </div>

                {/* Available Sizes */}
                <div className="grid grid-cols-5 gap-4 py-3 items-center">
                  <span className="font-semibold text-stone-500">Available Sizes</span>
                  {compareItems.map((p) => (
                    <div key={p.id} className="text-stone-800">
                      {p.sizes.join(', ')}
                    </div>
                  ))}
                  {Array.from({ length: 4 - compareItems.length }).map((_, i) => <div key={i} />)}
                </div>

                {/* GSM / Weight */}
                <div className="grid grid-cols-5 gap-4 py-3 items-center">
                  <span className="font-semibold text-stone-500">GSM / Paper Weight</span>
                  {compareItems.map((p) => (
                    <div key={p.id} className="font-mono font-semibold text-stone-900">
                      {p.gsm ? `${p.gsm} GSM` : 'N/A (Poly/Board)'}
                    </div>
                  ))}
                  {Array.from({ length: 4 - compareItems.length }).map((_, i) => <div key={i} />)}
                </div>

                {/* Pages / Capacity */}
                <div className="grid grid-cols-5 gap-4 py-3 items-center">
                  <span className="font-semibold text-stone-500">Pages / Capacity</span>
                  {compareItems.map((p) => (
                    <div key={p.id} className="text-stone-800">
                      {p.pages ? `${p.pages} Pages` : p.sheets ? `${p.sheets} Sheets` : p.ringType || 'Standard'}
                    </div>
                  ))}
                  {Array.from({ length: 4 - compareItems.length }).map((_, i) => <div key={i} />)}
                </div>

                {/* Packaging & Carton */}
                <div className="grid grid-cols-5 gap-4 py-3 items-center">
                  <span className="font-semibold text-stone-500">Carton Packaging</span>
                  {compareItems.map((p) => (
                    <div key={p.id} className="text-[11px] text-stone-600">
                      {p.packaging || 'Standard Export Carton'}
                    </div>
                  ))}
                  {Array.from({ length: 4 - compareItems.length }).map((_, i) => <div key={i} />)}
                </div>

                {/* Catalogue Source */}
                <div className="grid grid-cols-5 gap-4 py-3 items-center">
                  <span className="font-semibold text-stone-500">Catalogue Source</span>
                  {compareItems.map((p) => (
                    <div key={p.id} className="text-[11px] font-semibold text-stone-700">
                      {p.catalogue} (Pg {p.cataloguePage || '—'})
                    </div>
                  ))}
                  {Array.from({ length: 4 - compareItems.length }).map((_, i) => <div key={i} />)}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
