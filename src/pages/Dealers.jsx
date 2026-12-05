import React, { useState } from 'react';
import { MapPin, Phone, Clock, Star, ShieldCheck, ArrowRight, Calendar } from 'lucide-react';
import { DEALERS } from '../data/scooters';

export default function Dealers({ onBookTestRide }) {
  const [selectedCity, setSelectedCity] = useState('All');
  const cities = ['All', 'Bengaluru', 'Mumbai', 'New Delhi', 'Hyderabad'];

  const filteredDealers = DEALERS.filter(d => {
    if (selectedCity === 'All') return true;
    return d.city === selectedCity;
  });

  return (
    <div className="w-full bg-[#F5F5F2] min-h-screen py-8 sm:py-10 px-4 sm:px-6 md:px-10 lg:px-14">
      <div className="max-w-[1440px] mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-10 gap-4 sm:gap-6">
          <div>
            <span className="text-[12px] font-bold tracking-[0.2em] text-[#FF6B00] uppercase block mb-1">
              AUTHORIZED NETWORK
            </span>
            <h1 className="text-[26px] sm:text-[36px] md:text-[44px] font-black tracking-tight text-[#111111] uppercase">
              SHOWROOM & DEALER LOCATOR
            </h1>
            <p className="text-[14px] text-[#666666] mt-1">
              Visit our state-of-the-art experience centers to test ride every model, compare variants, and complete instant paperless delivery.
            </p>
          </div>

          {/* City Filter Pills */}
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar max-w-full p-1 bg-white border border-[#DCDCDC] rounded-full flex-shrink-0">
            {cities.map((city) => (
              <button
                key={city}
                onClick={() => setSelectedCity(city)}
                className={`px-3 sm:px-4 py-1.5 rounded-full text-[12px] sm:text-[13px] font-bold transition-all whitespace-nowrap flex-shrink-0 ${
                  selectedCity === city 
                    ? 'bg-[#111111] text-white' 
                    : 'text-[#666666] hover:text-[#111111]'
                }`}
              >
                {city}
              </button>
            ))}
          </div>
        </div>

        {/* Dealers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {filteredDealers.map((dealer) => (
            <div 
              key={dealer.id}
              className="bg-white border border-[#DCDCDC] hover:border-[#111111] rounded-2xl sm:rounded-3xl p-5 sm:p-7 shadow-premium flex flex-col justify-between transition-all duration-300 hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 rounded-full text-[11px] font-extrabold uppercase bg-[#FF6B00]/10 text-[#FF6B00]">
                    {dealer.city} Flagship Hub
                  </span>
                  <div className="flex items-center gap-1 text-[13px] font-bold text-[#111111]">
                    <Star className="w-4 h-4 fill-[#FF6B00] text-[#FF6B00]" />
                    <span>{dealer.rating}</span>
                  </div>
                </div>

                <h3 className="text-[20px] font-black text-[#111111] tracking-tight mb-3">
                  {dealer.name}
                </h3>

                <div className="space-y-2.5 text-[13px] text-[#555555] mb-6">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#FF6B00] mt-0.5 flex-shrink-0" />
                    <span>{dealer.address}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-[#FF6B00] flex-shrink-0" />
                    <span className="font-semibold text-[#111111]">{dealer.phone}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-[#FF6B00] flex-shrink-0" />
                    <span>{dealer.timing}</span>
                  </div>
                </div>

                {/* Available Brands Tag List */}
                <div className="mb-6">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#888888] block mb-2">
                    Authorized Brand Showrooms:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {dealer.brands.map((b) => (
                      <span key={b} className="px-2.5 py-1 bg-[#F5F5F2] border border-[#E0E0DB] rounded-lg text-[11px] font-bold text-[#333333]">
                        {b}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-[#F0F0ED] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 sm:gap-3">
                <button
                  onClick={() => onBookTestRide()}
                  className="flex-1 py-3 text-[13px] font-bold text-white bg-[#111111] hover:bg-[#FF6B00] rounded-full transition-colors flex items-center justify-center gap-2 shadow-2xs"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Test Ride Here</span>
                </button>

                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(dealer.name + ' ' + dealer.address)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-3 text-[13px] font-bold text-[#111111] bg-[#F5F5F2] hover:bg-[#EAEAE5] rounded-full transition-colors text-center"
                >
                  Directions
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

