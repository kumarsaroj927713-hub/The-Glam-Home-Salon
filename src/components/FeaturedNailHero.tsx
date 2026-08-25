import React from 'react';
import { Sparkles, Calendar, Check, Star, ShieldCheck } from 'lucide-react';

interface FeaturedNailHeroProps {
  onOpenBooking: (serviceName?: string) => void;
}

export const FeaturedNailHero: React.FC<FeaturedNailHeroProps> = ({ onOpenBooking }) => {
  return (
    <section id="nails-featured" className="py-20 sm:py-28 bg-[#FAF7F2] text-[#241A16] border-b border-[#E6D4CB]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FFFFFF] rounded-3xl border border-[#E6D4CB] shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Visual Column */}
          <div className="lg:col-span-6 relative min-h-[380px] lg:min-h-[520px] overflow-hidden bg-[#241A16]">
            <img
              src="https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1200&q=85"
              alt="Luxury Nail Extensions at home in Lucknow"
              className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute top-6 left-6">
              <span className="px-4 py-1.5 rounded-full bg-[#241A16]/90 backdrop-blur-md text-[#FAF7F2] text-xs font-semibold tracking-widest uppercase border border-[#C89D74]/50">
                ★ SIGNATURE HERO SERVICE
              </span>
            </div>

            {/* Confirmed Price Ribbon Badge */}
            <div className="absolute bottom-6 right-6 left-6 sm:left-auto bg-[#FAF7F2]/95 backdrop-blur-md p-4 rounded-2xl border border-[#E6D4CB] shadow-lg">
              <div className="text-[11px] font-semibold text-[#8A5A2B] uppercase tracking-wider">
                Confirmed Starting Price
              </div>
              <div className="font-serif-luxury text-2xl font-bold text-[#241A16]">
                From ₹1,499
              </div>
              <div className="text-[10px] text-[#735A4F]">Includes nail prep & extension set</div>
            </div>
          </div>

          {/* Right Narrative & Booking Details */}
          <div className="lg:col-span-6 p-8 sm:p-12 lg:p-14 flex flex-col justify-between">
            <div>
              <div className="inline-block text-xs uppercase tracking-[0.25em] font-semibold text-[#8A5A2B] bg-[#EFE4D6] px-3.5 py-1 rounded-full border border-[#D9C8BE] mb-4">
                HOME NAIL STUDIO
              </div>

              <h2 className="font-serif-luxury text-3xl sm:text-5xl font-light text-[#241A16] tracking-tight leading-tight mb-4">
                NAILS THAT MAKE
                <br />
                <span className="italic font-normal text-[#8A5A2B]">A STATEMENT.</span>
              </h2>

              <p className="text-sm sm:text-base text-[#635147] leading-relaxed font-light mb-8">
                From elegant everyday styles to statement nail art, enjoy a professional nail experience without leaving home. Our artist sets up sterilized lamps, precision tools, and high-shine finishes at your dining or dressing table.
              </p>

              {/* What is Included */}
              <div className="space-y-3.5 mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#EFE4D6] flex items-center justify-center text-[#8A5A2B] shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-[#241A16] uppercase tracking-wide">Custom Shapes & Length:</span>
                    <span className="text-xs text-[#635147] ml-1">Almond, Coffin, Stiletto, Square, or Oval.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#EFE4D6] flex items-center justify-center text-[#8A5A2B] shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-[#241A16] uppercase tracking-wide">High-Grade Durability:</span>
                    <span className="text-xs text-[#635147] ml-1">Chip-resistant, salon-strength finish lasting 3 to 4+ weeks.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#EFE4D6] flex items-center justify-center text-[#8A5A2B] shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-[#241A16] uppercase tracking-wide">Sanitized In-Home Setup:</span>
                    <span className="text-xs text-[#635147] ml-1">Sterilized tools, disposable buffers, and clean table mats.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom CTA Block */}
            <div className="pt-6 border-t border-[#E6D4CB] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <div>
                <div className="text-[11px] uppercase tracking-wider text-[#735A4F]">Nail Extension Service</div>
                <div className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#241A16]">
                  From ₹1,499
                </div>
              </div>

              <button
                onClick={() => onOpenBooking('Nail Extension')}
                className="px-8 py-4 rounded-full bg-[#241A16] hover:bg-[#382A24] text-[#FAF7F2] text-xs sm:text-sm font-semibold tracking-widest uppercase transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-[#C89D74]" />
                <span>BOOK NAIL EXTENSIONS</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
