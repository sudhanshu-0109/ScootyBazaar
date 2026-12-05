import React, { useState } from 'react';
import { X, CheckCircle2, ShieldCheck, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { ALL_SCOOTERS, DEALERS } from '../../data/scooters';

export default function BookNowModal({ isOpen, onClose, defaultScooterId }) {
  const [selectedScooterId, setSelectedScooterId] = useState(defaultScooterId || ALL_SCOOTERS[0].id);
  const currentScooter = ALL_SCOOTERS.find(s => s.id === selectedScooterId) || ALL_SCOOTERS[0];
  
  const [selectedColor, setSelectedColor] = useState(currentScooter.colors[0]?.name || 'Standard');
  const [selectedDealer, setSelectedDealer] = useState(DEALERS[0].id);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Bengaluru');
  const [confirmed, setConfirmed] = useState(false);

  if (!isOpen) return null;

  const handleBooking = (e) => {
    e.preventDefault();
    setConfirmed(true);
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err) {}
  };

  const handleClose = () => {
    setConfirmed(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-[#F5F5F2] border border-[#DCDCDC] rounded-2xl p-4 sm:p-6 lg:p-8 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
        
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 sm:top-5 sm:right-5 p-2 rounded-full text-[#777777] hover:text-[#111111] hover:bg-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!confirmed ? (
          <div>
            <div className="mb-5 sm:mb-6 pr-6">
              <span className="text-[11px] font-bold tracking-[0.2em] text-[#FF6B00] uppercase block mb-1">
                ONLINE RESERVATION
              </span>
              <h3 className="text-[22px] sm:text-[26px] font-black text-[#111111] tracking-tight">
                BOOK YOUR SCOOTER
              </h3>
              <p className="text-[13px] text-[#666666] mt-1">
                Lock your order with a 100% refundable token of ₹999.
              </p>
            </div>

            <form onSubmit={handleBooking} className="space-y-4 text-[13px]">
              
              {/* Scooter Select */}
              <div>
                <label className="font-bold text-[#111111] uppercase tracking-wider block mb-1.5 text-[11px]">
                  Vehicle Model
                </label>
                <select
                  value={selectedScooterId}
                  onChange={(e) => {
                    setSelectedScooterId(e.target.value);
                    const sc = ALL_SCOOTERS.find(s => s.id === e.target.value);
                    if (sc && sc.colors.length > 0) setSelectedColor(sc.colors[0].name);
                  }}
                  className="w-full bg-white border border-[#DCDCDC] rounded-xl px-3.5 py-2.5 text-[#111111] font-semibold focus:outline-none focus:border-[#FF6B00]"
                >
                  {ALL_SCOOTERS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} — {s.formattedPrice}
                    </option>
                  ))}
                </select>
              </div>

              {/* Color Swatches */}
              <div>
                <label className="font-bold text-[#111111] uppercase tracking-wider block mb-1.5 text-[11px]">
                  Color: <span className="text-[#FF6B00] normal-case">{selectedColor}</span>
                </label>
                <div className="flex items-center gap-3">
                  {currentScooter.colors.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setSelectedColor(c.name)}
                      className={`w-7 h-7 rounded-full flex items-center justify-center border-2 transition-all ${
                        selectedColor === c.name ? 'border-[#FF6B00] scale-110' : 'border-transparent'
                      }`}
                    >
                      <span className="w-5 h-5 rounded-full border border-black/15" style={{ backgroundColor: c.hex }} />
                    </button>
                  ))}
                </div>
              </div>

              {/* Delivery Showroom */}
              <div>
                <label className="font-bold text-[#111111] uppercase tracking-wider block mb-1.5 text-[11px]">
                  Delivery Showroom Hub
                </label>
                <select
                  value={selectedDealer}
                  onChange={(e) => setSelectedDealer(e.target.value)}
                  className="w-full bg-white border border-[#DCDCDC] rounded-xl px-3.5 py-2.5 text-[#111111] font-semibold focus:outline-none focus:border-[#FF6B00]"
                >
                  {DEALERS.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.city} — {d.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Buyer Contact */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-[#111111] uppercase tracking-wider block mb-1.5 text-[11px]">
                    Buyer Name
                  </label>
                  <input
                    type="text"
                    placeholder="Full legal name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full bg-white border border-[#DCDCDC] rounded-xl px-3.5 py-2 text-[#111111] focus:outline-none focus:border-[#FF6B00]"
                  />
                </div>
                <div>
                  <label className="font-bold text-[#111111] uppercase tracking-wider block mb-1.5 text-[11px]">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    placeholder="10-digit number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="w-full bg-white border border-[#DCDCDC] rounded-xl px-3.5 py-2 text-[#111111] focus:outline-none focus:border-[#FF6B00]"
                  />
                </div>
              </div>

              {/* Price Summary Strip */}
              <div className="bg-white border border-[#DCDCDC] rounded-xl p-3.5 space-y-1.5 text-[12px]">
                <div className="flex justify-between text-[#666666]">
                  <span>Vehicle Price (Ex-Showroom):</span>
                  <span className="font-bold text-[#111111]">{currentScooter.formattedPrice}</span>
                </div>
                <div className="flex justify-between text-[#666666]">
                  <span>Refundable Reservation Token:</span>
                  <span className="font-bold text-[#FF6B00]">₹999</span>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-[#28C896] pt-1 border-t border-[#F0F0ED]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>100% money back guarantee if cancelled anytime before delivery.</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 text-[14px] font-bold text-white bg-[#111111] hover:bg-[#FF6B00] rounded-full transition-colors duration-200 shadow-md active:scale-95"
                >
                  Pay ₹999 & Reserve Now
                </button>
              </div>

            </form>
          </div>
        ) : (
          <div className="py-8 text-center flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-[#28C896]/10 text-[#28C896] flex items-center justify-center mb-4">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <h3 className="text-[24px] font-black text-[#111111] tracking-tight mb-2">
              BOOKING RESERVED!
            </h3>
            
            <p className="text-[14px] text-[#555555] max-w-sm mb-6 leading-relaxed">
              Order ID <strong className="text-[#111111]">#SB-{Math.floor(100000 + Math.random() * 900000)}</strong> for <strong className="text-[#111111]">{currentScooter.name} ({selectedColor})</strong> has been registered.
            </p>

            <div className="bg-white border border-[#DCDCDC] rounded-xl p-4 w-full text-left text-[12px] text-[#555555] mb-6 space-y-1">
              <div><strong className="text-[#111111]">Token Paid:</strong> ₹999 (Refundable)</div>
              <div><strong className="text-[#111111]">Showroom:</strong> {DEALERS.find(d=>d.id===selectedDealer)?.name}</div>
              <div><strong className="text-[#111111]">Buyer:</strong> {name || 'Rahul Sharma'} ({phone || '9876543210'})</div>
              <div className="text-[#28C896] font-semibold pt-1">Your dedicated relationship manager will reach out within 2 hours.</div>
            </div>

            <button
              onClick={handleClose}
              className="px-8 py-3 text-[14px] font-bold text-white bg-[#111111] hover:bg-[#FF6B00] rounded-full transition-colors"
            >
              Continue to Scooty Bazaar
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

