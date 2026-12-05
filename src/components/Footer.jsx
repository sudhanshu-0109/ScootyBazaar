import React from 'react';
import { Store, ShieldCheck, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer({ onNavigate }) {
  return (
    <footer className="w-full bg-[#EFEFEA] text-[#111111] pt-12 sm:pt-16 pb-8 sm:pb-12 px-4 sm:px-6 md:px-10 lg:px-14 border-t border-[#DCDCDC]">
      <div className="max-w-[1440px] mx-auto">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10 pb-10 sm:pb-14 border-b border-[#DCDCDC]">
          
          {/* Col 1 & 2: Brand & Mission */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <svg viewBox="0 0 64 50" className="w-8 h-8 fill-none stroke-[#111111]" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="16" cy="36" r="8" strokeWidth="3.5"/>
                <circle cx="16" cy="36" r="3" fill="#FF6B00" stroke="none"/>
                <circle cx="50" cy="36" r="8" strokeWidth="3.5"/>
                <circle cx="50" cy="36" r="3" fill="#FF6B00" stroke="none"/>
                <path d="M16 36 L26 18 L34 18"/>
                <path d="M26 18 L30 36 L44 36 L50 36"/>
                <path d="M38 24 Q46 22 52 25" stroke="#111111" strokeWidth="4.5"/>
              </svg>
              <div className="flex flex-col tracking-tight leading-none">
                <span className="font-extrabold text-[16px] text-[#111111]">SCOOTY</span>
                <span className="font-extrabold text-[16px] text-[#FF6B00]">BAZAAR</span>
              </div>
            </div>

            <p className="text-[14px] text-[#666666] leading-relaxed max-w-sm mb-6">
              India's premier digital scooter marketplace. We bring together cutting-edge product design, authentic buyer-seller matching, and transparent on-road pricing across 40+ Indian cities.
            </p>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-[11px] sm:text-[12px] font-semibold text-[#444444]">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white border border-[#DCDCDC] rounded-full">
                <ShieldCheck className="w-3.5 h-3.5 text-[#FF6B00]" />
                100% Verified Sellers
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white border border-[#DCDCDC] rounded-full">
                <Store className="w-3.5 h-3.5 text-[#FF6B00]" />
                500+ Partner Showrooms
              </span>
            </div>
          </div>

          {/* Col 3: Scooters */}
          <div>
            <h4 className="text-[13px] font-bold tracking-wider uppercase text-[#111111] mb-4">
              Scooters
            </h4>
            <ul className="space-y-2.5 text-[14px] text-[#666666]">
              <li><button onClick={() => onNavigate('scooters')} className="hover:text-[#FF6B00] transition-colors">Petrol Scooters</button></li>
              <li><button onClick={() => onNavigate('scooters')} className="hover:text-[#FF6B00] transition-colors">Electric Scooters</button></li>
              <li><button onClick={() => onNavigate('scooters')} className="hover:text-[#FF6B00] transition-colors">City Commuters</button></li>
              <li><button onClick={() => onNavigate('scooters')} className="hover:text-[#FF6B00] transition-colors">Family Scooters</button></li>
              <li><button onClick={() => onNavigate('scooters')} className="hover:text-[#FF6B00] transition-colors">High Mileage Models</button></li>
            </ul>
          </div>

          {/* Col 4: Tools & Finance */}
          <div>
            <h4 className="text-[13px] font-bold tracking-wider uppercase text-[#111111] mb-4">
              Tools & Finance
            </h4>
            <ul className="space-y-2.5 text-[14px] text-[#666666]">
              <li><button onClick={() => onNavigate('emi')} className="hover:text-[#FF6B00] transition-colors">EMI Calculator</button></li>
              <li><button onClick={() => onNavigate('compare')} className="hover:text-[#FF6B00] transition-colors">Compare Scooters</button></li>
              <li><button onClick={() => onNavigate('dealers')} className="hover:text-[#FF6B00] transition-colors">Find Showrooms</button></li>
              <li><button onClick={() => onNavigate('seller')} className="hover:text-[#FF6B00] transition-colors">Sell Your Scooter</button></li>
              <li><button onClick={() => onNavigate('dealers')} className="hover:text-[#FF6B00] transition-colors">Book a Free Test Ride</button></li>
            </ul>
          </div>

          {/* Col 5: Contact & Help */}
          <div>
            <h4 className="text-[13px] font-bold tracking-wider uppercase text-[#111111] mb-4">
              Help & Support
            </h4>
            <ul className="space-y-3 text-[13px] text-[#666666]">
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#FF6B00]" />
                <span>1800-419-SCOOT (Toll Free)</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#FF6B00]" />
                <span>support@scootybazaar.in</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#FF6B00] mt-0.5" />
                <span>Bengaluru • Mumbai • Delhi • Hyderabad • Pune</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Strip */}
        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between text-[12px] sm:text-[13px] text-[#888888] gap-4 text-center sm:text-left">
          <p>© 2026 SCOOTY BAZAAR Technologies Pvt. Ltd. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-3 sm:space-x-6 text-[12px]">
            <a href="#" className="hover:text-[#111111] transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-[#111111] transition-colors">Terms of Service</a>
            <span>•</span>
            <a href="#" className="hover:text-[#111111] transition-colors">RTO Transfer Guide</a>
          </div>
        </div>

      </div>
    </footer>
  );
}

