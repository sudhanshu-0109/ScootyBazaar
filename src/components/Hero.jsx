import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import SpecStrip from './SpecStrip';

export default function Hero({ 
  slides, 
  onExplore, 
  onCompare, 
  onSelectProduct 
}) {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const slide = slides[currentSlideIndex];

  // Selected color within the current slide
  const [selectedColor, setSelectedColor] = useState(slide.defaultColor || slide.colors[0].name);

  // When slide changes, reset selected color to the slide's default
  useEffect(() => {
    setSelectedColor(slide.defaultColor || slide.colors[0].name);
  }, [currentSlideIndex, slide]);

  const currentColorObj = slide.colors.find(c => c.name === selectedColor) || slide.colors[0];

  const handlePrevSlide = () => {
    setCurrentSlideIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNextSlide = () => {
    setCurrentSlideIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="relative w-full bg-[#F5F5F2] overflow-hidden select-none">
      
      {/* Decorative Large Background Circular Arc Line */}
      <div className="absolute right-[5%] lg:right-[12%] top-[10%] w-[420px] h-[420px] lg:w-[620px] lg:h-[620px] rounded-full border border-[#E6E6E1] pointer-events-none opacity-70 hidden sm:block" />

      {/* Hero Main Content Grid */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14 pt-6 pb-8 sm:pt-8 sm:pb-12 lg:pt-12 lg:pb-16 min-h-[480px] sm:min-h-[560px] lg:min-h-[640px] flex flex-col justify-between relative">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
          
          {/* ================= LEFT SIDE: HEADLINE & ACTIONS ================= */}
          <div className="lg:col-span-5 z-20 flex flex-col items-start pr-0 lg:pr-4">
            
            {/* Top Tagline with Horizontal Line */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 mb-4"
            >
              <span className="text-[11px] sm:text-[12px] font-bold tracking-[0.2em] text-[#444444] uppercase">
                {slide.badge || "INDIA'S SCOOTER MARKETPLACE"}
              </span>
              <span className="w-12 h-[1.5px] bg-[#BBBBBB]" />
            </motion.div>

            {/* Huge Editorial Headline */}
            <div className="mb-5 overflow-hidden">
              <motion.h1 
                key={`headline-${slide.id}`}
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="text-[36px] sm:text-[48px] lg:text-[68px] font-black italic tracking-tighter leading-[0.96] text-[#111111]"
              >
                <span>{slide.titleLine1}</span>
                <br />
                {slide.titleLine2.includes(slide.highlightWord) ? (
                  <span>
                    {slide.titleLine2.replace(slide.highlightWord, '')}
                    <span className="text-[#FF6B00] not-italic font-black italic">{slide.highlightWord}</span>
                  </span>
                ) : (
                  <span>{slide.titleLine2}</span>
                )}
              </motion.h1>
            </div>

            {/* Supporting Copy */}
            <motion.p 
              key={`sub-${slide.id}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-[15px] sm:text-[16px] text-[#666666] leading-relaxed max-w-[420px] mb-8 font-normal"
            >
              {slide.subtitle}
            </motion.p>

            {/* CTAs */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex flex-wrap items-center gap-3 sm:gap-4 mb-8 lg:mb-10"
            >
              {/* Primary Button */}
              <button
                onClick={() => onSelectProduct ? onSelectProduct(slide.id) : onExplore()}
                className="group inline-flex items-center gap-2.5 px-6 sm:px-7 py-3 text-[14px] font-bold text-white bg-[#111111] hover:bg-[#FF6B00] rounded-full transition-all duration-300 shadow-sm active:scale-95 focus:outline-none"
              >
                <span>Explore Scooters</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              {/* Secondary Outline Button */}
              <button
                onClick={() => onCompare ? onCompare(slide.id) : null}
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 text-[14px] font-semibold text-[#111111] bg-white/70 hover:bg-white border border-[#111111]/80 hover:border-[#111111] rounded-full transition-all duration-200 active:scale-95 focus:outline-none shadow-2xs"
              >
                {/* Minimal scooter outline icon */}
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="5" cy="17" r="3"/>
                  <circle cx="19" cy="17" r="3"/>
                  <path d="M5 17h3l3-8h5"/>
                  <path d="M14 9l2 8h3"/>
                  <path d="M12 5h4"/>
                </svg>
                <span>Compare Models</span>
              </button>
            </motion.div>

            {/* Bottom-Left Slide Counter & Circular Navigation Controls */}
            <div className="flex items-center gap-4 pt-2">
              <span className="text-[14px] font-mono font-bold text-[#111111] tracking-widest">
                {slide.slideNumber} — {slide.totalSlides}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrevSlide}
                  aria-label="Previous slide"
                  className="w-8 h-8 rounded-full border border-[#DCDCDC] bg-white/80 hover:bg-white hover:border-[#111111] flex items-center justify-center text-[#111111] transition-all duration-200 active:scale-90 shadow-2xs focus:outline-none"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNextSlide}
                  aria-label="Next slide"
                  className="w-8 h-8 rounded-full border border-[#111111] bg-[#111111] hover:bg-[#FF6B00] hover:border-[#FF6B00] flex items-center justify-center text-white transition-all duration-200 active:scale-90 shadow-2xs focus:outline-none"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

          {/* ================= RIGHT/CENTER: SCOOTER SHOWCASE ================= */}
          <div className="lg:col-span-7 relative flex flex-col items-center justify-center min-h-[300px] sm:min-h-[460px] lg:min-h-[500px]">
            
            {/* Prominent Foreground Scooter Image */}
            <div className="relative z-10 w-full flex items-center justify-center py-2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${slide.id}-${selectedColor}`}
                  initial={{ opacity: 0, scale: 0.96, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="relative cursor-pointer max-w-[560px] sm:max-w-[620px] lg:max-w-[700px] w-full"
                  onClick={() => onSelectProduct ? onSelectProduct(slide.id) : null}
                >
                  <img
                    src={currentColorObj.image}
                    alt={`${slide.name} in ${selectedColor}`}
                    className="w-full h-auto object-contain drop-shadow-md transition-transform duration-500 hover:scale-[1.02]"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Editorial Color Naming & Series Tag Below Scooter (Exact Reference Match) */}
            <div className="w-full max-w-[620px] sm:max-w-[700px] flex items-end justify-between px-4 sm:px-12 pt-3 pb-2 z-20 pointer-events-none select-none">
              
              {/* Center/Left: Two-line Dynamic Color Name (e.g. Mint / Green) */}
              <div className="flex-1 flex justify-center pl-6 sm:pl-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`color-title-${slide.id}-${selectedColor}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className="flex flex-col items-center text-center"
                  >
                    <span className="text-[17px] sm:text-[20px] font-medium text-[#777777] tracking-tight leading-tight">
                      {currentColorObj.firstWord || 'Mint'}
                    </span>
                    <span className="text-[32px] sm:text-[42px] font-bold text-[#2E2E2E] tracking-tight leading-none">
                      {currentColorObj.secondWord || 'Green'}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right: Italicized Series Tag (e.g. Series1) */}
              <div className="pr-4 sm:pr-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`series-tag-${slide.id}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                  >
                    <span className="text-[26px] sm:text-[34px] italic font-serif text-[#B8B8B2] tracking-wider leading-none">
                      {slide.seriesTag || 'Series1'}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>

            </div>

            {/* Vertical Colour Selector Dots (Right Side on desktop, Bottom Row on mobile) */}
            <div className="lg:absolute lg:right-0 lg:top-1/2 lg:-translate-y-1/2 z-20 flex lg:flex-col items-center gap-3 py-2 justify-center">
              {slide.colors.map((color) => {
                const isSelected = selectedColor === color.name;
                return (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    aria-label={`Select ${color.name} color`}
                    title={color.name}
                    className={`relative w-6 h-6 rounded-full flex items-center justify-center transition-transform duration-200 focus:outline-none ${
                      isSelected ? 'scale-125' : 'hover:scale-110'
                    }`}
                  >
                    {/* Active Ring Indicator */}
                    {isSelected && (
                      <span 
                        className="absolute inset-0 rounded-full border-[2px] transition-all duration-300"
                        style={{ borderColor: color.ringHex || '#FF6B00' }}
                      />
                    )}
                    {/* Inner Color Dot */}
                    <span
                      className="w-4 h-4 rounded-full shadow-inner border border-black/10"
                      style={{ backgroundColor: color.hex }}
                    />
                  </button>
                );
              })}
            </div>

          </div>

        </div>

      </div>

      {/* Specification Strip at bottom of Hero */}
      <SpecStrip specs={slide.specs} />

    </section>
  );
}

