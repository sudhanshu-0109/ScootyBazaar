import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Calculator, ArrowRight, ShieldCheck, Check, Sparkles, Building2 } from 'lucide-react';
import { ALL_SCOOTERS } from '../data/scooters';

export default function EMI({ onSelectScooter, onOpenBookNow }) {
  const [selectedScooterId, setSelectedScooterId] = useState(ALL_SCOOTERS[0].id);
  const currentScooter = ALL_SCOOTERS.find(s => s.id === selectedScooterId) || ALL_SCOOTERS[0];

  const [price, setPrice] = useState(currentScooter.price);
  const [downPayment, setDownPayment] = useState(Math.round(currentScooter.price * 0.2));
  const [tenureMonths, setTenureMonths] = useState(36);
  const [interestRate, setInterestRate] = useState(9.5);

  const handleScooterChange = (id) => {
    setSelectedScooterId(id);
    const sc = ALL_SCOOTERS.find(s => s.id === id);
    if (sc) {
      setPrice(sc.price);
      setDownPayment(Math.round(sc.price * 0.2));
    }
  };

  // Math calculation
  const { emi, principal, totalInterest, totalAmount, principalPercent, interestPercent } = useMemo(() => {
    const P = Math.max(price - downPayment, 0);
    const r = (interestRate / 12) / 100;
    const n = tenureMonths;

    if (P <= 0 || n <= 0) {
      return { emi: 0, principal: 0, totalInterest: 0, totalAmount: 0, principalPercent: 100, interestPercent: 0 };
    }

    const emiVal = Math.round((P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1));
    const totalAmt = emiVal * n;
    const interest = totalAmt - P;

    const pPct = Math.round((P / totalAmt) * 100);
    const iPct = 100 - pPct;

    return {
      emi: emiVal,
      principal: P,
      totalInterest: Math.max(interest, 0),
      totalAmount: totalAmt,
      principalPercent: pPct,
      interestPercent: iPct
    };
  }, [price, downPayment, tenureMonths, interestRate]);

  const bankOffers = [
    { bank: 'HDFC Bank', rate: '8.75% p.a.', processingFee: 'Zero Fee', tenure: 'Up to 48 Months' },
    { bank: 'State Bank of India', rate: '8.90% p.a.', processingFee: '₹500 Flat', tenure: 'Up to 60 Months' },
    { bank: 'Bajaj Auto Finance', rate: '9.25% p.a.', processingFee: 'Instant Approval', tenure: 'Up to 36 Months' },
    { bank: 'IDFC First Bank', rate: '9.40% p.a.', processingFee: '100% Digital', tenure: 'Up to 48 Months' },
  ];

  return (
    <div className="w-full bg-[#F5F5F2] min-h-screen py-8 sm:py-10 px-4 sm:px-6 md:px-10 lg:px-14">
      <div className="max-w-[1440px] mx-auto">
        
        {/* Header */}
        <div className="max-w-2xl mb-8 sm:mb-10">
          <span className="text-[12px] font-bold tracking-[0.2em] text-[#FF6B00] uppercase block mb-1">
            FINANCIAL PLANNING
          </span>
          <h1 className="text-[26px] sm:text-[36px] md:text-[44px] font-black tracking-tight text-[#111111] uppercase">
            TWO-WHEELER EMI CALCULATOR
          </h1>
          <p className="text-[14px] text-[#666666] mt-1">
            Customise your down payment, interest rate, and repayment tenure to find an installment plan that perfectly fits your monthly budget.
          </p>
        </div>

        {/* Main Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start mb-10 sm:mb-14">
          
          {/* Left Column: Interactive Sliders & Controls */}
          <div className="lg:col-span-7 bg-white border border-[#DCDCDC] rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-10 shadow-premium space-y-6 sm:space-y-7">
            
            {/* Scooter Model Selection */}
            <div>
              <label className="text-[12px] font-bold text-[#111111] uppercase tracking-wider block mb-2">
                1. Select Scooter
              </label>
              <select
                value={selectedScooterId}
                onChange={(e) => handleScooterChange(e.target.value)}
                className="w-full bg-[#F5F5F2] border border-[#DCDCDC] rounded-xl px-4 py-3 text-[14px] font-bold text-[#111111] focus:outline-none focus:border-[#FF6B00]"
              >
                {ALL_SCOOTERS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.brand} {s.name} ({s.formattedPrice})
                  </option>
                ))}
              </select>
            </div>

            {/* Price Slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[13px] font-bold text-[#333333]">Vehicle Price (Ex-Showroom)</span>
                <span className="text-[16px] font-black text-[#111111]">₹{price.toLocaleString('en-IN')}</span>
              </div>
              <input
                type="range"
                min={70000}
                max={180000}
                step={2000}
                value={price}
                onChange={(e) => {
                  const p = Number(e.target.value);
                  setPrice(p);
                  if (downPayment > p * 0.8) setDownPayment(Math.round(p * 0.8));
                }}
                className="w-full h-2 bg-[#E0E0DB] rounded-lg appearance-none cursor-pointer accent-[#FF6B00]"
              />
              <div className="flex justify-between text-[11px] text-[#888888] mt-1 font-mono">
                <span>₹70,000</span>
                <span>₹1,80,000</span>
              </div>
            </div>

            {/* Down Payment Slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <div>
                  <span className="text-[13px] font-bold text-[#333333]">Down Payment</span>
                  <span className="text-[11px] text-[#888888] block">Initial upfront amount</span>
                </div>
                <div className="text-right">
                  <span className="text-[16px] font-black text-[#FF6B00]">₹{downPayment.toLocaleString('en-IN')}</span>
                  <span className="text-[11px] text-[#777777] block font-mono">
                    ({Math.round((downPayment / price) * 100)}% of price)
                  </span>
                </div>
              </div>
              <input
                type="range"
                min={0}
                max={Math.round(price * 0.8)}
                step={1000}
                value={downPayment}
                onChange={(e) => setDownPayment(Number(e.target.value))}
                className="w-full h-2 bg-[#E0E0DB] rounded-lg appearance-none cursor-pointer accent-[#FF6B00]"
              />
              <div className="flex justify-between text-[11px] text-[#888888] mt-1 font-mono">
                <span>₹0 (Zero Down Payment)</span>
                <span>₹{Math.round(price * 0.8).toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Loan Tenure Toggle */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[13px] font-bold text-[#333333]">Loan Tenure</span>
                <span className="text-[15px] font-extrabold text-[#111111]">{tenureMonths} Months ({tenureMonths / 12} Yrs)</span>
              </div>
              <div className="grid grid-cols-4 gap-1.5 sm:gap-2.5">
                {[12, 24, 36, 48].map((t) => (
                  <button
                    key={t}
                    onClick={() => setTenureMonths(t)}
                    className={`py-2.5 sm:py-3 px-1 text-[12px] sm:text-[13px] font-extrabold rounded-xl border transition-all ${
                      tenureMonths === t
                        ? 'bg-[#111111] text-white border-[#111111] shadow-2xs'
                        : 'bg-[#F5F5F2] text-[#555555] border-[#DCDCDC] hover:border-[#111111]'
                    }`}
                  >
                    {t} Mo
                  </button>
                ))}
              </div>
            </div>

            {/* Interest Rate */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[13px] font-bold text-[#333333]">Interest Rate (Per Annum)</span>
                <span className="text-[15px] font-black text-[#111111]">{interestRate}%</span>
              </div>
              <input
                type="range"
                min={7.5}
                max={15.0}
                step={0.25}
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full h-2 bg-[#E0E0DB] rounded-lg appearance-none cursor-pointer accent-[#FF6B00]"
              />
              <div className="flex justify-between text-[11px] text-[#888888] mt-1 font-mono">
                <span>7.5% (Prime)</span>
                <span>15.0%</span>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Summary & Application Box */}
          <div className="lg:col-span-5 bg-white border border-[#DCDCDC] rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-10 shadow-premium flex flex-col justify-between h-full">
            
            <div>
              <span className="text-[12px] font-bold text-[#888888] uppercase tracking-wider block mb-1">
                Your Estimated Monthly Payment
              </span>
              
              <div className="mb-6">
                <span className="text-[36px] sm:text-[46px] lg:text-[54px] font-black text-[#111111] tracking-tight leading-none block">
                  ₹{emi.toLocaleString('en-IN')}
                </span>
                <span className="text-[13px] text-[#666666] font-medium">
                  per month for {tenureMonths} months
                </span>
              </div>

              {/* Progress Visual Bar: Principal vs Interest */}
              <div className="mb-6">
                <div className="flex justify-between text-[11px] font-bold text-[#666666] mb-1.5 uppercase tracking-wider">
                  <span>Principal: {principalPercent}%</span>
                  <span>Interest: {interestPercent}%</span>
                </div>
                <div className="h-3 w-full bg-[#E0E0DB] rounded-full overflow-hidden flex">
                  <div style={{ width: `${principalPercent}%` }} className="bg-[#111111] h-full" />
                  <div style={{ width: `${interestPercent}%` }} className="bg-[#FF6B00] h-full" />
                </div>
              </div>

              {/* Breakdown List */}
              <div className="space-y-3 border-t border-[#F0F0ED] pt-4 mb-6 text-[13px]">
                <div className="flex justify-between text-[#666666]">
                  <span>Vehicle Ex-Showroom</span>
                  <strong className="text-[#111111]">₹{price.toLocaleString('en-IN')}</strong>
                </div>
                <div className="flex justify-between text-[#666666]">
                  <span>Down Payment (Paid Today)</span>
                  <strong className="text-[#111111]">₹{downPayment.toLocaleString('en-IN')}</strong>
                </div>
                <div className="flex justify-between text-[#666666]">
                  <span>Loan Amount (Principal)</span>
                  <strong className="text-[#111111]">₹{principal.toLocaleString('en-IN')}</strong>
                </div>
                <div className="flex justify-between text-[#666666]">
                  <span>Total Interest Paid</span>
                  <strong className="text-[#FF6B00]">₹{totalInterest.toLocaleString('en-IN')}</strong>
                </div>
                <div className="flex justify-between text-[#111111] font-black text-[15px] border-t border-[#DCDCDC] pt-2">
                  <span>Total Loan Payment</span>
                  <span>₹{totalAmount.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div>
              <button
                onClick={() => onOpenBookNow(currentScooter.id)}
                className="w-full py-4 text-[15px] font-bold text-white bg-[#111111] hover:bg-[#FF6B00] rounded-full transition-all duration-300 shadow-md flex items-center justify-center gap-2 active:scale-95 mb-3"
              >
                <span>Book This Scooter at this EMI</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <div className="flex items-center justify-center gap-2 text-[11px] text-[#777777]">
                <ShieldCheck className="w-4 h-4 text-[#FF6B00]" />
                <span>Instant pre-approval with zero credit score impact</span>
              </div>
            </div>

          </div>

        </div>

        {/* Bank Financing Partners Strip */}
        <div className="bg-white border border-[#DCDCDC] rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-10 shadow-premium">
          <div className="flex items-center gap-2 mb-6">
            <Building2 className="w-5 h-5 text-[#FF6B00]" />
            <h3 className="text-[20px] font-black text-[#111111] tracking-tight">
              Pre-Approved Bank Loan Rates
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {bankOffers.map((offer, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-[#F5F5F2] border border-[#DCDCDC] flex flex-col justify-between">
                <div>
                  <h4 className="text-[15px] font-extrabold text-[#111111] mb-1">{offer.bank}</h4>
                  <span className="text-[20px] font-black text-[#FF6B00] block mb-2">{offer.rate}</span>
                </div>
                <div className="text-[12px] text-[#666666] space-y-1 border-t border-[#E0E0DB] pt-2">
                  <div>Fee: <strong className="text-[#111111]">{offer.processingFee}</strong></div>
                  <div>Tenure: <strong className="text-[#111111]">{offer.tenure}</strong></div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

