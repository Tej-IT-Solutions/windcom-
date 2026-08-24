import React from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { 
  ArrowRight, 
  FileText, 
  Sparkles, 
  ShieldCheck, 
  BookOpen, 
  FolderArchive, 
  Palette, 
  Briefcase,
  ChevronRight
} from 'lucide-react';

export const HeroSection: React.FC = () => {
  const { setCurrentRoute, navigateToCategory, navigateToCatalogueViewer } = useNavigation();

  const categoryPills = [
    { id: 'business-stationery', name: 'Business Stationery', icon: FolderArchive, count: '68-Pg Catalogue' },
    { id: 'journals', name: 'Journals & Organizers', icon: BookOpen, count: '24+ Collections' },
    { id: 'art-craft', name: 'Fine Art & Craft', icon: Palette, count: '100-300 GSM Media' },
    { id: 'office-products', name: 'Office & Records', icon: Briefcase, count: 'NCR & Account Books' }
  ];

  return (
    <section className="relative overflow-hidden bg-white border-b border-stone-200" id="hero-section">
      {/* Background Subtle Geometric Pattern */}
      <div className="absolute inset-0 bg-subtle-grid pointer-events-none opacity-60" />
      
      {/* Ambient Gradient Glows (Subtle, controlled corporate red) */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-red-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-stone-200/40 rounded-full blur-2xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-16 lg:pb-24">
        
        {/* Top Tagline Badge */}
        <div className="flex flex-wrap items-center gap-2 mb-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-stone-900 text-white text-xs font-semibold shadow-xs">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span>WINDCOM DISTRIBUTIONS PVT. LTD.</span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-50 text-red-700 border border-red-200 text-xs font-bold tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-red-600" />
            <span>“YOUR BUSINESS PARTNER...”</span>
          </div>
        </div>

        {/* Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Value Proposition & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-stone-900 tracking-tight leading-[1.15]">
              Master Corporate Distribution for{' '}
              <span className="text-red-600 underline decoration-red-200 decoration-4 underline-offset-6">
                Business Filing,
              </span>{' '}
              Executive Journals & Fine Art.
            </h1>

            <p className="text-base sm:text-lg text-stone-600 leading-relaxed max-w-2xl font-normal">
              Official corporate catalogue portal representing comprehensive product portfolios from the <strong className="text-stone-900 font-semibold">Worldone</strong>, <strong className="text-stone-900 font-semibold">Journal 2026</strong>, <strong className="text-stone-900 font-semibold">Art 2026</strong>, and <strong className="text-stone-900 font-semibold">Office Products</strong> master catalogues. Designed for B2B procurement, wholesalers, institutions, and enterprise supply.
            </p>

            {/* Quick Action CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => setCurrentRoute('products')}
                className="px-6 py-3.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm transition-all shadow-md shadow-red-600/20 flex items-center gap-2 group"
                id="hero-explore-products-btn"
              >
                <span>Explore Complete Catalogue</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => setCurrentRoute('catalogues')}
                className="px-5 py-3.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-bold text-sm transition-all flex items-center gap-2 shadow-xs"
                id="hero-digital-catalogues-btn"
              >
                <FileText className="w-4 h-4 text-red-400" />
                <span>Digital 2026 Catalogues</span>
              </button>

              <button
                onClick={() => setCurrentRoute('contact')}
                className="px-5 py-3.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 font-semibold text-sm transition-colors border border-stone-300"
              >
                <span>B2B Partnership</span>
              </button>
            </div>

            {/* Trust and Verification Badges */}
            <div className="pt-4 border-t border-stone-200/80 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
              <div className="flex items-center gap-2 text-stone-700">
                <ShieldCheck className="w-4 h-4 text-red-600 shrink-0" />
                <span>Verified Catalogue Specs</span>
              </div>
              <div className="flex items-center gap-2 text-stone-700">
                <ShieldCheck className="w-4 h-4 text-red-600 shrink-0" />
                <span>Multi-Category Consolidation</span>
              </div>
              <div className="flex items-center gap-2 text-stone-700">
                <ShieldCheck className="w-4 h-4 text-red-600 shrink-0" />
                <span>Direct B2B Enquiry Desk</span>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Product Composition Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Card with Refined Border */}
              <div className="relative rounded-2xl bg-white p-4 sm:p-5 shadow-xl border border-stone-200 space-y-4">
                
                {/* Visual Header */}
                <div className="flex items-center justify-between pb-3 border-b border-stone-100">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs uppercase tracking-wider text-stone-900">
                      Product Portfolio Ecosystem
                    </span>
                  </div>
                  <span className="text-[11px] font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded border border-red-200">
                    2026 Official Range
                  </span>
                </div>

                {/* 2x2 Feature Media Grid */}
                <div className="grid grid-cols-2 gap-3">
                  
                  {/* Item 1: Business Stationery */}
                  <div 
                    onClick={() => navigateToCategory('business-stationery')}
                    className="group relative rounded-xl overflow-hidden bg-stone-100 border border-stone-200 p-3 h-36 flex flex-col justify-between cursor-pointer hover:border-red-400 transition-all"
                  >
                    <img 
                      src="https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=400&q=80"
                      alt="Business Stationery"
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/30 to-transparent" />
                    <span className="relative text-[10px] font-bold text-white bg-stone-900/80 px-2 py-0.5 rounded self-start backdrop-blur-xs">
                      Worldone Filing
                    </span>
                    <div className="relative text-white">
                      <p className="font-bold text-xs leading-tight">Business Stationery</p>
                      <p className="text-[10px] text-stone-300">Ring Binders & Folders</p>
                    </div>
                  </div>

                  {/* Item 2: Executive Journals */}
                  <div 
                    onClick={() => navigateToCategory('journals')}
                    className="group relative rounded-xl overflow-hidden bg-stone-100 border border-stone-200 p-3 h-36 flex flex-col justify-between cursor-pointer hover:border-red-400 transition-all"
                  >
                    <img 
                      src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&q=80"
                      alt="Executive Journals"
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/30 to-transparent" />
                    <span className="relative text-[10px] font-bold text-white bg-red-600 px-2 py-0.5 rounded self-start">
                      FLUCT / 24+ Lines
                    </span>
                    <div className="relative text-white">
                      <p className="font-bold text-xs leading-tight">Executive Journals</p>
                      <p className="text-[10px] text-stone-300">Hardbound & Planners</p>
                    </div>
                  </div>

                  {/* Item 3: Fine Art & Craft */}
                  <div 
                    onClick={() => navigateToCategory('art-craft')}
                    className="group relative rounded-xl overflow-hidden bg-stone-100 border border-stone-200 p-3 h-36 flex flex-col justify-between cursor-pointer hover:border-red-400 transition-all"
                  >
                    <img 
                      src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=400&q=80"
                      alt="Fine Art & Craft"
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/30 to-transparent" />
                    <span className="relative text-[10px] font-bold text-white bg-stone-900/80 px-2 py-0.5 rounded self-start backdrop-blur-xs">
                      Fine Art Series
                    </span>
                    <div className="relative text-white">
                      <p className="font-bold text-xs leading-tight">Art & Craft Papers</p>
                      <p className="text-[10px] text-stone-300">100% Cotton Watercolour</p>
                    </div>
                  </div>

                  {/* Item 4: Office Products */}
                  <div 
                    onClick={() => navigateToCategory('office-products')}
                    className="group relative rounded-xl overflow-hidden bg-stone-100 border border-stone-200 p-3 h-36 flex flex-col justify-between cursor-pointer hover:border-red-400 transition-all"
                  >
                    <img 
                      src="https://images.unsplash.com/photo-1583521214690-73421a1829a9?auto=format&fit=crop&w=400&q=80"
                      alt="Office Products"
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/30 to-transparent" />
                    <span className="relative text-[10px] font-bold text-white bg-stone-900/80 px-2 py-0.5 rounded self-start backdrop-blur-xs">
                      Commercial Line
                    </span>
                    <div className="relative text-white">
                      <p className="font-bold text-xs leading-tight">Office & Records</p>
                      <p className="text-[10px] text-stone-300">NCR Duplicate Books</p>
                    </div>
                  </div>

                </div>

                {/* Bottom Quick Jump Bar */}
                <div className="pt-2 flex items-center justify-between text-xs text-stone-500 bg-stone-50 p-2.5 rounded-xl border border-stone-100">
                  <span className="font-medium">Need immediate bulk quotation?</span>
                  <button
                    onClick={() => setCurrentRoute('contact')}
                    className="font-bold text-red-600 hover:text-red-700 flex items-center gap-1"
                  >
                    Send Enquiry <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>

            </div>
          </div>

        </div>

        {/* Interactive Category Jump Chips */}
        <div className="mt-12 pt-8 border-t border-stone-200 grid grid-cols-2 md:grid-cols-4 gap-3">
          {categoryPills.map((pill) => {
            const Icon = pill.icon;
            return (
              <button
                key={pill.id}
                onClick={() => navigateToCategory(pill.id)}
                className="p-3 rounded-xl bg-stone-50 hover:bg-red-50/50 border border-stone-200 hover:border-red-300 transition-all flex items-center justify-between text-left group"
              >
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-white border border-stone-200 group-hover:border-red-200 text-stone-800 group-hover:text-red-600 transition-colors shadow-2xs">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-bold text-xs text-stone-900 group-hover:text-red-600 transition-colors">
                      {pill.name}
                    </h5>
                    <span className="text-[10.5px] text-stone-500">{pill.count}</span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-stone-300 group-hover:text-red-600 group-hover:translate-x-0.5 transition-all" />
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
};
