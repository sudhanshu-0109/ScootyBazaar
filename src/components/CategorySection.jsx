import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORIES } from '../data/scooters';

export default function CategorySection({ onSelectCategory }) {
  return (
    <section className="w-full bg-[#F5F5F2] py-12 md:py-20 px-4 sm:px-6 md:px-10 lg:px-14 border-b border-[#DCDCDC]/60">
      <div className="max-w-[1440px] mx-auto">
        
        {/* Section Header with Drawing Orange Line */}
        <div className="mb-8 md:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-start"
          >
            <div className="flex items-center gap-3 mb-2">
              <span className="text-[12px] font-bold tracking-[0.2em] text-[#777777] uppercase">
                CURATED SELECTIONS
              </span>
            </div>
            
            <h2 className="text-[32px] sm:text-[40px] font-black tracking-tight text-[#111111] uppercase mb-3">
              EXPLORE BY CATEGORY
            </h2>

            {/* Orange Draw Line */}
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: 50 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="h-[3px] bg-[#FF6B00] rounded-full"
            />
          </motion.div>
        </div>

        {/* Categories Grid: Wide, Premium Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((cat, index) => {
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onClick={() => onSelectCategory(cat.id)}
                className={`group relative bg-white border border-[#DCDCDC] hover:border-[#111111] rounded-xl overflow-hidden cursor-pointer p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 shadow-2xs hover:shadow-premium ${
                  index === 0 ? 'lg:col-span-2' : ''
                }`}
              >
                {/* Background Banner Illustration */}
                <div className="absolute top-0 right-0 w-1/2 h-full opacity-30 group-hover:opacity-45 transition-opacity duration-300 overflow-hidden pointer-events-none">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Top: Stats Badge & Arrow Icon */}
                <div className="relative z-10 flex items-center justify-between mb-8">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-semibold bg-[#F5F5F2] text-[#444444] border border-[#E0E0DB]">
                    {cat.stats}
                  </span>
                  <div className="w-9 h-9 rounded-full bg-[#F5F5F2] group-hover:bg-[#111111] group-hover:text-white flex items-center justify-center transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>

                {/* Bottom: Typography */}
                <div className="relative z-10">
                  <h3 className="text-[22px] sm:text-[24px] font-extrabold text-[#111111] tracking-tight mb-1 group-hover:text-[#FF6B00] transition-colors duration-200">
                    {cat.title}
                  </h3>
                  <p className="text-[13px] font-medium text-[#777777] mb-2">
                    {cat.tagline}
                  </p>
                  <p className="text-[12px] text-[#888888] line-clamp-2 max-w-[85%]">
                    {cat.description}
                  </p>
                </div>

                {/* Subtle Bottom Accent Indicator */}
                <span 
                  className="absolute bottom-0 left-0 w-0 group-hover:w-full h-[2.5px] transition-all duration-300"
                  style={{ backgroundColor: cat.accent || '#FF6B00' }}
                />
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

