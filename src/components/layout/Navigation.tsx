import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingBag, Calendar, ShieldCheck, Gauge, Menu, X, ChevronDown } from 'lucide-react';

interface NavigationProps {
  currentView: string;
  onNavigate: (view: string, params?: any) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenBooking: () => void;
  onOpenAdmin: () => void;
  onOpenSEO: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  currentView,
  onNavigate,
  cartCount,
  onOpenCart,
  onOpenBooking,
  onOpenAdmin,
  onOpenSEO
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [programsHovered, setProgramsHovered] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', view: 'home' },
    { label: 'Programs', view: 'programs', hasDropdown: true },
    { label: 'Timetable', view: 'timetable' },
    { label: 'Studio Hire', view: 'studio-hire' },
    { label: 'Shop', view: 'shop' },
    { label: 'Memberships', view: 'memberships' },
    { label: 'Gift Cards', view: 'gift-cards' },
    { label: 'Journal', view: 'journal' },
    { label: 'Contact', view: 'contact' },
  ];

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-[#121316] text-[#FAF8F5] text-xs py-2 px-4 text-center font-sans tracking-widest uppercase flex justify-between items-center z-50 relative">
        <div className="hidden sm:block text-[#8C857B]">MELBOURNE & SYDNEY SANCTUARIES</div>
        <div className="mx-auto sm:mx-0 flex items-center space-x-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#5F6450] animate-pulse"></span>
          <span>SPRING TERM ENROLMENTS NOW OPEN — LIMITED PLACES AVAILABLE</span>
        </div>
        <div className="hidden md:flex items-center space-x-4">
          <button onClick={onOpenAdmin} className="text-[#C5A059] hover:underline flex items-center gap-1 font-mono text-[10px]">
            <ShieldCheck className="w-3 h-3" /> ADMIN DEMO
          </button>
          <button onClick={onOpenSEO} className="text-[#8C857B] hover:text-white flex items-center gap-1 font-mono text-[10px]">
            <Gauge className="w-3 h-3" /> SEO AUDIT
          </button>
        </div>
      </div>

      {/* Main Floating Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#FAF8F5]/90 backdrop-blur-md shadow-sm border-b border-[#EBE6DD]/60 py-3.5'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#121316] hover:text-[#5F6450] focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Brand Logo */}
          <button
            onClick={() => onNavigate('home')}
            className="group text-left flex flex-col focus:outline-none"
          >
            <span className="font-serif text-2xl sm:text-3xl tracking-[0.22em] font-light uppercase text-[#121316] group-hover:text-[#5F6450] transition-colors">
              K I N E T I C
            </span>
            <span className="text-[9px] tracking-[0.3em] text-[#8C857B] uppercase font-sans -mt-1">
              AERIAL & DANCE STUDIO
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-7">
            {navItems.map((item) => (
              <div
                key={item.view}
                className="relative"
                onMouseEnter={() => item.hasDropdown && setProgramsHovered(true)}
                onMouseLeave={() => item.hasDropdown && setProgramsHovered(false)}
              >
                <button
                  onClick={() => onNavigate(item.view)}
                  className={`text-xs tracking-[0.15em] uppercase font-medium transition-colors py-2 flex items-center gap-1 ${
                    currentView === item.view
                      ? 'text-[#5F6450] font-semibold'
                      : 'text-[#121316]/80 hover:text-[#5F6450]'
                  }`}
                >
                  {item.label}
                  {item.hasDropdown && <ChevronDown className="w-3 h-3 text-[#8C857B]" />}
                </button>

                {/* Active Indicator Underline */}
                {currentView === item.view && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#5F6450]"
                  />
                )}

                {/* Programs Mega Menu Dropdown */}
                {item.hasDropdown && programsHovered && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 w-64 bg-[#FAF8F5] border border-[#EBE6DD] shadow-xl rounded-xl p-4 mt-2 grid gap-3 z-50"
                  >
                    <div className="text-[10px] tracking-widest text-[#8C857B] uppercase font-semibold border-b border-[#EBE6DD] pb-2">
                      DISCIPLINES
                    </div>
                    {[
                      { name: 'Aerial Silks & Hoop', discipline: 'aerial' },
                      { name: 'Contemporary Pole Artistry', discipline: 'pole' },
                      { name: 'Commercial Heels & Dance', discipline: 'dance' },
                      { name: 'Soma Sculpt & Barre', discipline: 'fitness' },
                      { name: 'Youth Aerial Academy', discipline: 'kids' },
                    ].map((p) => (
                      <button
                        key={p.discipline}
                        onClick={() => {
                          setProgramsHovered(false);
                          onNavigate('programs', { filter: p.discipline });
                        }}
                        className="text-left text-xs text-[#121316] hover:text-[#5F6450] font-medium transition-colors py-1 flex items-center justify-between"
                      >
                        <span>{p.name}</span>
                        <span className="text-[10px] text-[#8C857B] font-mono">→</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </div>
            ))}
          </nav>

          {/* Action CTAs: Search, Cart, Book Now */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            {/* Search Trigger */}
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2 text-[#121316] hover:text-[#5F6450] transition-colors"
              title="Search studio site"
            >
              <Search className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {/* Shopping Cart Button */}
            <button
              onClick={onOpenCart}
              className="p-2 text-[#121316] hover:text-[#5F6450] transition-colors relative"
              title="Shopping Cart"
            >
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 bg-[#C47A5A] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Luxury Magnetic Book Class CTA */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onOpenBooking}
              className="bg-[#121316] hover:bg-[#5F6450] text-[#FAF8F5] text-xs uppercase tracking-[0.2em] font-semibold px-4 sm:px-6 py-2.5 sm:py-3 rounded-full transition-colors flex items-center gap-2 shadow-sm"
            >
              <Calendar className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>BOOK CLASS</span>
            </motion.button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#FAF8F5] border-b border-[#EBE6DD] px-6 py-8 shadow-2xl z-40 relative"
          >
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.view}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigate(item.view);
                  }}
                  className={`text-left text-lg font-serif uppercase tracking-widest ${
                    currentView === item.view ? 'text-[#5F6450] font-bold' : 'text-[#121316]'
                  }`}
                >
                  {item.label}
                </button>
              ))}

              <hr className="border-[#EBE6DD] my-4" />

              <div className="flex justify-between items-center pt-2 text-xs font-mono text-[#8C857B]">
                <button onClick={() => { setMobileMenuOpen(false); onOpenAdmin(); }} className="text-[#C5A059] flex items-center gap-1 font-semibold">
                  <ShieldCheck className="w-4 h-4" /> ADMIN PANEL DEMO
                </button>
                <button onClick={() => { setMobileMenuOpen(false); onOpenSEO(); }} className="text-[#5F6450] flex items-center gap-1 font-semibold">
                  <Gauge className="w-4 h-4" /> SEO DASHBOARD
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Overlay Drawer */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#121316]/60 backdrop-blur-sm z-50 flex items-start justify-center pt-24 px-4"
          >
            <motion.div
              initial={{ y: -30, scale: 0.95 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: -30, scale: 0.95 }}
              className="bg-[#FAF8F5] max-w-2xl w-full rounded-2xl p-6 shadow-2xl border border-[#EBE6DD] relative"
            >
              <button
                onClick={() => setSearchOpen(false)}
                className="absolute top-4 right-4 text-[#8C857B] hover:text-[#121316]"
              >
                <X className="w-6 h-6" />
              </button>

              <h3 className="font-serif text-2xl uppercase tracking-wider text-[#121316] mb-4">
                SEARCH SANCTUARY
              </h3>

              <div className="relative mb-6">
                <Search className="absolute left-4 top-3.5 text-[#8C857B] w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search classes, aerial silks, instructors, merchandise..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#F5F2EC] border border-[#EBE6DD] rounded-xl pl-12 pr-4 py-3 text-sm focus:outline-none focus:border-[#5F6450]"
                  autoFocus
                />
              </div>

              <div className="space-y-2">
                <p className="text-xs font-mono tracking-widest text-[#8C857B] uppercase">POPULAR SEARCHES</p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {['Aerial Silks', 'Contemporary Pole', 'Heels Choreo', 'Studio A Hire', 'Grip Tech Liquid', 'Private Coaching'].map((term) => (
                    <button
                      key={term}
                      onClick={() => {
                        setSearchOpen(false);
                        onNavigate('programs');
                      }}
                      className="bg-[#EBE6DD]/60 hover:bg-[#5F6450] hover:text-white text-xs px-3 py-1.5 rounded-full transition-colors font-medium"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
