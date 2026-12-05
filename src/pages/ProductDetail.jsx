import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Star, 
  ShieldCheck, 
  Heart, 
  Scale, 
  ArrowRight, 
  FileText, 
  Check, 
  ChevronRight,
  PhoneCall,
  Calendar,
  Zap,
  Gauge,
  Scale as ScaleIcon,
  Fuel,
  Maximize2
} from 'lucide-react';
import { ALL_SCOOTERS } from '../data/scooters';

export default function ProductDetail({ 
  scooterId, 
  onBackToInventory,
  onOpenTestRide,
  onOpenBookNow,
  onCompare,
  wishlist = [],
  toggleWishlist 
}) {
  const scooter = ALL_SCOOTERS.find(s => s.id === scooterId) || ALL_SCOOTERS[0];

  // Active angle view: 'hero', 'left', 'right', 'front', 'rear', 'dashboard'
  const [selectedAngle, setSelectedAngle] = useState('hero');

  // Selected color
  const [selectedColor, setSelectedColor] = useState(scooter.colors[0]?.name || 'Standard');

  // Active Tab
  const [activeTab, setActiveTab] = useState('Overview');

  // On-Road price modal state
  const [showPriceBreakup, setShowPriceBreakup] = useState(false);

  const isWishlisted = wishlist.includes(scooter.id);

  const angles = [
    { id: 'hero', label: 'Hero 3/4' },
    { id: 'left', label: 'Left Side' },
    { id: 'right', label: 'Right Side' },
    { id: 'front', label: 'Front Apron' },
    { id: 'rear', label: 'Rear Cowl' },
    { id: 'dashboard', label: 'TFT Cluster' },
  ];

  const tabs = [
    'Overview',
    'Specifications',
    'Features',
    'Colours',
    'EMI Calculator',
    'Customer Reviews'
  ];

  // Get current displayed image source
  const getCurrentImage = () => {
    if (selectedAngle === 'hero') {
      const colObj = scooter.colors.find(c => c.name === selectedColor);
      return colObj ? colObj.image : scooter.image;
    }
    return scooter.angles[selectedAngle] || scooter.image;
  };

  return (
    <div className="w-full bg-[#F5F5F2] min-h-screen py-6 sm:py-8 px-4 sm:px-6 md:px-10 lg:px-14">
      <div className="max-w-[1440px] mx-auto">
        
        {/* Breadcrumb Navigation */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[12px] font-semibold text-[#777777] mb-6 sm:mb-8">
          <button onClick={onBackToInventory} className="hover:text-[#111111]">
            Scooters
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span>{scooter.brand}</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#111111] font-bold">{scooter.name}</span>
        </div>

        {/* ================= HERO SECTION OF PRODUCT ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-start mb-10 sm:mb-16">
          
          {/* Left: Sticky Image Showcase & Angles */}
          <div className="lg:col-span-7 bg-white border border-[#DCDCDC] rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-10 shadow-premium lg:sticky lg:top-24">
            
            {/* Top Badges & Quick Action Heart */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 text-[11px] font-extrabold uppercase bg-[#F5F5F2] border border-[#E0E0DB] text-[#111111] rounded-full">
                  {scooter.badge || scooter.brand}
                </span>
                <span className="px-3 py-1 text-[11px] font-bold text-[#FF6B00] bg-[#FF6B00]/10 rounded-full">
                  {scooter.fuelType}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => onCompare([scooter.id])}
                  className="p-2 rounded-full bg-[#F5F5F2] text-[#666666] hover:text-[#111111] hover:bg-[#EAEAEA] transition-colors"
                  title="Compare"
                >
                  <Scale className="w-4 h-4" />
                </button>
                <button
                  onClick={() => toggleWishlist(scooter.id)}
                  className="p-2 rounded-full bg-[#F5F5F2] text-[#666666] hover:text-[#FF6B00] transition-colors"
                  title="Wishlist"
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-[#FF6B00] text-[#FF6B00]' : ''}`} />
                </button>
              </div>
            </div>

            {/* Main Stage Image with Angle Transition */}
            <div className="relative h-64 sm:h-80 md:h-96 w-full flex items-center justify-center p-3 sm:p-4 overflow-hidden mb-6">
              <AnimatePresence mode="wait">
                <motion.img
                  key={`${selectedAngle}-${selectedColor}`}
                  src={getCurrentImage()}
                  alt={`${scooter.name} - ${selectedAngle}`}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  className="max-h-full max-w-full object-contain drop-shadow-md"
                />
              </AnimatePresence>
            </div>

            {/* Thumbnail Angle Selector */}
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#888888] block mb-2.5">
                Camera Angles & Views:
              </span>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {angles.map((ang) => {
                  const isActive = selectedAngle === ang.id;
                  const thumbSrc = ang.id === 'hero' ? scooter.image : (scooter.angles[ang.id] || scooter.image);
                  return (
                    <button
                      key={ang.id}
                      onClick={() => setSelectedAngle(ang.id)}
                      className={`p-1.5 rounded-xl border flex flex-col items-center justify-center transition-all duration-200 ${
                        isActive 
                          ? 'border-[#FF6B00] bg-[#FF6B00]/5 ring-1 ring-[#FF6B00]' 
                          : 'border-[#DCDCDC] bg-[#F5F5F2] hover:border-[#111111]'
                      }`}
                    >
                      <div className="w-full h-10 flex items-center justify-center overflow-hidden mb-1">
                        <img
                          src={thumbSrc}
                          alt={ang.label}
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                      <span className={`text-[10px] font-bold truncate w-full text-center ${
                        isActive ? 'text-[#FF6B00]' : 'text-[#666666]'
                      }`}>
                        {ang.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right: Product Details, Pricing, Colors & CTAs */}
          <div className="lg:col-span-5 flex flex-col justify-start space-y-6">
            
            {/* Brand & Title */}
            <div>
              <span className="text-[13px] font-bold text-[#888888] tracking-widest uppercase block mb-1">
                {scooter.brand}
              </span>
              <h1 className="text-[28px] sm:text-[38px] md:text-[46px] font-black italic tracking-tighter leading-[1.0] text-[#111111] mb-2 uppercase">
                {scooter.name}
              </h1>
              <p className="text-[14px] text-[#666666] leading-relaxed">
                {scooter.tagline}
              </p>
            </div>

            {/* Rating Strip */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 border-y border-[#DCDCDC] py-3 text-[12px] sm:text-[13px]">
              <div className="flex items-center gap-1 font-bold text-[#111111]">
                <Star className="w-4 h-4 fill-[#FF6B00] text-[#FF6B00]" />
                <span>{scooter.rating}</span>
              </div>
              <span className="text-[#BBBBBB]">•</span>
              <span className="text-[#666666]">{scooter.reviewsCount} Customer Reviews</span>
              <span className="text-[#BBBBBB]">•</span>
              <span className="text-[#28C896] font-semibold flex items-center gap-1">
                <Check className="w-3.5 h-3.5" /> In Stock for Delivery
              </span>
            </div>

            {/* Pricing Section */}
            <div className="bg-white border border-[#DCDCDC] rounded-2xl p-5 shadow-2xs">
              <span className="text-[11px] font-bold text-[#888888] uppercase tracking-wider block mb-1">
                Ex-Showroom Price
              </span>
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-[32px] sm:text-[36px] font-black text-[#111111] tracking-tight">
                  {scooter.formattedPrice}*
                </span>
                <span className="text-[12px] text-[#888888] font-normal">*State subsidies apply</span>
              </div>

              <div className="flex items-center justify-between text-[12px] pt-2 border-t border-[#F0F0ED]">
                <span className="text-[#666666]">
                  Est. On-Road Price: <strong className="text-[#111111]">₹{scooter.onRoadPrice.toLocaleString('en-IN')}</strong>
                </span>
                <button
                  onClick={() => setShowPriceBreakup(true)}
                  className="font-bold text-[#FF6B00] hover:underline"
                >
                  View Breakup
                </button>
              </div>
            </div>

            {/* Color Selector */}
            <div>
              <span className="text-[12px] font-bold uppercase tracking-wider text-[#111111] block mb-2.5">
                Select Shade: <span className="text-[#FF6B00] normal-case">{selectedColor}</span>
              </span>
              <div className="flex items-center gap-3">
                {scooter.colors.map((c) => {
                  const isSelected = selectedColor === c.name;
                  return (
                    <button
                      key={c.name}
                      onClick={() => {
                        setSelectedColor(c.name);
                        setSelectedAngle('hero');
                      }}
                      className={`relative w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                        isSelected ? 'scale-110 ring-2 ring-[#FF6B00]' : 'hover:scale-105'
                      }`}
                      title={c.name}
                    >
                      <span
                        className="w-7 h-7 rounded-full shadow-inner border border-black/15"
                        style={{ backgroundColor: c.hex }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-2">
              <button
                onClick={() => onOpenTestRide(scooter.id)}
                className="w-full py-4 text-[15px] font-bold text-white bg-[#111111] hover:bg-[#FF6B00] rounded-full transition-all duration-300 shadow-md flex items-center justify-center gap-2 active:scale-95"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Free Test Ride</span>
              </button>

              <button
                onClick={() => onOpenBookNow(scooter.id)}
                className="w-full py-3.5 text-[14px] font-bold text-[#111111] bg-white border border-[#111111] hover:bg-[#111111] hover:text-white rounded-full transition-all duration-300 shadow-2xs flex items-center justify-center gap-2 active:scale-95"
              >
                <span>Reserve Online for ₹999</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Trust Assurances */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 pt-2 text-[12px] text-[#666666]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#FF6B00]" />
                <span>Official Brand Warranty</span>
              </div>
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#FF6B00]" />
                <span>Doorstep RC Transfer</span>
              </div>
            </div>

          </div>

        </div>

        {/* ================= DETAILED INFORMATION TABS ================= */}
        <div className="bg-white border border-[#DCDCDC] rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-10 shadow-premium mb-12 sm:mb-16">
          
          {/* Tab Headers */}
          <div className="flex items-center space-x-6 sm:space-x-8 border-b border-[#DCDCDC] overflow-x-auto no-scrollbar pb-3 mb-8">
            {tabs.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`text-[14px] sm:text-[15px] font-bold tracking-tight whitespace-nowrap transition-colors relative pb-2 ${
                    isActive ? 'text-[#111111]' : 'text-[#777777] hover:text-[#111111]'
                  }`}
                >
                  <span>{tab}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeTabUnderline"
                      className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#FF6B00] rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Tab 1: Overview */}
          {activeTab === 'Overview' && (
            <div className="space-y-6">
              <h3 className="text-[22px] font-black text-[#111111] tracking-tight">
                Model Overview
              </h3>
              <p className="text-[15px] text-[#555555] leading-relaxed max-w-4xl">
                {scooter.overview}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[#F0F0ED]">
                <div className="p-4 rounded-xl bg-[#F5F5F2]">
                  <span className="text-[11px] font-bold text-[#888888] uppercase block mb-1">Power / Engine</span>
                  <span className="text-[17px] font-extrabold text-[#111111]">{scooter.power}</span>
                </div>
                <div className="p-4 rounded-xl bg-[#F5F5F2]">
                  <span className="text-[11px] font-bold text-[#888888] uppercase block mb-1">Range / Mileage</span>
                  <span className="text-[17px] font-extrabold text-[#111111]">{scooter.mileage}</span>
                </div>
                <div className="p-4 rounded-xl bg-[#F5F5F2]">
                  <span className="text-[11px] font-bold text-[#888888] uppercase block mb-1">Fuel / Battery</span>
                  <span className="text-[17px] font-extrabold text-[#111111]">{scooter.fuelCapacity}</span>
                </div>
                <div className="p-4 rounded-xl bg-[#F5F5F2]">
                  <span className="text-[11px] font-bold text-[#888888] uppercase block mb-1">Kerb Weight</span>
                  <span className="text-[17px] font-extrabold text-[#111111]">{scooter.kerbWeight}</span>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Specifications */}
          {activeTab === 'Specifications' && (
            <div className="space-y-4">
              <h3 className="text-[22px] font-black text-[#111111] tracking-tight mb-4">
                Full Technical Specifications
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { label: 'Power Output', value: scooter.power },
                  { label: 'Torque', value: scooter.torque },
                  { label: 'Top Speed', value: scooter.topSpeed },
                  { label: 'Displacement / Motor', value: scooter.engineDisplacement },
                  { label: 'Fuel / Battery Capacity', value: scooter.fuelCapacity },
                  { label: 'Certified Mileage / Range', value: scooter.mileage },
                  { label: 'Kerb Weight', value: scooter.kerbWeight },
                  { label: 'Braking System', value: scooter.brakes },
                  { label: 'Underseat Storage (Boot)', value: scooter.bootSpace },
                  { label: 'Manufacturer Warranty', value: scooter.warranty },
                  { label: 'Refuel / Charging Time', value: scooter.chargingTime },
                ].map((spec, i) => (
                  <div key={i} className="flex justify-between py-3 border-b border-[#F0F0ED] text-[14px]">
                    <span className="text-[#666666] font-medium">{spec.label}</span>
                    <span className="font-bold text-[#111111] text-right">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 3: Features */}
          {activeTab === 'Features' && (
            <div className="space-y-4">
              <h3 className="text-[22px] font-black text-[#111111] tracking-tight mb-4">
                Key Highlights & Smart Features
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {scooter.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-[#F5F5F2] border border-[#EAEAE5]">
                    <div className="w-5 h-5 rounded-full bg-[#FF6B00] text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-[14px] font-bold text-[#111111]">{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 4: Colours */}
          {activeTab === 'Colours' && (
            <div className="space-y-6">
              <h3 className="text-[22px] font-black text-[#111111] tracking-tight mb-2">
                Available Factory Colorways
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {scooter.colors.map((c) => (
                  <div 
                    key={c.name}
                    onClick={() => {
                      setSelectedColor(c.name);
                      setSelectedAngle('hero');
                    }}
                    className={`p-4 rounded-2xl border text-center cursor-pointer transition-all ${
                      selectedColor === c.name 
                        ? 'border-[#FF6B00] bg-[#FF6B00]/5 shadow-sm' 
                        : 'border-[#DCDCDC] bg-[#F5F5F2] hover:border-[#111111]'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-full mx-auto mb-3 shadow-md border-2 border-white" style={{ backgroundColor: c.hex }} />
                    <h4 className="text-[14px] font-bold text-[#111111]">{c.name}</h4>
                    <span className="text-[11px] text-[#777777] block mt-0.5">Official Factory Paint</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 5: EMI Calculator */}
          {activeTab === 'EMI Calculator' && (
            <div className="space-y-4">
              <h3 className="text-[22px] font-black text-[#111111] tracking-tight">
                Financing & Monthly EMI Breakdown
              </h3>
              <div className="p-6 rounded-2xl bg-[#F5F5F2] border border-[#DCDCDC] flex flex-col sm:flex-row items-center justify-between gap-6">
                <div>
                  <span className="text-[12px] font-bold text-[#888888] uppercase block">Starting EMI for this scooter</span>
                  <span className="text-[36px] font-black text-[#111111]">
                    ₹{Math.round((scooter.price * 0.8 * 0.032)).toLocaleString('en-IN')}/mo
                  </span>
                  <p className="text-[12px] text-[#666666] mt-1">Based on 20% down payment and 36-month tenure at 9.5% p.a.</p>
                </div>
                <button
                  onClick={() => onOpenTestRide(scooter.id)}
                  className="px-6 py-3 text-[14px] font-bold text-white bg-[#111111] hover:bg-[#FF6B00] rounded-full transition-colors whitespace-nowrap"
                >
                  Apply for Loan Offer
                </button>
              </div>
            </div>
          )}

          {/* Tab 6: Customer Reviews */}
          {activeTab === 'Customer Reviews' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-[22px] font-black text-[#111111] tracking-tight">
                    Verified Owner Reviews ({scooter.reviewsCount})
                  </h3>
                  <div className="flex items-center gap-1.5 text-[14px] font-bold text-[#111111] mt-1">
                    <Star className="w-4 h-4 fill-[#FF6B00] text-[#FF6B00]" />
                    <span>{scooter.rating} out of 5.0</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {[
                  { user: 'Vikram Sethi', city: 'Bengaluru', rating: 5, date: '2 weeks ago', text: `Incredible performance and butter smooth pickup. The ergonomics are spot on and real world mileage/range matches the claims!` },
                  { user: 'Pooja Deshmukh', city: 'Pune', rating: 5, date: '1 month ago', text: `Super convenient for daily office commute. Huge storage space easily fits my full face helmet and laptop bag.` },
                  { user: 'Anand R.', city: 'Chennai', rating: 4, date: '2 months ago', text: `Great build quality and very low running cost. Dealer delivery experience was quick and hassle-free.` },
                ].map((rev, i) => (
                  <div key={i} className="p-4 rounded-xl bg-[#F5F5F2] border border-[#EAEAE5]">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <strong className="text-[14px] text-[#111111]">{rev.user}</strong>
                        <span className="text-[12px] text-[#888888]">• {rev.city}</span>
                      </div>
                      <span className="text-[11px] text-[#999999]">{rev.date}</span>
                    </div>
                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(rev.rating)].map((_, s) => (
                        <Star key={s} className="w-3.5 h-3.5 fill-[#FF6B00] text-[#FF6B00]" />
                      ))}
                    </div>
                    <p className="text-[13px] text-[#555555] leading-relaxed">{rev.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>

      {/* On-Road Price Breakdown Modal */}
      {showPriceBreakup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-[#F5F5F2] border border-[#DCDCDC] rounded-2xl p-6 sm:p-8 max-w-md w-full shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[20px] font-black text-[#111111]">On-Road Price Breakdown</h3>
              <button onClick={() => setShowPriceBreakup(false)} className="p-1 text-[#888888] hover:text-[#111111]">
                ✕
              </button>
            </div>
            <div className="space-y-3 text-[13px] mb-6">
              <div className="flex justify-between text-[#666666]">
                <span>Ex-Showroom Price</span>
                <span className="font-bold text-[#111111]">₹{scooter.price.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-[#666666]">
                <span>RTO Registration & Road Tax</span>
                <span className="font-bold text-[#111111]">₹{Math.round(scooter.price * 0.09).toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-[#666666]">
                <span>5-Year Comprehensive Insurance</span>
                <span className="font-bold text-[#111111]">₹{Math.round(scooter.price * 0.045).toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-[#666666]">
                <span>State Road Safety Cess</span>
                <span className="font-bold text-[#111111]">₹1,250</span>
              </div>
              <div className="flex justify-between text-[#111111] font-black text-[16px] border-t border-[#DCDCDC] pt-3">
                <span>Total On-Road Estimate</span>
                <span className="text-[#FF6B00]">₹{scooter.onRoadPrice.toLocaleString('en-IN')}</span>
              </div>
            </div>
            <button
              onClick={() => setShowPriceBreakup(false)}
              className="w-full py-3 text-[14px] font-bold text-white bg-[#111111] rounded-full"
            >
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

