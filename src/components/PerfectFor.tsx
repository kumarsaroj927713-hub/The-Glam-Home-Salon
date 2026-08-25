import React from 'react';
import { PERFECT_FOR_ITEMS } from '../data/salonData';
import { Sparkles, ArrowRight } from 'lucide-react';

interface PerfectForProps {
  onOpenBooking: (categoryTitle?: string) => void;
}

export const PerfectFor: React.FC<PerfectForProps> = ({ onOpenBooking }) => {
  return (
    <section className="py-20 sm:py-28 bg-[#FAF7F2] text-[#241A16] border-b border-[#E6D4CB]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block text-xs uppercase tracking-[0.25em] font-semibold text-[#8A5A2B] bg-[#EFE4D6] px-3.5 py-1.5 rounded-full border border-[#D9C8BE] mb-3">
            LIFESTYLE & OCCASIONS
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-light text-[#241A16] tracking-tight mb-4">
            PERFECT FOR YOUR LIFE
          </h2>
          <p className="text-sm sm:text-base text-[#635147] font-light">
            Crafted for those who appreciate refined aesthetics and precious time.
          </p>
        </div>

        {/* 6 Editorial Grid Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {PERFECT_FOR_ITEMS.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#FFFFFF] rounded-2xl overflow-hidden border border-[#E6D4CB] hover:border-[#C89D74] shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col justify-between"
            >
              <div className="h-52 overflow-hidden relative bg-[#241A16]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-[0.92]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#241A16]/60 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4">
                  <span className="text-[11px] font-semibold text-[#E6D4CB] uppercase tracking-wider bg-[#241A16]/80 backdrop-blur-sm px-3 py-1 rounded-full border border-[#FAF7F2]/10">
                    {item.tagline}
                  </span>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif-luxury text-xl font-semibold text-[#241A16] mb-2 group-hover:text-[#8A5A2B] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#635147] font-light leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                <button
                  onClick={() => onOpenBooking(item.title)}
                  className="pt-4 border-t border-[#FAF7F2] text-xs font-semibold text-[#8A5A2B] hover:text-[#241A16] uppercase tracking-wider flex items-center justify-between transition-colors cursor-pointer w-full"
                >
                  <span>Book for this occasion</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C89D74]" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
