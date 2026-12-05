import React, { useState } from 'react';
import { X, Calendar, MapPin, CheckCircle2, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { ALL_SCOOTERS, DEALERS } from '../../data/scooters';

export default function TestRideModal({ isOpen, onClose, defaultScooterId }) {
  const [selectedScooter, setSelectedScooter] = useState(defaultScooterId || ALL_SCOOTERS[0].id);
  const [locationType, setLocationType] = useState('dealer'); // 'dealer' or 'home'
  const [selectedDealer, setSelectedDealer] = useState(DEALERS[0].id);
  const [date, setDate] = useState('2026-11-15');
  const [timeSlot, setTimeSlot] = useState('11:00 AM');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    try {
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.6 }
      });
    } catch (err) {}
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-[#F5F5F2] border border-[#DCDCDC] rounded-2xl p-4 sm:p-6 lg:p-8 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={handleReset}
          className="absolute top-4 right-4 sm:top-5 sm:right-5 p-2 rounded-full text-[#777777] hover:text-[#111111] hover:bg-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            <div className="mb-5 sm:mb-6 pr-6">
              <span className="text-[11px] font-bold tracking-[0.2em] text-[#FF6B00] uppercase block mb-1">
                COMPLIMENTARY EXPERIENCE
              </span>
              <h3 className="text-[22px] sm:text-[26px] font-black text-[#111111] tracking-tight">
                BOOK A TEST RIDE
              </h3>
              <p className="text-[13px] text-[#666666] mt-1">
                Feel the acceleration, seating ergonomics, and handling in person.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-[13px]">
              
              {/* Scooter Select */}
              <div>
                <label className="font-bold text-[#111111] uppercase tracking-wider block mb-1.5 text-[11px]">
                  Select Scooter Model
                </label>
                <select
                  value={selectedScooter}
                  onChange={(e) => setSelectedScooter(e.target.value)}
                  className="w-full bg-white border border-[#DCDCDC] rounded-xl px-3.5 py-2.5 text-[#111111] font-semibold focus:outline-none focus:border-[#FF6B00]"
                >
                  {ALL_SCOOTERS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.fuelType})
                    </option>
                  ))}
                </select>
              </div>

              {/* Ride Location Toggle */}
              <div>
                <label className="font-bold text-[#111111] uppercase tracking-wider block mb-1.5 text-[11px]">
                  Test Ride Location
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setLocationType('dealer')}
                    className={`py-2 px-3 rounded-xl border text-[12px] font-bold transition-all ${
                      locationType === 'dealer'
                        ? 'bg-[#111111] text-white border-[#111111]'
                        : 'bg-white text-[#555555] border-[#DCDCDC]'
                    }`}
                  >
                    At Dealership Hub
                  </button>
                  <button
                    type="button"
                    onClick={() => setLocationType('home')}
                    className={`py-2 px-3 rounded-xl border text-[12px] font-bold transition-all ${
                      locationType === 'home'
                        ? 'bg-[#111111] text-white border-[#111111]'
                        : 'bg-white text-[#555555] border-[#DCDCDC]'
                    }`}
                  >
                    Doorstep Test Ride (Free)
                  </button>
                </div>
              </div>

              {locationType === 'dealer' && (
                <div>
                  <label className="font-bold text-[#111111] uppercase tracking-wider block mb-1.5 text-[11px]">
                    Select Showroom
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
              )}

              {/* Date & Time Slot */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-[#111111] uppercase tracking-wider block mb-1.5 text-[11px]">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                    className="w-full bg-white border border-[#DCDCDC] rounded-xl px-3 py-2 text-[#111111] font-medium focus:outline-none focus:border-[#FF6B00]"
                  />
                </div>
                <div>
                  <label className="font-bold text-[#111111] uppercase tracking-wider block mb-1.5 text-[11px]">
                    Time Slot
                  </label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full bg-white border border-[#DCDCDC] rounded-xl px-3 py-2.5 text-[#111111] font-medium focus:outline-none focus:border-[#FF6B00]"
                  >
                    <option>10:00 AM – 11:30 AM</option>
                    <option>11:30 AM – 01:00 PM</option>
                    <option>02:30 PM – 04:00 PM</option>
                    <option>04:00 PM – 05:30 PM</option>
                    <option>06:00 PM – 07:30 PM</option>
                  </select>
                </div>
              </div>

              {/* Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-[#111111] uppercase tracking-wider block mb-1.5 text-[11px]">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Rahul Sharma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full bg-white border border-[#DCDCDC] rounded-xl px-3.5 py-2 text-[#111111] focus:outline-none focus:border-[#FF6B00]"
                  />
                </div>
                <div>
                  <label className="font-bold text-[#111111] uppercase tracking-wider block mb-1.5 text-[11px]">
                    Mobile Number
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

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 text-[14px] font-bold text-white bg-[#111111] hover:bg-[#FF6B00] rounded-full transition-colors duration-200 shadow-md active:scale-95 focus:outline-none"
                >
                  Confirm Free Test Ride Slot
                </button>
              </div>

            </form>
          </div>
        ) : (
          /* Confirmation Success Screen */
          <div className="py-8 text-center flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-[#FF6B00]/10 text-[#FF6B00] flex items-center justify-center mb-4">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <h3 className="text-[24px] font-black text-[#111111] tracking-tight mb-2">
              TEST RIDE CONFIRMED!
            </h3>
            
            <p className="text-[14px] text-[#555555] max-w-sm mb-6 leading-relaxed">
              We have reserved your test ride slot for <strong className="text-[#111111]">{ALL_SCOOTERS.find(s=>s.id===selectedScooter)?.name}</strong> on <strong className="text-[#111111]">{date} ({timeSlot})</strong>.
            </p>

            <div className="bg-white border border-[#DCDCDC] rounded-xl p-4 w-full text-left text-[12px] text-[#555555] mb-6 space-y-1">
              <div><strong className="text-[#111111]">Rider Name:</strong> {name || 'Rahul Sharma'}</div>
              <div><strong className="text-[#111111]">Phone:</strong> {phone || '+91 98765 43210'}</div>
              <div><strong className="text-[#111111]">Type:</strong> {locationType === 'dealer' ? 'Showroom Test Ride' : 'Doorstep Test Ride'}</div>
              <div className="text-[#FF6B00] font-semibold pt-1">Please keep your valid Two-Wheeler Driving License handy.</div>
            </div>

            <button
              onClick={handleReset}
              className="px-8 py-3 text-[14px] font-bold text-white bg-[#111111] hover:bg-[#FF6B00] rounded-full transition-colors"
            >
              Done
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

