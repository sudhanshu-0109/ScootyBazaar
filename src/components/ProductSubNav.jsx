import React from 'react';

export default function ProductSubNav({ 
  activeSubTab = 'Introduction', 
  setActiveSubTab,
  onTestRide,
  onBookNow 
}) {
  const tabs = [
    'Introduction',
    'Intelligence',
    'Performance',
    'Charging',
    'Pricing'
  ];

  return (
    <div className="w-full border-b border-[#DCDCDC]/50 bg-[#F5F5F2] py-2 sm:py-2.5 px-4 sm:px-6 md:px-10 lg:px-14">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-2">
        
        {/* Spacer for Left Balance */}
        <div className="hidden lg:block w-36" />

        {/* Center: Tabs with Orange Active Indicator */}
        <nav className="flex items-center space-x-4 sm:space-x-8 overflow-x-auto no-scrollbar py-1 flex-1 lg:flex-none">
          {tabs.map((tab) => {
            const isActive = activeSubTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveSubTab(tab)}
                className={`relative py-1 text-[12px] sm:text-[13px] md:text-[14px] font-medium transition-colors duration-200 whitespace-nowrap focus:outline-none ${
                  isActive ? 'text-[#111111] font-semibold' : 'text-[#777777] hover:text-[#111111]'
                }`}
              >
                <span>{tab}</span>
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#FF6B00] rounded-full transition-all duration-300" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Quick Action Buttons */}
        <div className="flex items-center space-x-1.5 sm:space-x-2.5 flex-shrink-0">
          <button
            onClick={onTestRide}
            className="px-2.5 sm:px-4 py-1 sm:py-1.5 text-[11px] sm:text-[12px] md:text-[13px] font-semibold text-[#111111] bg-transparent border border-[#111111]/30 hover:border-[#111111] hover:bg-white rounded-full transition-all duration-200 active:scale-95 focus:outline-none shadow-2xs whitespace-nowrap"
          >
            Test Ride
          </button>
          <button
            onClick={onBookNow}
            className="px-2.5 sm:px-4 py-1 sm:py-1.5 text-[11px] sm:text-[12px] md:text-[13px] font-semibold text-white bg-[#111111] hover:bg-[#FF6B00] rounded-full transition-all duration-200 active:scale-95 focus:outline-none shadow-sm whitespace-nowrap"
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}

