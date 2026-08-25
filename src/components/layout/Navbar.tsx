import React, { useState, useEffect } from 'react';
import { WindcomLogo } from '../common/WindcomLogo';
import { useNavigation } from '../../context/NavigationContext';
import { 
  Search, 
  Menu, 
  X, 
  Send,
  ArrowRight
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { currentRoute, setCurrentRoute, setIsSearchOpen, openCorporateEnquiry } = useNavigation();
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
    { label: 'About Windcom', route: 'about' },
    { label: 'Our Portfolio', route: 'products' },
    { label: 'Brands / Collections', route: 'brands' },
    { label: 'Corporate Solutions', route: 'solutions' },
    // { label: 'Digital Catalogues', route: 'catalogues' },
    { label: 'Contact', route: 'contact' }
  ];

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-stone-200/80 py-3'
          : 'bg-white border-b border-stone-200 py-4'
      }`}
      id="windcom-corporate-header"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo with Corporate Positioning */}
          <button
            onClick={() => setCurrentRoute('home')}
            className="flex items-center text-left focus:outline-hidden group"
            aria-label="Windcom Distributions Home"
          >
            <WindcomLogo size="md" variant="dark" showTagline={true} />
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1" aria-label="Corporate Navigation">
            {navLinks.map((link) => {
              const isActive = currentRoute === link.route;
              
              return (
                <button
                  key={link.label}
                  onClick={() => setCurrentRoute(link.route as any)}
                  className={`px-3 py-2 text-[13.5px] font-semibold rounded-lg transition-colors ${
                    isActive
                      ? 'text-red-600 bg-red-50/80 font-bold'
                      : 'text-stone-700 hover:text-red-600 hover:bg-stone-50'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Search & Corporate Enquiry */}
          <div className="flex items-center space-x-3">
            
            {/* Quick Search */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2.5 rounded-xl text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition-colors flex items-center gap-2 text-xs font-medium border border-transparent hover:border-stone-200"
              title="Search portfolio, categories, or collections (⌘K)"
              aria-label="Search"
            >
              <Search className="w-4 h-4 text-stone-700" />
              <span className="hidden xl:inline text-stone-500 text-xs">Search...</span>
              <kbd className="hidden xl:inline-block px-1.5 py-0.5 text-[10px] font-mono font-medium text-stone-500 bg-stone-100 border border-stone-200 rounded">
                ⌘K
              </kbd>
            </button>

            {/* Corporate Enquiry Primary CTA */}
            <button
              onClick={() => openCorporateEnquiry()}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-all shadow-sm shadow-red-600/20 group"
              id="nav-corporate-enquiry-btn"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Corporate Enquiry</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-xl text-stone-700 hover:bg-stone-100 focus:outline-hidden"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Slide-Down Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-stone-200 bg-white px-4 pt-3 pb-6 space-y-3 shadow-xl animate-in slide-in-from-top-2 duration-200">
          <div className="pb-2">
            <button
              onClick={() => {
                setIsSearchOpen(true);
                setIsMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-stone-100 text-stone-800 text-xs font-semibold"
            >
              <Search className="w-4 h-4 text-red-600" />
              Search Products & Collections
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
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-between ${
                  currentRoute === link.route
                    ? 'bg-red-50 text-red-600 font-bold'
                    : 'text-stone-700 hover:bg-stone-50'
                }`}
              >
                <span>{link.label}</span>
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-stone-100">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                openCorporateEnquiry();
              }}
              className="w-full py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-xs"
            >
              <Send className="w-4 h-4" />
              Corporate Enquiry
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
