import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  SlidersHorizontal, 
  Star, 
  Heart, 
  Scale, 
  ArrowRight, 
  X,
  RotateCcw
} from 'lucide-react';
import { ALL_SCOOTERS } from '../data/scooters';

export default function Scooters({ 
  initialCategory, 
  onSelectProduct,
  wishlist = [],
  toggleWishlist,
  compareList = [],
  toggleCompare 
}) {
  // Filters state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedFuel, setSelectedFuel] = useState(
    initialCategory === 'petrol' ? 'Petrol' : 
    initialCategory === 'electric' ? 'Electric' : 'All'
  );
  const [maxPrice, setMaxPrice] = useState(160000);
  const [sortBy, setSortBy] = useState('popular');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const allBrands = ['Ather', 'Honda', 'TVS', 'Suzuki', 'Ola'];

  const toggleBrand = (brand) => {
    setSelectedBrands(prev => 
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedBrands([]);
    setSelectedFuel('All');
    setMaxPrice(160000);
    setSortBy('popular');
  };

  // Filter & Sort Logic
  const filteredScooters = useMemo(() => {
    return ALL_SCOOTERS.filter(scooter => {
      // Search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = scooter.name.toLowerCase().includes(q);
        const matchesBrand = scooter.brand.toLowerCase().includes(q);
        if (!matchesName && !matchesBrand) return false;
      }

      // Brands
      if (selectedBrands.length > 0 && !selectedBrands.includes(scooter.brand)) {
        return false;
      }

      // Fuel Type
      if (selectedFuel !== 'All' && scooter.fuelType !== selectedFuel) {
        return false;
      }

      // Price
      if (scooter.price > maxPrice) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0);
    });
  }, [searchQuery, selectedBrands, selectedFuel, maxPrice, sortBy]);

  return (
    <div className="w-full bg-[#F5F5F2] min-h-screen py-8 sm:py-10 px-4 sm:px-6 md:px-10 lg:px-14">
      <div className="max-w-[1440px] mx-auto">
        
        {/* Page Title & Breadcrumb */}
        <div className="mb-6 sm:mb-8">
          <span className="text-[12px] font-bold tracking-[0.2em] text-[#777777] uppercase block mb-1">
            SHOWROOM INVENTORY
          </span>
          <h1 className="text-[26px] sm:text-[36px] md:text-[44px] font-black tracking-tight text-[#111111] uppercase">
            ALL SCOOTERS
          </h1>
          <p className="text-[14px] text-[#666666] mt-1">
            Browse India's top petrol and electric scooters with verified specs and transparent pricing.
          </p>
        </div>

        {/* Top Bar: Search, Results Count, Mobile Filter Button, Sort Dropdown */}
        <div className="bg-white border border-[#DCDCDC] rounded-2xl p-3.5 sm:p-4 mb-6 sm:mb-8 flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4 shadow-2xs">
          
          {/* Search Input */}
          <div className="relative w-full md:w-96 flex items-center">
            <Search className="w-4 h-4 text-[#888888] absolute left-3.5" />
            <input
              type="text"
              placeholder="Search by model or brand..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#F5F5F2] rounded-xl pl-10 pr-4 py-2.5 text-[14px] font-medium text-[#111111] placeholder:text-[#999999] focus:outline-none focus:border-[#FF6B00] border border-transparent"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-3 text-[#999999] hover:text-[#111111]">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between w-full md:w-auto gap-3">
            {/* Results Count */}
            <span className="text-[13px] font-semibold text-[#666666]">
              Showing <strong className="text-[#111111]">{filteredScooters.length}</strong> Scooters
            </span>

            {/* Mobile Filter Toggle Button */}
            <button
              onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
              className="md:hidden flex items-center gap-1.5 px-3 py-2 text-[13px] font-bold bg-[#F5F5F2] border border-[#DCDCDC] rounded-xl"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters</span>
            </button>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <span className="text-[12px] font-bold text-[#888888] uppercase hidden sm:inline">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-[#F5F5F2] border border-[#DCDCDC] rounded-xl px-3 py-2 text-[13px] font-bold text-[#111111] focus:outline-none focus:border-[#FF6B00]"
              >
                <option value="popular">Most Popular</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

        </div>

        {/* Main Grid: Left Filter Panel + Right Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* ================= LEFT FILTER PANEL ================= */}
          <aside className={`md:col-span-4 lg:col-span-3 bg-white border border-[#DCDCDC] rounded-2xl p-6 shadow-2xs space-y-6 ${
            mobileFilterOpen ? 'block' : 'hidden md:block'
          }`}>
            
            {/* Header & Reset */}
            <div className="flex items-center justify-between border-b border-[#F0F0ED] pb-4">
              <span className="text-[14px] font-extrabold uppercase tracking-wider text-[#111111] flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#FF6B00]" />
                Filters
              </span>
              <button
                onClick={resetFilters}
                className="text-[12px] font-bold text-[#FF6B00] hover:underline flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            </div>

            {/* Fuel Type Filter */}
            <div>
              <h4 className="text-[12px] font-bold uppercase tracking-wider text-[#333333] mb-3">
                Fuel Type
              </h4>
              <div className="grid grid-cols-3 gap-1.5 bg-[#F5F5F2] p-1 rounded-xl">
                {['All', 'Petrol', 'Electric'].map((ft) => (
                  <button
                    key={ft}
                    onClick={() => setSelectedFuel(ft)}
                    className={`py-1.5 text-[12px] font-bold rounded-lg transition-all ${
                      selectedFuel === ft 
                        ? 'bg-white text-[#111111] shadow-2xs' 
                        : 'text-[#666666] hover:text-[#111111]'
                    }`}
                  >
                    {ft}
                  </button>
                ))}
              </div>
            </div>

            {/* Brand Filter */}
            <div>
              <h4 className="text-[12px] font-bold uppercase tracking-wider text-[#333333] mb-3">
                Brand
              </h4>
              <div className="space-y-2">
                {allBrands.map((brand) => {
                  const checked = selectedBrands.includes(brand);
                  return (
                    <label 
                      key={brand}
                      className="flex items-center gap-3 text-[13px] font-medium text-[#444444] hover:text-[#111111] cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleBrand(brand)}
                        className="w-4 h-4 rounded text-[#FF6B00] accent-[#FF6B00] border-[#DCDCDC]"
                      />
                      <span>{brand}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Price Range Slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-[12px] font-bold uppercase tracking-wider text-[#333333]">
                  Max Price
                </h4>
                <span className="text-[13px] font-extrabold text-[#111111]">
                  ₹{maxPrice.toLocaleString('en-IN')}
                </span>
              </div>
              <input
                type="range"
                min={70000}
                max={160000}
                step={5000}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full h-2 bg-[#E0E0DB] rounded-lg appearance-none cursor-pointer accent-[#FF6B00]"
              />
              <div className="flex justify-between text-[11px] text-[#888888] mt-1 font-mono">
                <span>₹70K</span>
                <span>₹1.6 Lakh</span>
              </div>
            </div>

            {/* Quick Price Tiers */}
            <div>
              <h4 className="text-[12px] font-bold uppercase tracking-wider text-[#333333] mb-2">
                Budget Tiers
              </h4>
              <div className="space-y-1.5 text-[12px]">
                <button
                  onClick={() => setMaxPrice(85000)}
                  className="w-full text-left py-1.5 px-3 rounded-lg bg-[#F5F5F2] hover:bg-[#111111] hover:text-white transition-colors"
                >
                  Under ₹85,000
                </button>
                <button
                  onClick={() => setMaxPrice(120000)}
                  className="w-full text-left py-1.5 px-3 rounded-lg bg-[#F5F5F2] hover:bg-[#111111] hover:text-white transition-colors"
                >
                  Under ₹1.20 Lakh
                </button>
                <button
                  onClick={() => setMaxPrice(160000)}
                  className="w-full text-left py-1.5 px-3 rounded-lg bg-[#F5F5F2] hover:bg-[#111111] hover:text-white transition-colors"
                >
                  Premium Segment
                </button>
              </div>
            </div>

          </aside>

          {/* ================= RIGHT PRODUCT GRID ================= */}
          <main className="md:col-span-8 lg:col-span-9">
            {filteredScooters.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredScooters.map((scooter, idx) => {
                  const isWishlisted = wishlist.includes(scooter.id);
                  const isCompared = compareList.includes(scooter.id);

                  return (
                    <motion.div
                      key={scooter.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: idx * 0.05 }}
                      className="group bg-white border border-[#DCDCDC] hover:border-[#111111] rounded-2xl p-5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 shadow-2xs hover:shadow-premium"
                    >
                      {/* Top Badges & Actions */}
                      <div className="flex items-center justify-between mb-3">
                        <span className="px-2.5 py-0.5 text-[10px] font-extrabold uppercase bg-[#F5F5F2] border border-[#E0E0DB] text-[#444444] rounded-md">
                          {scooter.badge || scooter.brand}
                        </span>

                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => toggleCompare(scooter.id)}
                            title={isCompared ? "Remove from comparison" : "Compare"}
                            className={`p-1.5 rounded-full transition-all ${
                              isCompared 
                                ? 'bg-[#111111] text-white' 
                                : 'bg-[#F5F5F2] text-[#666666] hover:text-[#111111]'
                            }`}
                          >
                            <Scale className="w-3.5 h-3.5" />
                          </button>

                          <button
                            onClick={() => toggleWishlist(scooter.id)}
                            title={isWishlisted ? "Remove from wishlist" : "Save to wishlist"}
                            className="p-1.5 rounded-full bg-[#F5F5F2] text-[#666666] hover:text-[#FF6B00] transition-all"
                          >
                            <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-[#FF6B00] text-[#FF6B00]' : ''}`} />
                          </button>
                        </div>
                      </div>

                      {/* Scooter Product Image */}
                      <div 
                        onClick={() => onSelectProduct(scooter.id)}
                        className="h-44 flex items-center justify-center p-2 mb-4 cursor-pointer"
                      >
                        <img
                          src={scooter.image}
                          alt={scooter.name}
                          className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>

                      {/* Info & Specs */}
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[11px] font-bold text-[#888888] uppercase tracking-wider">
                            {scooter.brand}
                          </span>
                          <div className="flex items-center gap-1 text-[12px] font-bold text-[#111111]">
                            <Star className="w-3.5 h-3.5 fill-[#FF6B00] text-[#FF6B00]" />
                            <span>{scooter.rating}</span>
                          </div>
                        </div>

                        <h3 
                          onClick={() => onSelectProduct(scooter.id)}
                          className="text-[17px] font-extrabold text-[#111111] tracking-tight hover:text-[#FF6B00] cursor-pointer transition-colors mb-2 truncate"
                        >
                          {scooter.name}
                        </h3>

                        <div className="flex items-center gap-2 mb-4 text-[11px] text-[#666666] font-medium border-t border-b border-[#F0F0ED] py-2">
                          <span className="truncate">{scooter.fuelCapacity || scooter.engineDisplacement}</span>
                          <span>•</span>
                          <span className="truncate">{scooter.mileage}</span>
                        </div>

                        <div className="flex items-center justify-between pt-1">
                          <div>
                            <span className="text-[10px] text-[#888888] block -mb-0.5">Ex-Showroom</span>
                            <span className="text-[18px] font-black text-[#111111] tracking-tight">
                              {scooter.formattedPrice}
                            </span>
                          </div>

                          <button
                            onClick={() => onSelectProduct(scooter.id)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[12px] font-bold text-white bg-[#111111] group-hover:bg-[#FF6B00] rounded-full transition-colors shadow-2xs"
                          >
                            <span>View</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                    </motion.div>
                  );
                })}
              </div>
            ) : (
              <div className="bg-white border border-[#DCDCDC] rounded-2xl p-6 sm:p-12 md:p-16 text-center">
                <h3 className="text-[20px] font-bold text-[#111111] mb-2">No scooters found</h3>
                <p className="text-[14px] text-[#777777] max-w-sm mx-auto mb-6">
                  We couldn't find any models matching your selected filters. Try clearing your filters or search keywords.
                </p>
                <button
                  onClick={resetFilters}
                  className="px-6 py-2.5 text-[13px] font-bold text-white bg-[#111111] hover:bg-[#FF6B00] rounded-full transition-colors"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </main>

        </div>

      </div>
    </div>
  );
}

