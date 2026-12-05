import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ArrowRight, Star } from 'lucide-react';
import { ALL_SCOOTERS } from '../../data/scooters';

export default function SearchModal({ isOpen, onClose, onSelectScooter }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const results = ALL_SCOOTERS.filter(s => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      s.name.toLowerCase().includes(q) ||
      s.brand.toLowerCase().includes(q) ||
      s.fuelType.toLowerCase().includes(q) ||
      s.category.toLowerCase().includes(q)
    );
  }).slice(0, 5);

  const quickSearches = ['Ather 450X', 'Activa 110', 'Electric', 'High Mileage', 'Jupiter'];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-12 sm:pt-20 px-3 sm:px-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-[#F5F5F2] border border-[#DCDCDC] rounded-2xl shadow-2xl overflow-hidden">
        
        {/* Search Bar Input */}
        <div className="relative border-b border-[#DCDCDC] flex items-center px-3.5 sm:px-5 py-3 sm:py-4 bg-white">
          <Search className="w-5 h-5 text-[#888888] mr-2.5 sm:mr-3 flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search by scooter name, brand, or category..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full text-[14px] sm:text-[16px] font-medium text-[#111111] placeholder:text-[#999999] focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-[#888888] hover:text-[#111111] mr-1.5 sm:mr-2"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="text-[11px] sm:text-[12px] font-bold text-[#666666] hover:text-[#111111] px-2 py-1 bg-[#F5F5F2] rounded-md flex-shrink-0"
          >
            ESC
          </button>
        </div>

        {/* Quick Suggestion Pills */}
        <div className="px-3.5 sm:px-5 py-2.5 sm:py-3 border-b border-[#E6E6E1] bg-[#FAFAF8] flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar text-[12px]">
          <span className="font-semibold text-[#888888] whitespace-nowrap">Trending:</span>
          {quickSearches.map((tag) => (
            <button
              key={tag}
              onClick={() => setQuery(tag)}
              className="px-2.5 py-1 rounded-full bg-white border border-[#DCDCDC] text-[#444444] hover:border-[#111111] hover:text-[#111111] whitespace-nowrap transition-colors flex-shrink-0"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="max-h-[380px] overflow-y-auto p-2.5 sm:p-3 space-y-2">
          {results.length > 0 ? (
            results.map((scooter) => (
              <div
                key={scooter.id}
                onClick={() => {
                  onSelectScooter(scooter.id);
                  onClose();
                }}
                className="group flex items-center justify-between p-2.5 sm:p-3 rounded-xl bg-white hover:bg-[#111111] border border-[#EBEBEB] hover:border-[#111111] transition-all duration-200 cursor-pointer shadow-2xs gap-2"
              >
                <div className="flex items-center gap-2.5 sm:gap-4 min-w-0">
                  <div className="w-14 sm:w-16 h-11 sm:h-12 flex items-center justify-center p-1 bg-[#F5F5F2] rounded-lg group-hover:bg-white/10 flex-shrink-0">
                    <img
                      src={scooter.image}
                      alt={scooter.name}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 sm:gap-2">
                      <span className="text-[10px] sm:text-[11px] font-bold text-[#FF6B00] uppercase tracking-wider">
                        {scooter.brand}
                      </span>
                      <span className="text-[10px] sm:text-[11px] text-[#888888] group-hover:text-white/60">
                        • {scooter.fuelType}
                      </span>
                    </div>
                    <h4 className="text-[13px] sm:text-[15px] font-extrabold text-[#111111] group-hover:text-white truncate">
                      {scooter.name}
                    </h4>
                  </div>
                </div>

                <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
                  <div className="text-right">
                    <span className="text-[13px] sm:text-[14px] font-black text-[#111111] group-hover:text-white block">
                      {scooter.formattedPrice}
                    </span>
                    <span className="text-[10px] sm:text-[11px] text-[#777777] group-hover:text-white/60">
                      {scooter.mileage}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#888888] group-hover:text-white group-hover:translate-x-1 transition-transform hidden sm:block" />
                </div>
              </div>
            ))
          ) : (
            <div className="py-10 text-center text-[#888888] text-[14px]">
              No scooters found matching "<strong className="text-[#111111]">{query}</strong>". Try another keyword.
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

