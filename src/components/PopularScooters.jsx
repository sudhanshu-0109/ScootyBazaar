import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Heart, Scale, ArrowRight, ArrowUpRight } from 'lucide-react';
import { ALL_SCOOTERS } from '../data/scooters';

export default function PopularScooters({ 
  onViewAll, 
  onSelectProduct, 
  wishlist = [], 
  toggleWishlist,
  compareList = [],
  toggleCompare 
}) {
  const [activeFilter, setActiveFilter] = useState('All');
  const filters = ['All', 'Petrol', 'Electric'];

  const filteredScooters = ALL_SCOOTERS.filter(scooter => {
    if (activeFilter === 'Petrol') return scooter.fuelType === 'Petrol';
    if (activeFilter === 'Electric') return scooter.fuelType === 'Electric';
    return true;
  }).slice(0, 6);

  return (
    <section className="w-full bg-[#F5F5F2] py-12 md:py-20 px-4 sm:px-6 md:px-10 lg:px-14 border-b border-[#DCDCDC]/60">
      <div className="max-w-[1440px] mx-auto">
        
        {/* Header: Title, Category Pills & "View All" */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 md:mb-12 gap-4 sm:gap-6">
          <div>
            <span className="text-[12px] font-bold tracking-[0.2em] text-[#777777] uppercase block mb-1">
              MOST IN-DEMAND
            </span>
            <h2 className="text-[32px] sm:text-[40px] font-black tracking-tight text-[#111111] uppercase">
              POPULAR SCOOTERS
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            {/* Filter Tabs */}
            <div className="inline-flex p-1 bg-white border border-[#DCDCDC] rounded-full">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-all duration-200 ${
                    activeFilter === f 
                      ? 'bg-[#111111] text-white' 
                      : 'text-[#666666] hover:text-[#111111]'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            {/* View All Button */}
            <button
              onClick={onViewAll}
              className="group hidden sm:inline-flex items-center gap-2 text-[14px] font-bold text-[#111111] hover:text-[#FF6B00] transition-colors duration-200"
            >
              <span>View All Scooters</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredScooters.map((scooter, index) => {
            const isWishlisted = wishlist.includes(scooter.id);
            const isCompared = compareList.includes(scooter.id);

            return (
              <motion.div
                key={scooter.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group relative bg-white border border-[#DCDCDC] hover:border-[#111111] rounded-xl p-5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 shadow-2xs hover:shadow-premium"
              >
                {/* Top Badges & Quick Action Icons */}
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-0.5 text-[10px] font-extrabold tracking-wider uppercase bg-[#F5F5F2] border border-[#E0E0DB] text-[#333333] rounded-md">
                    {scooter.badge || scooter.brand}
                  </span>

                  <div className="flex items-center gap-1.5">
                    {/* Compare Quick Toggle */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleCompare(scooter.id);
                      }}
                      title={isCompared ? "Remove from comparison" : "Compare this scooter"}
                      className={`p-1.5 rounded-full transition-all duration-200 ${
                        isCompared 
                          ? 'bg-[#111111] text-white' 
                          : 'bg-[#F5F5F2] text-[#666666] hover:text-[#111111] hover:bg-white'
                      }`}
                    >
                      <Scale className="w-3.5 h-3.5" />
                    </button>

                    {/* Wishlist Quick Toggle */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleWishlist(scooter.id);
                      }}
                      title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                      className="p-1.5 rounded-full bg-[#F5F5F2] text-[#666666] hover:text-[#FF6B00] hover:bg-white transition-all duration-200"
                    >
                      <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-[#FF6B00] text-[#FF6B00]' : ''}`} />
                    </button>
                  </div>
                </div>

                {/* Scooter Image with Realistic Hover Movement */}
                <div 
                  onClick={() => onSelectProduct(scooter.id)}
                  className="relative cursor-pointer h-44 sm:h-48 flex items-center justify-center p-2 mb-4"
                >
                  <img
                    src={scooter.image}
                    alt={scooter.name}
                    className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105 group-hover:-translate-y-1"
                  />
                </div>

                {/* Info Container */}
                <div>
                  {/* Brand & Rating */}
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[12px] font-semibold text-[#888888] tracking-wider uppercase">
                      {scooter.brand}
                    </span>
                    <div className="flex items-center gap-1 text-[12px] font-bold text-[#111111]">
                      <Star className="w-3.5 h-3.5 fill-[#FF6B00] text-[#FF6B00]" />
                      <span>{scooter.rating}</span>
                      <span className="text-[#999999] font-normal text-[11px]">({scooter.reviewsCount})</span>
                    </div>
                  </div>

                  {/* Scooter Name */}
                  <h3 
                    onClick={() => onSelectProduct(scooter.id)}
                    className="text-[17px] font-extrabold text-[#111111] tracking-tight hover:text-[#FF6B00] cursor-pointer transition-colors duration-200 mb-2 truncate"
                  >
                    {scooter.name}
                  </h3>

                  {/* Quick Specs Strip (Displacement & Mileage) */}
                  <div className="flex items-center gap-2 mb-4 text-[11px] text-[#666666] font-medium border-t border-b border-[#F0F0ED] py-2">
                    <span className="truncate">{scooter.fuelCapacity || scooter.engineDisplacement}</span>
                    <span>•</span>
                    <span className="truncate">{scooter.mileage}</span>
                  </div>

                  {/* Price & CTA Button */}
                  <div className="flex items-center justify-between pt-1">
                    <div>
                      <span className="text-[11px] text-[#888888] block -mb-0.5">Ex-Showroom</span>
                      <span className="text-[18px] font-black text-[#111111] tracking-tight">
                        {scooter.formattedPrice}
                      </span>
                    </div>

                    <button
                      onClick={() => onSelectProduct(scooter.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[12px] font-bold text-white bg-[#111111] group-hover:bg-[#FF6B00] rounded-full transition-colors duration-200 shadow-2xs active:scale-95"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

        {/* Mobile View All button */}
        <div className="sm:hidden mt-8 text-center">
          <button
            onClick={onViewAll}
            className="w-full py-3 text-[14px] font-bold text-[#111111] bg-white border border-[#111111] rounded-full"
          >
            View All Scooters →
          </button>
        </div>

      </div>
    </section>
  );
}

