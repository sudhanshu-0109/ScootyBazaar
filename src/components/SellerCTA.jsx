import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Users, ShieldCheck, ArrowRight, Store } from 'lucide-react';

export default function SellerCTA({ onOpenSeller }) {
  const benefits = [
    {
      icon: <Clock className="w-5 h-5 text-[#FF6B00]" />,
      title: 'List in Minutes',
      desc: 'Simple guided 4-step listing workflow with free valuation estimate.'
    },
    {
      icon: <Users className="w-5 h-5 text-[#FF6B00]" />,
      title: 'Reach More Buyers',
      desc: 'Showcase your scooter to 500,000+ verified active riders across India.'
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-[#FF6B00]" />,
      title: 'Safe & Reliable',
      desc: 'Direct buyer negotiations, spam protection, and free RC transfer guidance.'
    }
  ];

  return (
    <section className="w-full bg-[#F5F5F2] py-12 sm:py-16 md:py-24 px-4 sm:px-6 md:px-10 lg:px-14 border-b border-[#DCDCDC]/60">
      <div className="max-w-[1440px] mx-auto">
        
        <div className="bg-[#111111] text-white rounded-2xl sm:rounded-3xl p-6 sm:p-10 lg:p-16 relative overflow-hidden shadow-2xl">
          
          {/* Subtle Orange Gradient Glow in background */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FF6B00]/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 max-w-3xl">
            
            {/* Small Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[#FF6B00] text-[12px] font-bold tracking-wider uppercase mb-6">
              <Store className="w-3.5 h-3.5" />
              <span>Direct Peer-to-Peer Marketplace</span>
            </div>

            {/* Heading */}
            <h2 className="text-[28px] sm:text-[42px] lg:text-[54px] font-black italic tracking-tighter leading-[1.02] mb-5">
              <span>BECOME A SELLER ON</span><br />
              <span className="text-[#FF6B00]">SCOOTY BAZAAR.</span>
            </h2>

            {/* Supporting Text */}
            <p className="text-[15px] sm:text-[18px] text-[#A0A0A0] leading-relaxed mb-8 sm:mb-10 max-w-xl">
              List your scooty, reach genuine buyers across India, and sell faster with zero middleman commissions and complete transparency.
            </p>

            {/* 3 Benefits Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8 sm:mb-10 border-t border-white/10 pt-8">
              {benefits.map((b, i) => (
                <div key={i} className="flex flex-col">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 w-fit mb-3">
                    {b.icon}
                  </div>
                  <h3 className="text-[16px] font-bold text-white mb-1">
                    {b.title}
                  </h3>
                  <p className="text-[13px] text-[#888888] leading-normal">
                    {b.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <button
              onClick={onOpenSeller}
              className="group inline-flex items-center justify-center w-full sm:w-auto gap-3 px-8 py-3.5 sm:py-4 text-[14px] sm:text-[15px] font-bold text-[#111111] bg-[#FF6B00] hover:bg-white rounded-full transition-all duration-300 shadow-lg active:scale-95 focus:outline-none"
            >
              <span>Become a Seller</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}

