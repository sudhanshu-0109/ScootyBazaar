import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Heart, 
  ShoppingBag, 
  User, 
  Store, 
  Menu, 
  X,
  Scale
} from 'lucide-react';

export default function Navbar({ 
  activePage, 
  setActivePage, 
  wishlistCount = 0, 
  compareCount = 0,
  openSearch,
  openWishlist,
  openSeller
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'scooters', label: 'Scooters' },
    { id: 'compare', label: 'Compare', badge: compareCount > 0 ? compareCount : null },
    { id: 'emi', label: 'EMI Calculator' },
    { id: 'dealers', label: 'Dealers' },
  ];

  const handleNavClick = (id) => {
    setActivePage(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header 
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'h-[68px] bg-[#F5F5F2]/90 backdrop-blur-md border-b border-[#DCDCDC] shadow-subtle' 
          : 'h-[76px] bg-[#F5F5F2] border-b border-[#DCDCDC]/70'
      }`}
    >
      <div className="max-w-[1440px] mx-auto h-full px-6 md:px-10 lg:px-14 flex items-center justify-between">
        
        {/* Left: Brand Logo */}
        <button 
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 group text-left focus:outline-none"
        >
          {/* Minimalist Scooter Icon */}
          <div className="relative w-8 h-8 flex items-center justify-center transition-transform duration-300 group-hover:-translate-x-0.5">
            <svg viewBox="0 0 64 50" className="w-8 h-8 fill-none stroke-[#111111]" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="16" cy="36" r="8" strokeWidth="3.5"/>
              <circle cx="16" cy="36" r="3" fill="#FF6B00" stroke="none"/>
              <circle cx="50" cy="36" r="8" strokeWidth="3.5"/>
              <circle cx="50" cy="36" r="3" fill="#FF6B00" stroke="none"/>
              <path d="M16 36 L26 18 L34 18"/>
              <path d="M26 18 L30 36 L44 36 L50 36"/>
              <path d="M32 14 L38 14"/>
              <path d="M38 24 Q46 22 52 25" stroke="#111111" strokeWidth="4.5"/>
            </svg>
          </div>

          <div className="flex flex-col tracking-tight leading-none">
            <span className="font-extrabold text-[15px] tracking-tight text-[#111111]">SCOOTY</span>
            <span className="font-extrabold text-[15px] tracking-tight text-[#FF6B00]">BAZAAR</span>
          </div>
        </button>

        {/* Center: Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-7 lg:space-x-9 h-full">
          {navLinks.map((link) => {
            const isActive = activePage === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`relative h-full flex items-center text-[14px] font-medium transition-colors duration-200 focus:outline-none ${
                  isActive ? 'text-[#111111] font-semibold' : 'text-[#555555] hover:text-[#111111]'
                }`}
              >
                <span>{link.label}</span>
                {link.badge && (
                  <span className="ml-1.5 px-1.5 py-0.2 text-[10px] font-bold bg-[#FF6B00] text-white rounded-full">
                    {link.badge}
                  </span>
                )}
                {/* Active Orange Underline Indicator */}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2.5px] bg-[#FF6B00] rounded-t-full transition-all duration-300" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center space-x-1 sm:space-x-3 lg:space-x-4">
          
          {/* Vertical Separator */}
          <span className="hidden lg:block w-[1px] h-6 bg-[#DCDCDC] mr-2" />

          {/* Become a Seller Button */}
          <button
            onClick={openSeller || (() => handleNavClick('seller'))}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-1.5 text-[13px] font-semibold text-[#FF6B00] border border-[#FF6B00] rounded-full hover:bg-[#FF6B00] hover:text-white transition-all duration-200 active:scale-95 focus:outline-none shadow-sm flex-shrink-0"
          >
            <Store className="w-3.5 h-3.5" />
            <span>Become a Seller</span>
          </button>

          {/* Search Icon */}
          <button
            onClick={openSearch}
            aria-label="Search scooters"
            className="p-2 text-[#111111] hover:text-[#FF6B00] hover:scale-105 transition-all duration-200 focus:outline-none flex-shrink-0"
          >
            <Search className="w-4 h-4 stroke-[2]" />
          </button>

          {/* Compare Quick Icon (if compare items selected) */}
          <button
            onClick={() => handleNavClick('compare')}
            aria-label="Compare scooters"
            className="relative p-2 text-[#111111] hover:text-[#FF6B00] hover:scale-105 transition-all duration-200 focus:outline-none flex-shrink-0"
          >
            <Scale className="w-4 h-4 stroke-[2]" />
            {compareCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 text-[10px] font-bold bg-[#111111] text-white rounded-full flex items-center justify-center">
                {compareCount}
              </span>
            )}
          </button>

          {/* Wishlist Icon */}
          <button
            onClick={openWishlist}
            aria-label="Wishlist"
            className="relative p-2 text-[#111111] hover:text-[#FF6B00] hover:scale-105 transition-all duration-200 focus:outline-none flex-shrink-0"
          >
            <Heart className={`w-4 h-4 stroke-[2] ${wishlistCount > 0 ? 'fill-[#FF6B00] text-[#FF6B00]' : ''}`} />
            {wishlistCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 text-[10px] font-bold bg-[#FF6B00] text-white rounded-full flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Cart / Bag Icon */}
          <button
            onClick={() => handleNavClick('scooters')}
            aria-label="Cart"
            className="hidden sm:flex p-2 text-[#111111] hover:text-[#FF6B00] hover:scale-105 transition-all duration-200 focus:outline-none"
          >
            <ShoppingBag className="w-4 h-4 stroke-[2]" />
          </button>

          {/* Account Icon */}
          <button
            onClick={() => handleNavClick('dealers')}
            aria-label="Account"
            className="hidden sm:flex p-2 text-[#111111] hover:text-[#FF6B00] hover:scale-105 transition-all duration-200 focus:outline-none"
          >
            <User className="w-4 h-4 stroke-[2]" />
          </button>

          {/* Mobile Hamburger Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#111111] hover:text-[#FF6B00] focus:outline-none ml-1"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#F5F5F2] border-b border-[#DCDCDC] shadow-lg animate-in fade-in slide-in-from-top-3 duration-200">
          <div className="px-6 py-4 flex flex-col space-y-3">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`flex items-center justify-between text-left py-2 text-[15px] font-medium border-b border-[#DCDCDC]/40 ${
                  activePage === link.id ? 'text-[#FF6B00] font-semibold' : 'text-[#222222]'
                }`}
              >
                <span>{link.label}</span>
                {link.badge && (
                  <span className="px-2 py-0.5 text-[11px] font-bold bg-[#FF6B00] text-white rounded-full">
                    {link.badge}
                  </span>
                )}
              </button>
            ))}

            <button
              onClick={() => handleNavClick('seller')}
              className="mt-2 w-full flex items-center justify-center gap-2 py-2.5 text-[14px] font-semibold text-white bg-[#FF6B00] rounded-full shadow-sm"
            >
              <Store className="w-4 h-4" />
              <span>Become a Seller</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

