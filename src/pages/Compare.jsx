import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Plus, X, ArrowRight, Star, Sparkles } from 'lucide-react';
import { ALL_SCOOTERS } from '../data/scooters';

export default function Compare({ 
  preselectedIds = [], 
  onSelectProduct,
  onOpenTestRide 
}) {
  // Default to 2 scooters if none provided
  const [selectedIds, setSelectedIds] = useState(() => {
    if (preselectedIds.length >= 2) return preselectedIds.slice(0, 3);
    if (preselectedIds.length === 1) {
      const other = ALL_SCOOTERS.find(s => s.id !== preselectedIds[0]);
      return [preselectedIds[0], other ? other.id : ALL_SCOOTERS[1].id];
    }
    return [ALL_SCOOTERS[0].id, ALL_SCOOTERS[1].id];
  });

  const selectedScooters = selectedIds.map(id => ALL_SCOOTERS.find(s => s.id === id) || ALL_SCOOTERS[0]);

  const handleSwapScooter = (index, newId) => {
    setSelectedIds(prev => {
      const copy = [...prev];
      copy[index] = newId;
      return copy;
    });
  };

  const handleRemoveScooter = (index) => {
    if (selectedIds.length <= 2) return; // Keep at least 2
    setSelectedIds(prev => prev.filter((_, i) => i !== index));
  };

  const handleAddScooter = () => {
    if (selectedIds.length >= 3) return;
    const remaining = ALL_SCOOTERS.find(s => !selectedIds.includes(s.id));
    if (remaining) {
      setSelectedIds(prev => [...prev, remaining.id]);
    }
  };

  const specRows = [
    { label: 'Ex-Showroom Price', key: 'formattedPrice', isHighlight: true },
    { label: 'Fuel / Energy Type', key: 'fuelType' },
    { label: 'Engine / Peak Motor', key: 'power' },
    { label: 'Max Torque', key: 'torque' },
    { label: 'Claimed Mileage / Range', key: 'mileage', isHighlight: true },
    { label: 'Top Speed', key: 'topSpeed' },
    { label: 'Kerb Weight', key: 'kerbWeight' },
    { label: 'Fuel / Battery Capacity', key: 'fuelCapacity' },
    { label: 'Braking System', key: 'brakes' },
    { label: 'Underseat Storage (Boot)', key: 'bootSpace' },
    { label: 'Warranty Coverage', key: 'warranty' },
    { label: 'Customer Rating', render: (s) => `${s.rating} ★ (${s.reviewsCount} reviews)` },
  ];

  return (
    <div className="w-full bg-[#F5F5F2] min-h-screen py-8 sm:py-10 px-4 sm:px-6 md:px-10 lg:px-14">
      <div className="max-w-[1440px] mx-auto">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-4">
          <div>
            <span className="text-[12px] font-bold tracking-[0.2em] text-[#FF6B00] uppercase block mb-1">
              SPECIFICATION MATRIX
            </span>
            <h1 className="text-[28px] sm:text-[36px] md:text-[44px] font-black tracking-tight text-[#111111] uppercase">
              COMPARE SCOOTERS
            </h1>
            <p className="text-[14px] text-[#666666] mt-1">
              Side-by-side head-to-head comparison to help you choose the best ride for your lifestyle.
            </p>
          </div>

          {selectedIds.length < 3 && (
            <button
              onClick={handleAddScooter}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-bold text-[#111111] bg-white border border-[#DCDCDC] hover:border-[#111111] rounded-full transition-all shadow-2xs self-start sm:self-auto"
            >
              <Plus className="w-4 h-4 text-[#FF6B00]" />
              <span>Add 3rd Scooter</span>
            </button>
          )}
        </div>

        {/* Main Comparison Matrix Container */}
        <div className="bg-white border border-[#DCDCDC] rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-10 shadow-premium overflow-x-auto">
          
          <table className="w-full text-left border-collapse min-w-[700px]">
            
            {/* Table Header: Scooter Cards & Selectors */}
            <thead>
              <tr className="border-b border-[#DCDCDC]">
                <th className="py-6 pr-6 w-1/4 align-top">
                  <span className="text-[13px] font-bold text-[#888888] uppercase tracking-wider block mb-1">
                    Comparing
                  </span>
                  <span className="text-[20px] font-black text-[#111111] tracking-tight">
                    {selectedScooters.length} Models
                  </span>
                </th>

                {selectedScooters.map((scooter, index) => (
                  <th key={index} className="py-6 px-4 w-1/3 align-top text-center">
                    <div className="relative flex flex-col items-center">
                      
                      {/* Remove Button if 3 models */}
                      {selectedScooters.length > 2 && (
                        <button
                          onClick={() => handleRemoveScooter(index)}
                          className="absolute -top-2 right-0 p-1 rounded-full text-[#999999] hover:text-red-500 hover:bg-[#F5F5F2]"
                          title="Remove model"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}

                      {/* Scooter Model Swap Dropdown */}
                      <select
                        value={scooter.id}
                        onChange={(e) => handleSwapScooter(index, e.target.value)}
                        className="mb-4 bg-[#F5F5F2] border border-[#DCDCDC] text-[13px] font-bold text-[#111111] rounded-xl px-3 py-1.5 focus:outline-none focus:border-[#FF6B00] max-w-[220px]"
                      >
                        {ALL_SCOOTERS.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.brand} {s.name}
                          </option>
                        ))}
                      </select>

                      {/* Scooter Image */}
                      <div 
                        onClick={() => onSelectProduct(scooter.id)}
                        className="h-36 sm:h-44 w-full flex items-center justify-center p-2 cursor-pointer mb-3"
                      >
                        <img
                          src={scooter.image}
                          alt={scooter.name}
                          className="max-h-full max-w-full object-contain transition-transform duration-300 hover:scale-105"
                        />
                      </div>

                      <h3 
                        onClick={() => onSelectProduct(scooter.id)}
                        className="text-[17px] font-extrabold text-[#111111] hover:text-[#FF6B00] cursor-pointer mb-1"
                      >
                        {scooter.name}
                      </h3>

                      <span className="text-[19px] font-black text-[#111111] mb-3">
                        {scooter.formattedPrice}
                      </span>

                      {/* Test Ride Action */}
                      <button
                        onClick={() => onOpenTestRide(scooter.id)}
                        className="px-4 py-1.5 text-[12px] font-bold text-white bg-[#111111] hover:bg-[#FF6B00] rounded-full transition-colors shadow-2xs"
                      >
                        Book Test Ride
                      </button>

                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            {/* Table Body: Specs Rows */}
            <tbody className="divide-y divide-[#F0F0ED] text-[13px] sm:text-[14px]">
              {specRows.map((row, idx) => (
                <tr key={idx} className="hover:bg-[#FAFAF8] transition-colors">
                  <td className="py-4 pr-6 font-bold text-[#444444]">
                    {row.label}
                  </td>
                  {selectedScooters.map((scooter, sIdx) => {
                    const value = row.render ? row.render(scooter) : scooter[row.key];
                    return (
                      <td key={sIdx} className="py-4 px-4 text-center font-semibold text-[#111111]">
                        {row.isHighlight ? (
                          <span className="inline-block px-3 py-1 rounded-full bg-[#FF6B00]/10 text-[#FF6B00] font-bold">
                            {value}
                          </span>
                        ) : (
                          <span>{value}</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>

          </table>

        </div>

        <p className="text-center text-[12px] text-[#888888] mt-3 md:hidden">
          ← Swipe horizontally to view full matrix →
        </p>

      </div>
    </div>
  );
}

