import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Upload, 
  CheckCircle2, 
  Sparkles, 
  Image as ImageIcon, 
  MapPin, 
  Tag, 
  Calendar, 
  Gauge, 
  ShieldCheck, 
  Eye, 
  ArrowRight,
  Store
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Seller({ onExploreInventory }) {
  // 4 Steps: 1: Add Scooter, 2: Price & Specs, 3: Photos, 4: Publish
  const [currentStep, setCurrentStep] = useState(1);

  // Form Fields
  const [brand, setBrand] = useState('Honda');
  const [model, setModel] = useState('Activa 6G DLX');
  const [year, setYear] = useState('2023');
  const [kmsDriven, setKmsDriven] = useState('14,500');
  const [price, setPrice] = useState('68,000');
  const [condition, setCondition] = useState('Excellent');
  const [city, setCity] = useState('Bengaluru');
  const [description, setDescription] = useState('Single owner, insurance valid till 2027, showroom serviced with complete service history records.');
  const [uploadedPreview, setUploadedPreview] = useState('/assets/scooters/activa/hero.png');

  // Preview & Published Modal state
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [isPublished, setIsPublished] = useState(false);

  const steps = [
    { number: '01', title: 'Add Scooter', desc: 'Basic details & registration year' },
    { number: '02', title: 'Set Price', desc: 'Condition & fair market valuation' },
    { number: '03', title: 'Add Photos', desc: 'Clear exterior angles & odometer' },
    { number: '04', title: 'Publish', desc: 'Go live to 500k+ active buyers' },
  ];

  const handlePublish = () => {
    setIsPublished(true);
    try {
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 }
      });
    } catch (err) {}
  };

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploadedPreview(URL.createObjectURL(file));
    }
  };

  return (
    <div className="w-full bg-[#F5F5F2] min-h-screen py-8 sm:py-12 px-4 sm:px-6 md:px-10 lg:px-14">
      <div className="max-w-[1440px] mx-auto">
        
        {/* ================= HERO SECTION ================= */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#DCDCDC] text-[#FF6B00] text-[12px] font-bold tracking-wider uppercase mb-4 shadow-2xs">
            <Store className="w-3.5 h-3.5" />
            <span>Direct Marketplace Seller Hub</span>
          </div>

          <h1 className="text-[28px] sm:text-[44px] lg:text-[62px] font-black italic tracking-tighter leading-[0.98] text-[#111111] mb-4">
            <span>SELL YOUR SCOOTY.</span><br />
            <span className="text-[#FF6B00]">REACH MORE BUYERS.</span>
          </h1>

          <p className="text-[15px] sm:text-[16px] text-[#666666] leading-relaxed max-w-xl mx-auto">
            Zero listing fees, verified genuine buyers, doorstep inspection support, and quick payment directly into your bank account.
          </p>
        </div>

        {/* ================= 4-STEP PROGRESS INDICATOR ================= */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4 mb-10 sm:mb-14">
          {steps.map((st, i) => {
            const stepNum = i + 1;
            const isActive = currentStep === stepNum;
            const isCompleted = currentStep > stepNum;

            return (
              <div
                key={st.number}
                onClick={() => setCurrentStep(stepNum)}
                className={`p-3.5 sm:p-5 rounded-2xl border transition-all cursor-pointer ${
                  isActive 
                    ? 'bg-white border-[#111111] shadow-premium' 
                    : isCompleted
                    ? 'bg-white/80 border-[#FF6B00] text-[#111111]'
                    : 'bg-white/60 border-[#DCDCDC] text-[#888888]'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[18px] sm:text-[20px] font-black tracking-wider ${
                    isActive ? 'text-[#FF6B00]' : isCompleted ? 'text-[#28C896]' : 'text-[#999999]'
                  }`}>
                    {st.number}
                  </span>
                  {isCompleted && <CheckCircle2 className="w-4 h-4 text-[#28C896]" />}
                </div>
                <h3 className="text-[13px] sm:text-[15px] font-bold text-[#111111] mb-0.5">{st.title}</h3>
                <p className="text-[11px] sm:text-[12px] text-[#777777] line-clamp-1">{st.desc}</p>
              </div>
            );
          })}
        </div>

        {/* ================= MAIN FORM & LIVE PREVIEW GRID ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* Left Form (8 Cols) */}
          <div className="lg:col-span-7 bg-white border border-[#DCDCDC] rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-10 shadow-premium">
            
            <h2 className="text-[24px] font-black text-[#111111] tracking-tight mb-6">
              Listing Details
            </h2>

            <form onSubmit={(e) => { e.preventDefault(); setShowPreviewModal(true); }} className="space-y-5 text-[13px]">
              
              {/* Brand & Model */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-bold text-[#111111] uppercase tracking-wider block mb-1.5 text-[11px]">
                    Brand
                  </label>
                  <select
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    className="w-full bg-[#F5F5F2] border border-[#DCDCDC] rounded-xl px-3.5 py-3 text-[#111111] font-semibold focus:outline-none focus:border-[#FF6B00]"
                  >
                    <option>Honda</option>
                    <option>TVS</option>
                    <option>Suzuki</option>
                    <option>Ather</option>
                    <option>Ola</option>
                    <option>Bajaj</option>
                    <option>Yamaha</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-[#111111] uppercase tracking-wider block mb-1.5 text-[11px]">
                    Model & Variant
                  </label>
                  <input
                    type="text"
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    required
                    placeholder="e.g. Activa 6G DLX"
                    className="w-full bg-[#F5F5F2] border border-[#DCDCDC] rounded-xl px-3.5 py-2.5 text-[#111111] font-semibold focus:outline-none focus:border-[#FF6B00]"
                  />
                </div>
              </div>

              {/* Year & Kilometers */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-bold text-[#111111] uppercase tracking-wider block mb-1.5 text-[11px]">
                    Registration Year
                  </label>
                  <select
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="w-full bg-[#F5F5F2] border border-[#DCDCDC] rounded-xl px-3.5 py-3 text-[#111111] font-semibold focus:outline-none focus:border-[#FF6B00]"
                  >
                    {['2025', '2024', '2023', '2022', '2021', '2020', '2019', '2018'].map(y => (
                      <option key={y}>{y}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-bold text-[#111111] uppercase tracking-wider block mb-1.5 text-[11px]">
                    Kilometers Driven
                  </label>
                  <input
                    type="text"
                    value={kmsDriven}
                    onChange={(e) => setKmsDriven(e.target.value)}
                    required
                    placeholder="e.g. 14,500 km"
                    className="w-full bg-[#F5F5F2] border border-[#DCDCDC] rounded-xl px-3.5 py-2.5 text-[#111111] font-semibold focus:outline-none focus:border-[#FF6B00]"
                  />
                </div>
              </div>

              {/* Price & Condition */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-bold text-[#111111] uppercase tracking-wider block mb-1.5 text-[11px]">
                    Expected Price (₹)
                  </label>
                  <input
                    type="text"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                    placeholder="e.g. 68000"
                    className="w-full bg-[#F5F5F2] border border-[#DCDCDC] rounded-xl px-3.5 py-2.5 text-[#111111] font-bold text-[15px] focus:outline-none focus:border-[#FF6B00]"
                  />
                </div>

                <div>
                  <label className="font-bold text-[#111111] uppercase tracking-wider block mb-1.5 text-[11px]">
                    Overall Condition
                  </label>
                  <select
                    value={condition}
                    onChange={(e) => setCondition(e.target.value)}
                    className="w-full bg-[#F5F5F2] border border-[#DCDCDC] rounded-xl px-3.5 py-3 text-[#111111] font-semibold focus:outline-none focus:border-[#FF6B00]"
                  >
                    <option>Like New (No Scratches)</option>
                    <option>Excellent</option>
                    <option>Good (Minor Wear)</option>
                    <option>Fair</option>
                  </select>
                </div>
              </div>

              {/* City Location */}
              <div>
                <label className="font-bold text-[#111111] uppercase tracking-wider block mb-1.5 text-[11px]">
                  City / Location
                </label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-[#F5F5F2] border border-[#DCDCDC] rounded-xl px-3.5 py-3 text-[#111111] font-semibold focus:outline-none focus:border-[#FF6B00]"
                >
                  <option>Bengaluru</option>
                  <option>Mumbai</option>
                  <option>New Delhi</option>
                  <option>Hyderabad</option>
                  <option>Pune</option>
                  <option>Chennai</option>
                  <option>Ahmedabad</option>
                </select>
              </div>

              {/* Description */}
              <div>
                <label className="font-bold text-[#111111] uppercase tracking-wider block mb-1.5 text-[11px]">
                  Description & Seller Notes
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Mention service history, tyre condition, reason for selling..."
                  className="w-full bg-[#F5F5F2] border border-[#DCDCDC] rounded-xl p-3.5 text-[#111111] focus:outline-none focus:border-[#FF6B00]"
                />
              </div>

              {/* Photo Upload Zone */}
              <div>
                <label className="font-bold text-[#111111] uppercase tracking-wider block mb-1.5 text-[11px]">
                  Upload Photos
                </label>
                <div className="relative border-2 border-dashed border-[#DCDCDC] hover:border-[#FF6B00] rounded-2xl p-6 text-center bg-[#F5F5F2]/50 transition-colors">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <div className="flex flex-col items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-white border border-[#DCDCDC] flex items-center justify-center text-[#FF6B00] mb-2 shadow-2xs">
                      <Upload className="w-5 h-5" />
                    </div>
                    <span className="text-[13px] font-bold text-[#111111]">
                      Click to upload scooter photos or drag & drop
                    </span>
                    <span className="text-[11px] text-[#888888] mt-0.5">
                      PNG, JPG, WebP up to 10MB (Clear side, front, and odometer shots)
                    </span>
                  </div>
                </div>
              </div>

              {/* Submit / Preview Button */}
              <div className="pt-3">
                <button
                  type="submit"
                  className="w-full py-4 text-[15px] font-bold text-white bg-[#111111] hover:bg-[#FF6B00] rounded-full transition-all duration-300 shadow-md flex items-center justify-center gap-2 active:scale-95"
                >
                  <Eye className="w-4 h-4" />
                  <span>Preview Listing</span>
                </button>
              </div>

            </form>

          </div>

          {/* Right Live Preview Card (5 Cols) */}
          <div className="lg:col-span-5 sticky top-24">
            <span className="text-[12px] font-bold uppercase tracking-wider text-[#888888] block mb-3">
              Live Buyer Preview
            </span>

            <div className="bg-white border border-[#111111] rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-premium">
              
              <div className="flex items-center justify-between mb-3">
                <span className="px-2.5 py-0.5 text-[10px] font-extrabold uppercase bg-[#FF6B00]/10 text-[#FF6B00] rounded-full">
                  Verified Seller Listing
                </span>
                <span className="text-[12px] font-semibold text-[#777777] flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> {city}
                </span>
              </div>

              {/* Image Preview */}
              <div className="h-48 rounded-2xl bg-[#F5F5F2] flex items-center justify-center p-3 mb-4 overflow-hidden">
                <img
                  src={uploadedPreview}
                  alt={model}
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              {/* Details */}
              <span className="text-[11px] font-bold text-[#888888] uppercase tracking-wider block">
                {brand} • {year}
              </span>
              <h3 className="text-[20px] font-black text-[#111111] tracking-tight mb-2">
                {model}
              </h3>

              <div className="flex items-baseline justify-between mb-4 pb-3 border-b border-[#F0F0ED]">
                <div>
                  <span className="text-[10px] text-[#888888] block">Asking Price</span>
                  <span className="text-[26px] font-black text-[#111111] tracking-tight">
                    ₹{price}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-[#888888] block">Odometer</span>
                  <span className="text-[14px] font-bold text-[#444444]">
                    {kmsDriven} km
                  </span>
                </div>
              </div>

              <div className="space-y-1.5 text-[12px] text-[#666666] mb-4">
                <div className="flex justify-between">
                  <span>Condition:</span>
                  <strong className="text-[#111111]">{condition}</strong>
                </div>
                <div className="flex justify-between">
                  <span>RC Status:</span>
                  <strong className="text-[#28C896]">Ready for Transfer</strong>
                </div>
              </div>

              <p className="text-[12px] text-[#777777] italic line-clamp-2 mb-4 bg-[#F5F5F2] p-2.5 rounded-xl">
                "{description}"
              </p>

              <button
                type="button"
                onClick={() => setShowPreviewModal(true)}
                className="w-full py-2.5 text-[13px] font-bold text-[#111111] bg-[#F5F5F2] hover:bg-[#111111] hover:text-white rounded-full transition-colors"
              >
                Inspect Buyer Card
              </button>

            </div>
          </div>

        </div>

      </div>

      {/* Preview & Publish Modal */}
      {showPreviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-[#F5F5F2] border border-[#DCDCDC] rounded-2xl sm:rounded-3xl p-5 sm:p-8 max-w-lg w-full shadow-2xl relative max-h-[90vh] overflow-y-auto">
            
            {!isPublished ? (
              <div>
                <h3 className="text-[24px] font-black text-[#111111] tracking-tight mb-1">
                  Ready to Publish Your Listing?
                </h3>
                <p className="text-[13px] text-[#666666] mb-6">
                  Review your scooter information before making it visible to potential buyers.
                </p>

                <div className="bg-white border border-[#DCDCDC] rounded-2xl p-5 space-y-2 text-[13px] mb-6">
                  <div className="flex justify-between">
                    <span className="text-[#666666]">Vehicle:</span>
                    <strong className="text-[#111111]">{brand} {model} ({year})</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#666666]">Price:</span>
                    <strong className="text-[#FF6B00]">₹{price}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#666666]">Location:</span>
                    <strong className="text-[#111111]">{city}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#666666]">Condition:</span>
                    <strong className="text-[#111111]">{condition}</strong>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setShowPreviewModal(false)}
                    className="flex-1 py-3 text-[14px] font-semibold text-[#666666] bg-white border border-[#DCDCDC] rounded-full"
                  >
                    Edit Details
                  </button>
                  <button
                    onClick={handlePublish}
                    className="flex-1 py-3 text-[14px] font-bold text-white bg-[#FF6B00] hover:bg-[#111111] rounded-full transition-colors shadow-md"
                  >
                    Publish Listing Now
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-6">
                <div className="w-16 h-16 rounded-full bg-[#28C896]/15 text-[#28C896] flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-[26px] font-black text-[#111111] tracking-tight mb-2">
                  LISTING PUBLISHED!
                </h3>
                <p className="text-[14px] text-[#555555] mb-6">
                  Your listing for <strong className="text-[#111111]">{brand} {model}</strong> is now live on Scooty Bazaar. Buyers in {city} can now view your listing and send chat/call inquiries.
                </p>
                <button
                  onClick={() => {
                    setShowPreviewModal(false);
                    setIsPublished(false);
                    onExploreInventory();
                  }}
                  className="px-8 py-3.5 text-[14px] font-bold text-white bg-[#111111] rounded-full hover:bg-[#FF6B00] transition-colors"
                >
                  View Live in Showroom
                </button>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}

