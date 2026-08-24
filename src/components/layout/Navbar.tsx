import React, { useState, useEffect } from 'react';
import { WindcomLogo } from '../common/WindcomLogo';
import { MegaMenu } from './MegaMenu';
import { useNavigation } from '../../context/NavigationContext';
import { useEnquiry } from '../../context/EnquiryContext';
import { 
  Search, 
  FileText, 
  Menu, 
  X, 
  ChevronDown, 
  Layers, 
  Send,
  Building2,
  FileSpreadsheet
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { currentRoute, setCurrentRoute, setIsSearchOpen } = useNavigation();
  const { totalItemsCount, setIsEnquiryDrawerOpen, compareItems, setIsCompareDrawerOpen } = useEnquiry();
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keyboard shortcut for search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setIsSearchOpen]);

  const navLinks = [
    { label: 'Home', route: 'home' },
    { label: 'Master Catalogue', route: 'products', hasMega: true },
    { label: 'Collections', route: 'brands' },
    { label: 'Digital Catalogues', route: 'catalogues' },
    { label: 'B2B Solutions', route: 'solutions' },
    { label: 'About Windcom', route: 'about' },
    { label: 'Corporate Contact', route: 'contact' }
  ];

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-stone-200/80 py-2.5'
          : 'bg-white border-b border-stone-200 py-3.5'
      }`}
      id="windcom-main-header"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo */}
          <button
            onClick={() => setCurrentRoute('home')}
            className="flex items-center text-left focus:outline-hidden group"
            aria-label="Windcom Distributions Home"
          >
            <WindcomLogo size="md" variant="dark" showTagline={true} />
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const isActive = currentRoute === link.route;
              
              if (link.hasMega) {
                return (
                  <div
                    key={link.label}
                    className="relative"
                    onMouseEnter={() => setIsMegaMenuOpen(true)}
                  >
                    <button
                      onClick={() => {
                        setCurrentRoute('products');
                        setIsMegaMenuOpen(false);
                      }}
                      className={`px-3 py-2 text-[13.5px] font-semibold rounded-md flex items-center gap-1 transition-colors ${
                        isActive
                          ? 'text-red-600 bg-red-50/70'
                          : 'text-stone-700 hover:text-red-600 hover:bg-stone-50'
                      }`}
                    >
                      {link.label}
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isMegaMenuOpen ? 'rotate-180 text-red-600' : 'text-stone-400'
                        }`}
                      />
                    </button>
                  </div>
                );
              }

              return (
                <button
                  key={link.label}
                  onClick={() => setCurrentRoute(link.route as any)}
                  className={`px-3 py-2 text-[13.5px] font-semibold rounded-md transition-colors ${
                    isActive
                      ? 'text-red-600 bg-red-50/70 font-bold'
                      : 'text-stone-700 hover:text-red-600 hover:bg-stone-50'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Action Buttons: Search, Compare, Corporate RFQ, CTA */}
          <div className="flex items-center space-x-2.5">
            
            {/* Quick Search Button */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2 rounded-lg text-stone-600 hover:text-red-600 hover:bg-stone-100 transition-colors flex items-center gap-2 text-xs font-medium border border-transparent hover:border-stone-200"
              title="Search products, SKUs, GSM or categories (⌘K)"
              aria-label="Search"
            >
              <Search className="w-4 h-4 text-stone-700" />
              <span className="hidden xl:inline text-stone-500 text-xs">Search SKUs...</span>
              <kbd className="hidden xl:inline-block px-1.5 py-0.5 text-[10px] font-mono font-medium text-stone-500 bg-stone-100 border border-stone-200 rounded">
                ⌘K
              </kbd>
            </button>

            {/* Product Comparison Pill (if items exist) */}
            {compareItems.length > 0 && (
              <button
                onClick={() => setIsCompareDrawerOpen(true)}
                className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-stone-100 text-stone-800 hover:bg-stone-200 text-xs font-semibold border border-stone-300 transition-colors"
                title="View Technical Specification Comparison"
              >
                <Layers className="w-3.5 h-3.5 text-stone-700" />
                <span>Compare</span>
                <span className="bg-stone-900 text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full">
                  {compareItems.length}
                </span>
              </button>
            )}

            {/* Corporate RFQ Schedule Pill */}
            <button
              onClick={() => setIsEnquiryDrawerOpen(true)}
              className="relative flex items-center gap-2 px-3 py-2 rounded-lg bg-stone-900 hover:bg-stone-800 text-white transition-all shadow-xs group"
              aria-label="View Corporate RFQ Schedule"
              id="nav-enquiry-basket-btn"
            >
              <FileSpreadsheet className="w-4 h-4 text-red-400 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-semibold hidden md:inline">Corporate RFQ</span>
              {totalItemsCount > 0 && (
                <span className="flex items-center justify-center bg-red-600 text-white text-[11px] font-bold h-5 min-w-[20px] px-1 rounded-full">
                  {totalItemsCount}
                </span>
              )}
            </button>

            {/* Direct Partner Enquiry CTA */}
            <button
              onClick={() => setCurrentRoute('contact')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-all shadow-xs"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Procurement Desk</span>
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-stone-700 hover:bg-stone-100 focus:outline-hidden"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Mega Menu */}
      {isMegaMenuOpen && (
        <MegaMenu onClose={() => setIsMegaMenuOpen(false)} />
      )}

      {/* Mobile Slide-Down Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-stone-200 bg-white px-4 pt-3 pb-6 space-y-3 shadow-xl animate-in slide-in-from-top-2 duration-200">
          <div className="grid grid-cols-2 gap-2 pb-3 border-b border-stone-100">
            <button
              onClick={() => {
                setIsSearchOpen(true);
                setIsMobileMenuOpen(false);
              }}
              className="flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-stone-100 text-stone-800 text-xs font-semibold"
            >
              <Search className="w-4 h-4 text-red-600" />
              Search SKUs
            </button>
            <button
              onClick={() => {
                setIsEnquiryDrawerOpen(true);
                setIsMobileMenuOpen(false);
              }}
              className="flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-stone-900 text-white text-xs font-semibold"
            >
              <FileSpreadsheet className="w-4 h-4 text-red-400" />
              RFQ Schedule ({totalItemsCount})
            </button>
          </div>

          <div className="space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => {
                  setCurrentRoute(link.route as any);
                  setIsMobileMenuOpen(false);
                }}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold flex items-center justify-between ${
                  currentRoute === link.route
                    ? 'bg-red-50 text-red-600'
                    : 'text-stone-700 hover:bg-stone-50'
                }`}
              >
                <span>{link.label}</span>
                {link.hasMega && <span className="text-xs text-stone-400 font-normal">4 Categories</span>}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-stone-100">
            <button
              onClick={() => {
                setCurrentRoute('contact');
                setIsMobileMenuOpen(false);
              }}
              className="w-full py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold text-sm flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              Corporate Procurement Desk
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
