import React, { useState } from 'react';
import { CATALOGUES } from '../data/catalogues';
import { useNavigation } from '../context/NavigationContext';
import { 
  FileText, 
  Download, 
  Eye, 
  BookOpen, 
  ChevronLeft, 
  ChevronRight, 
  ZoomIn, 
  ZoomOut, 
  Search, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles,
  Layers,
  Printer
} from 'lucide-react';

export const CataloguesPage: React.FC = () => {
  const { activeCatalogueId, setActiveCatalogueId, navigateToCategory, setCurrentRoute } = useNavigation();

  // Active selected catalogue
  const selectedCat = CATALOGUES.find((c) => c.id === activeCatalogueId) || CATALOGUES[0];

  const [currentPage, setCurrentPage] = useState<number>(1);
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [indexSearchQuery, setIndexSearchQuery] = useState<string>('');

  const totalPages = selectedCat.pageCount;

  // Filter TOC items
  const filteredToc = selectedCat.toc.filter((item) =>
    item.section.toLowerCase().includes(indexSearchQuery.toLowerCase()) ||
    item.description.toLowerCase().includes(indexSearchQuery.toLowerCase())
  );

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  const handleDownloadPdf = () => {
    // Generates a clean alert / download trigger simulation
    if (selectedCat.pdfUrl && selectedCat.pdfUrl !== '#') {
      window.open(selectedCat.pdfUrl, '_blank');
    } else {
      alert(`Preparing offline PDF export for "${selectedCat.title}" (${selectedCat.sourceFilename}). PDF viewer ready.`);
    }
  };

  return (
    <div className="bg-stone-50 min-h-screen pb-20 pt-6" id="digital-catalogues-hub">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Page Header */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-stone-200 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-red-100 text-red-700">
                <BookOpen className="w-4 h-4" />
              </span>
              <span className="text-xs font-bold text-red-600 uppercase tracking-wider">
                Official Digital Library
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
              2026 Master Product Catalogues
            </h1>
            <p className="text-xs sm:text-sm text-stone-500 max-w-2xl leading-relaxed">
              Explore Windcom’s four official master catalogues in high fidelity. Browse technical data sheets, index sections, and SKU lookup codes.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setCurrentRoute('contact')}
              className="px-4 py-2.5 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 shadow-xs"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Request Printed Binder Kit</span>
            </button>
          </div>
        </div>

        {/* 4 Catalogue Selector Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CATALOGUES.map((cat) => {
            const isSelected = cat.id === selectedCat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCatalogueId(cat.id);
                  setCurrentPage(1);
                }}
                className={`p-4 rounded-2xl border text-left transition-all relative overflow-hidden flex items-center gap-3.5 ${
                  isSelected
                    ? 'bg-white border-red-600 shadow-md ring-2 ring-red-600/20'
                    : 'bg-white/80 border-stone-200 hover:border-stone-300 hover:bg-white'
                }`}
              >
                <img
                  src={cat.coverImage}
                  alt={cat.title}
                  className="w-14 h-18 object-cover rounded-lg bg-stone-100 border border-stone-200 shrink-0"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-[9px] font-bold text-red-600 bg-red-50 px-1.5 py-0.5 rounded border border-red-100">
                      {cat.code}
                    </span>
                    <span className="text-[10px] text-stone-400 font-semibold">{cat.pageCount} Pgs</span>
                  </div>
                  <h4 className="font-bold text-xs sm:text-sm text-stone-900 truncate mt-1">
                    {cat.title}
                  </h4>
                  <p className="text-[11px] text-stone-500 truncate">
                    {cat.year} Edition • PDF
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Digital Interactive Catalogue Viewer & Index Split View */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left / Main Viewer Area */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden flex flex-col justify-between">
            
            {/* Viewer Control Bar */}
            <div className="px-5 py-3.5 border-b border-stone-200 bg-stone-50 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="font-bold text-xs text-stone-900 truncate max-w-xs">
                  {selectedCat.title}
                </span>
                <span className="text-xs text-stone-400 font-mono">
                  (Page {currentPage} of {totalPages})
                </span>
              </div>

              {/* Toolbar Controls */}
              <div className="flex items-center gap-2">
                <div className="flex items-center border border-stone-200 rounded-lg bg-white p-0.5">
                  <button
                    onClick={() => setZoomLevel(Math.max(80, zoomLevel - 10))}
                    className="p-1 text-stone-600 hover:text-stone-900 rounded"
                    title="Zoom Out"
                  >
                    <ZoomOut className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-[10px] font-mono px-1.5 font-bold text-stone-700">
                    {zoomLevel}%
                  </span>
                  <button
                    onClick={() => setZoomLevel(Math.min(150, zoomLevel + 10))}
                    className="p-1 text-stone-600 hover:text-stone-900 rounded"
                    title="Zoom In"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  onClick={handleDownloadPdf}
                  className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-bold transition-colors flex items-center gap-1 shadow-2xs"
                >
                  <Download className="w-3 h-3" />
                  <span>Download PDF ({selectedCat.fileSize})</span>
                </button>
              </div>
            </div>

            {/* Document Digital Page Simulation Stage */}
            <div className="p-6 sm:p-10 bg-stone-100/70 min-h-[480px] flex items-center justify-center overflow-auto">
              <div
                style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: 'center center' }}
                className="transition-transform duration-150 relative bg-white shadow-2xl rounded-xl border border-stone-300 w-full max-w-lg p-6 sm:p-8 space-y-6"
              >
                {/* Simulated High-Fidelity Page Content */}
                <div className="flex justify-between items-start border-b border-stone-200 pb-3">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-red-600 uppercase">
                      Windcom Official Master Catalogue
                    </span>
                    <h3 className="font-bold text-sm sm:text-base text-stone-900">
                      {selectedCat.title}
                    </h3>
                  </div>
                  <span className="font-mono text-xs font-bold text-stone-400 bg-stone-100 px-2 py-0.5 rounded">
                    Pg {currentPage}
                  </span>
                </div>

                {/* Simulated Catalogue Page Graphics / Layout */}
                <div className="space-y-4">
                  <div className="rounded-lg overflow-hidden h-44 sm:h-52 bg-stone-50 border border-stone-200 relative">
                    <img
                      src={selectedCat.samplePages && selectedCat.samplePages.length > 0
                        ? selectedCat.samplePages[(currentPage - 1) % selectedCat.samplePages.length]
                        : selectedCat.coverImage}
                      alt="Catalogue page visual"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent flex items-end p-4">
                      <p className="text-xs text-white font-semibold">
                        {selectedCat.toc[currentPage % selectedCat.toc.length]?.section || 'Catalogue Section'}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 text-xs text-stone-600">
                    <p className="font-medium text-stone-900">
                      Specification Notes & Ordering Reference:
                    </p>
                    <p className="text-[11px] text-stone-500 leading-relaxed">
                      {selectedCat.toc[currentPage % selectedCat.toc.length]?.description || 'All products listed under this section adhere strictly to standard bulk carton specifications. Quotations are structured on master carton multiples with direct GSTIN documentation.'}
                    </p>
                  </div>
                </div>

                {/* Simulated Page Footer */}
                <div className="pt-4 border-t border-stone-100 flex justify-between items-center text-[10px] text-stone-400 font-mono">
                  <span>WINDCOM DISTRIBUTIONS PVT. LTD.</span>
                  <span>{selectedCat.sourceFilename}</span>
                </div>
              </div>
            </div>

            {/* Bottom Page Navigation Strip */}
            <div className="px-5 py-3.5 border-t border-stone-200 bg-stone-50 flex items-center justify-between">
              <button
                onClick={handlePrevPage}
                disabled={currentPage === 1}
                className="px-3 py-1.5 bg-white border border-stone-300 rounded-lg text-xs font-semibold text-stone-700 hover:bg-stone-100 disabled:opacity-40 transition-colors flex items-center gap-1"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous Page</span>
              </button>

              {/* Page Number Picker */}
              <div className="flex items-center gap-1.5 text-xs text-stone-600 font-medium">
                <span>Page</span>
                <input
                  type="number"
                  min={1}
                  max={totalPages}
                  value={currentPage}
                  onChange={(e) => {
                    const val = parseInt(e.target.value);
                    if (val >= 1 && val <= totalPages) setCurrentPage(val);
                  }}
                  className="w-12 text-center font-mono font-bold text-xs py-1 border border-stone-300 rounded-md bg-white"
                />
                <span>of {totalPages}</span>
              </div>

              <button
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
                className="px-3 py-1.5 bg-white border border-stone-300 rounded-lg text-xs font-semibold text-stone-700 hover:bg-stone-100 disabled:opacity-40 transition-colors flex items-center gap-1"
              >
                <span>Next Page</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

          </div>

          {/* Right Column: Catalogue Table of Contents & Index Navigator */}
          <div className="lg:col-span-4 bg-white rounded-2xl border border-stone-200 shadow-2xs p-5 space-y-4">
            
            <div className="flex items-center justify-between pb-3 border-b border-stone-100">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-red-600" />
                <h3 className="font-bold text-xs uppercase tracking-wider text-stone-900">
                  Catalogue Index & Chapters
                </h3>
              </div>
              <span className="text-[10px] font-mono text-stone-500">
                {selectedCat.toc.length} Sections
              </span>
            </div>

            {/* Search within TOC */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={indexSearchQuery}
                onChange={(e) => setIndexSearchQuery(e.target.value)}
                placeholder="Search index topics..."
                className="w-full text-xs pl-8 pr-3 py-1.5 bg-stone-50 border border-stone-200 rounded-lg placeholder:text-stone-400 focus:outline-hidden focus:bg-white focus:border-red-600"
              />
            </div>

            {/* TOC Item List */}
            <div className="space-y-1 max-h-[420px] overflow-y-auto pr-1">
              {filteredToc.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    const startPg = parseInt(item.pageRange.split('-')[0]) || 1;
                    setCurrentPage(startPg);
                  }}
                  className={`w-full text-left p-2.5 rounded-xl text-xs transition-all flex items-center justify-between group hover:bg-stone-50 text-stone-700`}
                >
                  <span className="truncate pr-2">{item.section}</span>
                  <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-stone-100 text-stone-500 shrink-0 group-hover:bg-white border border-stone-200">
                    Pg {item.pageRange}
                  </span>
                </button>
              ))}
            </div>

            {/* Quick Link to Product Listing */}
            <div className="pt-3 border-t border-stone-100">
              <button
                onClick={() => navigateToCategory(
                  selectedCat.id === 'worldone' ? 'business-stationery' :
                  selectedCat.id === 'journal-2026' ? 'journals' :
                  selectedCat.id === 'art-2026' ? 'art-craft' : 'office-products'
                )}
                className="w-full py-2.5 px-3 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5 border border-stone-300"
              >
                <span>Filter Products from this Catalogue</span>
                <ArrowRight className="w-3.5 h-3.5 text-red-600" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
