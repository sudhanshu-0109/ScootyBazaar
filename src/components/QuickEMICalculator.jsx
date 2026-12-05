import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Calculator, ArrowRight, ShieldCheck } from 'lucide-react';
import { ALL_SCOOTERS } from '../data/scooters';

export default function QuickEMICalculator({ onExploreAll }) {
  const [selectedScooterId, setSelectedScooterId] = useState(ALL_SCOOTERS[0].id);
  const currentScooter = ALL_SCOOTERS.find(s => s.id === selectedScooterId) || ALL_SCOOTERS[0];

  const [price, setPrice] = useState(currentScooter.price);
  const [downPayment, setDownPayment] = useState(Math.round(currentScooter.price * 0.2)); // 20% default
  const [tenureMonths, setTenureMonths] = useState(36); // 36 months default
  const [interestRate, setInterestRate] = useState(9.5); // 9.5% p.a.

  // When selected scooter changes, update price and downpayment
  const handleScooterSelect = (id) => {
    setSelectedScooterId(id);
    const sc = ALL_SCOOTERS.find(s => s.id === id);
    if (sc) {
      setPrice(sc.price);
      setDownPayment(Math.round(sc.price * 0.2));
    }
  };

  // EMI Calculation Formula:
  // EMI = P * r * (1+r)^n / ((1+r)^n - 1)
  // where P = Principal = Price - Downpayment
  // r = monthly interest rate = annual_rate / (12 * 100)
  // n = tenure in months
  const { emi, principal, totalInterest, totalAmount } = useMemo(() => {
    const P = Math.max(price - downPayment, 0);
    const r = (interestRate / 12) / 100;
    const n = tenureMonths;

    if (P <= 0 || n <= 0) {
      return { emi: 0, principal: 0, totalInterest: 0, totalAmount: 0 };
    }

    if (r === 0) {
      const e = Math.round(P / n);
      return { emi: e, principal: P, totalInterest: 0, totalAmount: P };
    }

    const emiVal = Math.round((P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1));
    const totalAmt = emiVal * n;
    const interest = totalAmt - P;

    return {
      emi: emiVal,
      principal: P,
      totalInterest: Math.max(interest, 0),
      totalAmount: totalAmt
    };
  }, [price, downPayment, tenureMonths, interestRate]);

  return (
    <section className="w-full bg-[#F5F5F2] py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-10 lg:px-14 border-b border-[#DCDCDC]/60">
      <div className="max-w-[1440px] mx-auto">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-4">
          <div>
            <span className="text-[12px] font-bold tracking-[0.2em] text-[#777777] uppercase block mb-1">
              FLEXIBLE FINANCE
            </span>
            <h2 className="text-[28px] sm:text-[36px] md:text-[40px] font-black tracking-tight text-[#111111] uppercase">
              INSTANT EMI ESTIMATOR
            </h2>
          </div>
          <p className="text-[14px] text-[#666666] max-w-md">
            Calculate your custom monthly installment in real time with competitive interest rates starting at 8.5% from leading banks.
          </p>
        </div>

        {/* Main Calculator Card */}
        <div className="bg-white border border-[#DCDCDC] rounded-2xl p-4 sm:p-8 lg:p-10 shadow-premium grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Controls (Inputs & Sliders) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Scooter Quick Dropdown */}
            <div>
              <label className="text-[13px] font-bold text-[#111111] uppercase tracking-wider block mb-2">
                Choose Scooter Model
              </label>
              <select
                value={selectedScooterId}
                onChange={(e) => handleScooterSelect(e.target.value)}
                className="w-full bg-[#F5F5F2] border border-[#DCDCDC] rounded-xl px-4 py-3 text-[14px] font-semibold text-[#111111] focus:outline-none focus:border-[#FF6B00]"
              >
                {ALL_SCOOTERS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.formattedPrice})
                  </option>
                ))}
              </select>
            </div>

            {/* Slider 1: Down Payment */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[13px] font-semibold text-[#555555]">Down Payment</span>
                <span className="text-[15px] font-extrabold text-[#111111]">
                  ₹{downPayment.toLocaleString('en-IN')} ({Math.round((downPayment / price) * 100)}%)
                </span>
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
                <span>₹0</span>
                <span>₹{Math.round(price * 0.8).toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Slider 2: Loan Tenure */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[13px] font-semibold text-[#555555]">Loan Tenure</span>
                <span className="text-[15px] font-extrabold text-[#111111]">
                  {tenureMonths} Months ({tenureMonths / 12} Years)
                </span>
              </div>
              <div className="grid grid-cols-4 gap-1.5 sm:gap-2 mb-2">
                {[12, 24, 36, 48].map((t) => (
                  <button
                    key={t}
                    onClick={() => setTenureMonths(t)}
                    className={`py-2 px-1 text-[12px] sm:text-[13px] font-bold rounded-lg border transition-all duration-200 ${
                      tenureMonths === t
                        ? 'bg-[#111111] text-white border-[#111111]'
                        : 'bg-[#F5F5F2] text-[#555555] border-[#DCDCDC] hover:border-[#111111]'
                    }`}
                  >
                    {t} Mo
                  </button>
                ))}
              </div>
            </div>

            {/* Slider 3: Interest Rate */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[13px] font-semibold text-[#555555]">Interest Rate (p.a.)</span>
                <span className="text-[15px] font-extrabold text-[#111111]">{interestRate}%</span>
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
            </div>

          </div>

          {/* Right Summary Box */}
          <div className="lg:col-span-5 bg-[#F5F5F2] border border-[#DCDCDC] rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 flex flex-col justify-between h-full">
            
            <div>
              <div className="flex items-center gap-2 text-[#777777] text-[12px] font-bold uppercase tracking-wider mb-2">
                <Calculator className="w-4 h-4 text-[#FF6B00]" />
                <span>Estimated Monthly Payment</span>
              </div>

              {/* Animated EMI Number */}
              <div className="mb-6">
                <span className="text-[34px] sm:text-[44px] lg:text-[48px] font-black text-[#111111] tracking-tight leading-none block">
                  ₹{emi.toLocaleString('en-IN')}
                </span>
                <span className="text-[12px] text-[#777777] font-medium">per month for {tenureMonths} months</span>
              </div>

              {/* Financial Breakdown Table */}
              <div className="space-y-3 border-t border-[#DCDCDC] pt-4 mb-6 text-[13px]">
                <div className="flex justify-between text-[#666666]">
                  <span>Vehicle Ex-Showroom</span>
                  <span className="font-bold text-[#111111]">₹{price.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-[#666666]">
                  <span>Principal Loan Amount</span>
                  <span className="font-bold text-[#111111]">₹{principal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-[#666666]">
                  <span>Total Interest Payable</span>
                  <span className="font-bold text-[#FF6B00]">₹{totalInterest.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-[#111111] font-extrabold border-t border-[#DCDCDC] pt-2">
                  <span>Total Amount (P + I)</span>
                  <span>₹{totalAmount.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div>
              <div className="flex items-center gap-2 text-[11px] text-[#666666] mb-3">
                <ShieldCheck className="w-4 h-4 text-[#FF6B00]" />
                <span>Zero documentation charges with pre-approved partner banks</span>
              </div>

              <button
                onClick={onExploreAll}
                className="w-full py-3.5 text-[14px] font-bold text-white bg-[#111111] hover:bg-[#FF6B00] rounded-full transition-colors duration-200 flex items-center justify-center gap-2 shadow-sm"
              >
                <span>Apply for Paperless Loan</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

