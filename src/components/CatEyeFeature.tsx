import React from 'react';
import { Sparkles, MessageCircle, Star } from 'lucide-react';

interface CatEyeFeatureProps {
  onOpenWhatsApp: (service?: string) => void;
  onOpenBooking: (service?: string) => void;
}

export const CatEyeFeature: React.FC<CatEyeFeatureProps> = ({ onOpenWhatsApp, onOpenBooking }) => {
  return (
    <section className="py-16 sm:py-24 bg-[#241A16] text-[#FAF7F2] relative overflow-hidden border-b border-[#382A24]">
      {/* Background soft glow elements */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#C89D74]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-[#2D211C] rounded-3xl border border-[#382A24] p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Narrative */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FAF7F2]/10 border border-[#C89D74]/30 text-[#E6D4CB] text-xs uppercase tracking-widest mb-4">
              <Star className="w-3 h-3 text-[#C89D74] fill-current" />
              <span>HIGHLY PRAISED IN CLIENT REVIEWS</span>
            </div>

            <h2 className="font-serif-luxury text-3xl sm:text-5xl font-light text-[#FAF7F2] tracking-tight mb-4">
              THE CAT-EYE LOOK
            </h2>

            <p className="font-serif-luxury text-lg sm:text-2xl text-[#E8D6CE] italic mb-4 font-normal">
              A magnetic, dimensional finish designed to catch the light from every angle.
            </p>

            <p className="text-sm sm:text-base text-[#D9C8BE] leading-relaxed font-light mb-6">
              Using fine magnetic pigment suspended in jewel-tone gel, our technician glides a neodymium wand across the nail to sculpt velvet bands of liquid light. A favorite style frequently highlighted in our verified customer feedback for its mesmerizing depth and durability.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                onClick={() => onOpenWhatsApp('Cat Eye Nails')}
                className="px-6 py-3.5 rounded-full bg-[#C89D74] hover:bg-[#B88E3E] text-[#241A16] text-xs font-semibold tracking-widest uppercase transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                <span>ASK ABOUT CAT-EYE NAILS</span>
              </button>

              <button
                onClick={() => onOpenBooking('Cat Eye Nails')}
                className="px-6 py-3.5 rounded-full bg-transparent hover:bg-[#FAF7F2]/10 text-[#FAF7F2] border border-[#E6D4CB]/40 text-xs font-semibold tracking-widest uppercase transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#C89D74]" />
                <span>REQUEST APPOINTMENT</span>
              </button>
            </div>

            <div className="mt-6 text-[11px] text-[#A8968B] italic">
              * Note: Mentioned in verified reviews. Colors and magnetic variations are confirmed upon booking enquiry.
            </div>
          </div>

          {/* Right Column: Imagery */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#C89D74]/40 aspect-[4/3] sm:aspect-square">
              <img
                src="https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=1000&q=85"
                alt="Cat Eye Magnetic Nail Look by The Glam Home Salon Lucknow"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#241A16]/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-xs text-[#FAF7F2] font-medium bg-[#241A16]/70 backdrop-blur-sm p-3 rounded-xl border border-[#FAF7F2]/10">
                ✨ Velvet refraction under natural Lucknow sunlight
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
