import React, { useEffect, useState } from 'react';
import { Zap, Fuel, Gauge, Scale, BatteryCharging, Box } from 'lucide-react';

export default function SpecStrip({ specs }) {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimated(true);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'zap':
        return <Zap className="w-5 h-5 text-[#111111] stroke-[1.8]" />;
      case 'gauge':
        return <Gauge className="w-5 h-5 text-[#111111] stroke-[1.8]" />;
      case 'battery':
      case 'fuel':
        return <Fuel className="w-5 h-5 text-[#111111] stroke-[1.8]" />;
      case 'scale':
        return <Scale className="w-5 h-5 text-[#111111] stroke-[1.8]" />;
      case 'box':
        return <Box className="w-5 h-5 text-[#111111] stroke-[1.8]" />;
      default:
        return <Gauge className="w-5 h-5 text-[#111111] stroke-[1.8]" />;
    }
  };

  return (
    <div className="w-full border-t border-b border-[#DCDCDC]/70 bg-[#F5F5F2] py-4 sm:py-5 px-4 sm:px-6 md:px-12 lg:px-16">
      <div className="max-w-[1440px] mx-auto grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#DCDCDC]/80">
        {specs.map((item, index) => (
          <div 
            key={item.id || index}
            className={`flex items-center gap-3 sm:gap-4 px-3 sm:px-0 ${
              index === 0 ? 'pb-3 md:pb-0 md:pr-6 lg:pr-8' :
              index === 3 ? 'pt-3 md:pt-0 md:pl-6 lg:pl-8' :
              'py-3 md:py-0 md:px-6 lg:px-8'
            }`}
          >
            {/* Outline Line Icon */}
            <div className="p-2 sm:p-2.5 rounded-full bg-white/70 border border-[#DCDCDC]/60 flex-shrink-0 text-[#111111] shadow-2xs">
              {getIcon(item.icon)}
            </div>

            {/* Spec Value & Label */}
            <div className="flex flex-col min-w-0">
              <span className="text-[16px] sm:text-[20px] lg:text-[23px] font-extrabold text-[#111111] tracking-tight leading-tight">
                {item.value}
              </span>
              <span className="text-[11px] sm:text-[13px] font-medium text-[#777777] uppercase tracking-wider truncate">
                {item.label}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

