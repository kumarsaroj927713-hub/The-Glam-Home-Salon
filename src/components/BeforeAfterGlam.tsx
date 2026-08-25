import React, { useState } from 'react';
import { Sparkles, MoveHorizontal, CheckCircle2, Star, Calendar } from 'lucide-react';

interface BeforeAfterGlamProps {
  onOpenBooking: () => void;
}

export const BeforeAfterGlam: React.FC<BeforeAfterGlamProps> = ({ onOpenBooking }) => {
  const [sliderPosition, setSliderPosition] = useState(52);
  const [isDragging, setIsDragging] = useState(false);

  const handleSliderMove = (clientX: number, rect: DOMRect) => {
    const offsetX = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (offsetX / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (e.touches[0]) {
      handleSliderMove(e.touches[0].clientX, rect);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isDragging || e.buttons === 1) {
      const rect = e.currentTarget.getBoundingClientRect();
      handleSliderMove(e.clientX, rect);
    }
  };

  return (
    <section className="py-20 sm:py-28 bg-[#FAF7F2] text-[#241A16] border-b border-[#E6D4CB]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] font-semibold text-[#8A5A2B] bg-[#EFE4D6] px-4 py-1.5 rounded-full border border-[#D9C8BE] mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#B88E3E]" />
            <span>INSTANT VISUAL PROOF</span>
          </div>

          <h2 className="font-serif-luxury text-3xl sm:text-5xl lg:text-6xl font-light text-[#241A16] tracking-tight mb-3">
            THE AT-HOME TRANSFORMATION.
          </h2>

          <p className="font-serif-luxury text-lg sm:text-2xl text-[#6B5346] italic font-normal">
            Drag the interactive slider to experience the salon-quality difference.
          </p>
        </div>

        {/* Interactive Comparison Split Card */}
        <div className="max-w-4xl mx-auto bg-[#FFFFFF] rounded-3xl p-4 sm:p-8 border border-[#E6D4CB] shadow-xl">
          <div
            className="relative rounded-2xl overflow-hidden h-[380px] sm:h-[460px] select-none cursor-ew-resize border border-[#D9C8BE]"
            onMouseDown={() => setIsDragging(true)}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
          >
            {/* After Image (Full width background) */}
            <img
              src="https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1200&q=85"
              alt="After luxury nail extensions and cat-eye art"
              className="absolute inset-0 w-full h-full object-cover"
              draggable={false}
            />

            {/* After Tag (Top Right) */}
            <div className="absolute top-4 right-4 z-10 bg-[#241A16]/90 backdrop-blur-md text-[#FAF7F2] text-xs font-semibold px-3.5 py-1.5 rounded-full border border-[#C89D74]/50 shadow-md">
              AFTER: Velvet Cat-Eye Glam
            </div>

            {/* Before Image (Clipped with sliderPosition) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <img
                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=85"
                alt="Before home salon care"
                className="absolute inset-0 w-full h-full object-cover max-w-none"
                style={{ width: '100%', height: '100%' }}
                draggable={false}
              />
              {/* Before Tag (Top Left) */}
              <div className="absolute top-4 left-4 z-10 bg-[#FAF7F2]/90 backdrop-blur-md text-[#241A16] text-xs font-semibold px-3.5 py-1.5 rounded-full border border-[#E6D4CB] shadow-md">
                BEFORE: Natural Nails
              </div>
            </div>

            {/* Divider Line & Handle */}
            <div
              className="absolute top-0 bottom-0 z-20 pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="w-[3px] h-full bg-[#FAF7F2] shadow-[0_0_10px_rgba(0,0,0,0.5)] relative">
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-[#241A16] border-2 border-[#C89D74] shadow-2xl flex items-center justify-center text-[#FAF7F2]">
                  <MoveHorizontal className="w-5 h-5 text-[#C89D74]" />
                </div>
              </div>
            </div>
          </div>

          {/* Quick Info Points */}
          <div className="mt-6 pt-6 border-t border-[#FAF7F2] grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div className="flex items-center justify-center gap-2 text-xs text-[#523F35]">
              <CheckCircle2 className="w-4 h-4 text-[#C89D74]" />
              <span>Zero salon rush or traffic</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-xs text-[#523F35]">
              <CheckCircle2 className="w-4 h-4 text-[#C89D74]" />
              <span>3-4 weeks chip-resistant durability</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-xs text-[#523F35]">
              <CheckCircle2 className="w-4 h-4 text-[#C89D74]" />
              <span>100% sterile tools unpacked before you</span>
            </div>
          </div>

          {/* Action CTA */}
          <div className="mt-6 text-center">
            <button
              onClick={onOpenBooking}
              className="px-8 py-3.5 rounded-full bg-[#241A16] hover:bg-[#382A24] text-[#FAF7F2] text-xs font-semibold uppercase tracking-widest transition-all shadow-md active:scale-95 cursor-pointer inline-flex items-center gap-2"
            >
              <Calendar className="w-4 h-4 text-[#C89D74]" />
              <span>BOOK YOUR HOME TRANSFORMATION</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
