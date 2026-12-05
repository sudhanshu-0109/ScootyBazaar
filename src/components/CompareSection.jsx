import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { ALL_SCOOTERS } from '../data/scooters';

export default function CompareSection({ onOpenCompare }) {
  const leftScooter = ALL_SCOOTERS[0]; // Ather 450X
  const rightScooter = ALL_SCOOTERS[1]; // Honda Activa 110

  return (
    <section className="w-full bg-[#F5F5F2] py-12 sm:py-16 md:py-24 px-4 sm:px-6 md:px-10 lg:px-14 border-b border-[#DCDCDC]/60 overflow-hidden relative">
      
      {/* Background Subtle Linear Accent */}
      <div className="max-w-[1440px] mx-auto">
        
        {/* Section Heading & Subtitle */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
          <span className="text-[12px] font-bold tracking-[0.2em] text-[#FF6B00] uppercase block mb-2">
            HEAD-TO-HEAD BENCHMARK
          </span>
          <h2 className="text-[32px] sm:text-[44px] lg:text-[54px] font-black italic tracking-tighter leading-[0.98] text-[#111111] mb-4">
            <span>COMPARE BEFORE</span><br />
            <span className="text-[#FF6B00]">YOU RIDE.</span>
          </h2>
          <p className="text-[14px] sm:text-[16px] text-[#666666] leading-relaxed">
            Put your shortlisted scooters side by side and find the one that actually fits your needs, budget, and daily commute.
          </p>
        </div>

        {/* Facing Scooters Stage */}
        <div className="relative bg-white border border-[#DCDCDC] rounded-2xl p-4 sm:p-8 lg:p-14 shadow-premium mb-8 sm:mb-12">
          
          {/* Subtle Orange Accent Line Behind Scooters */}
          <div className="hidden lg:block absolute left-10 right-10 top-1/2 -translate-y-1/2 h-[1px] bg-gradient-to-r from-transparent via-[#FF6B00]/30 to-transparent pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-11 gap-8 items-center relative z-10">
            
            {/* Left Scooter (Ather 450X) */}
            <motion.div
              initial={{ opacity: 0, x: -70 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex flex-col items-center lg:items-end text-center lg:text-right"
            >
              <div className="w-full max-w-[380px] h-52 sm:h-64 flex items-center justify-center mb-6">
                <img
                  src={leftScooter.image}
                  alt={leftScooter.name}
                  className="max-h-full max-w-full object-contain drop-shadow-md"
                />
              </div>

              <div className="w-full max-w-[340px]">
                <span className="text-[12px] font-bold text-[#FF6B00] uppercase tracking-wider">
                  {leftScooter.fuelType}
                </span>
                <h3 className="text-[22px] sm:text-[24px] font-black text-[#111111] tracking-tight mb-1">
                  {leftScooter.name}
                </h3>
                <span className="text-[20px] font-extrabold text-[#111111] block mb-4">
                  {leftScooter.formattedPrice}
                </span>

                {/* 3 Key Spec Bullets */}
                <ul className="space-y-1.5 text-[13px] text-[#555555]">
                  <li className="flex items-center justify-center lg:justify-end gap-2">
                    <span>{leftScooter.power} Top Power</span>
                    <Check className="w-4 h-4 text-[#FF6B00]" />
                  </li>
                  <li className="flex items-center justify-center lg:justify-end gap-2">
                    <span>{leftScooter.mileage}</span>
                    <Check className="w-4 h-4 text-[#FF6B00]" />
                  </li>
                  <li className="flex items-center justify-center lg:justify-end gap-2">
                    <span>0–40 in 3.3s Fast Acceleration</span>
                    <Check className="w-4 h-4 text-[#FF6B00]" />
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* Center "VS" Badge */}
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="lg:col-span-1 flex items-center justify-center my-4 lg:my-0"
            >
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#111111] text-white flex flex-col items-center justify-center shadow-md border-2 border-white">
                <span className="text-[17px] sm:text-[19px] font-black italic tracking-wider text-[#FF6B00]">VS</span>
              </div>
            </motion.div>

            {/* Right Scooter (Honda Activa 110) - Facing Left */}
            <motion.div
              initial={{ opacity: 0, x: 70 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left"
            >
              <div className="w-full max-w-[380px] h-52 sm:h-64 flex items-center justify-center mb-6">
                <img
                  src={rightScooter.image}
                  alt={rightScooter.name}
                  className="max-h-full max-w-full object-contain drop-shadow-md scale-x-[-1]"
                />
              </div>

              <div className="w-full max-w-[340px]">
                <span className="text-[12px] font-bold text-[#555555] uppercase tracking-wider">
                  {rightScooter.fuelType}
                </span>
                <h3 className="text-[22px] sm:text-[24px] font-black text-[#111111] tracking-tight mb-1">
                  {rightScooter.name}
                </h3>
                <span className="text-[20px] font-extrabold text-[#111111] block mb-4">
                  {rightScooter.formattedPrice}
                </span>

                {/* 3 Key Spec Bullets */}
                <ul className="space-y-1.5 text-[13px] text-[#555555]">
                  <li className="flex items-center justify-center lg:justify-start gap-2">
                    <Check className="w-4 h-4 text-[#111111]" />
                    <span>{rightScooter.engineDisplacement} Engine</span>
                  </li>
                  <li className="flex items-center justify-center lg:justify-start gap-2">
                    <Check className="w-4 h-4 text-[#111111]" />
                    <span>{rightScooter.mileage} Mileage</span>
                  </li>
                  <li className="flex items-center justify-center lg:justify-start gap-2">
                    <Check className="w-4 h-4 text-[#111111]" />
                    <span>Silent ACG Starter & Smart Key</span>
                  </li>
                </ul>
              </div>
            </motion.div>

          </div>

        </div>

        {/* CTA Button */}
        <div className="text-center">
          <button
            onClick={() => onOpenCompare([leftScooter.id, rightScooter.id])}
            className="group inline-flex items-center gap-3 px-8 py-3.5 text-[15px] font-bold text-white bg-[#111111] hover:bg-[#FF6B00] rounded-full transition-all duration-300 shadow-md active:scale-95 focus:outline-none"
          >
            <span>Compare Now</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>

      </div>
    </section>
  );
}

