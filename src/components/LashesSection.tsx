import React from 'react';
import { Eye, Sparkles, Check, MessageCircle, Calendar } from 'lucide-react';

interface LashesSectionProps {
  onOpenBooking: (serviceName?: string) => void;
  onOpenWhatsApp: (serviceName?: string) => void;
}

export const LashesSection: React.FC<LashesSectionProps> = ({ onOpenBooking, onOpenWhatsApp }) => {
  return (
    <section id="lashes" className="py-20 sm:py-28 bg-[#FAF7F2] text-[#241A16] border-b border-[#E6D4CB]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Visual Artwork */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-[#E6D4CB] aspect-[4/3] sm:aspect-[5/4] bg-[#241A16]">
              <img
                src="https://images.unsplash.com/photo-1583001931096-959e9a1a6223?auto=format&fit=crop&w=1200&q=85"
                alt="Luxury Eyelash Extensions at home in Lucknow"
                className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-4 left-4">
                <span className="px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-[#241A16]/80 backdrop-blur-md text-[#FAF7F2] border border-[#C89D74]/40">
                  LASH ATELIER
                </span>
              </div>
              <div className="absolute bottom-4 left-4 right-4 bg-[#FAF7F2]/90 backdrop-blur-md p-3.5 rounded-xl border border-[#E6D4CB] text-xs text-[#241A16] font-medium flex items-center justify-between">
                <span>Weightless Silk Fibers</span>
                <span className="text-[#8A5A2B] font-semibold">Custom Eye Mapping</span>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative */}
          <div className="lg:col-span-6">
            <div className="inline-block text-xs uppercase tracking-[0.25em] font-semibold text-[#8A5A2B] bg-[#EFE4D6] px-3.5 py-1.5 rounded-full border border-[#D9C8BE] mb-4">
              EYELASH EXTENSIONS
            </div>

            <h2 className="font-serif-luxury text-3xl sm:text-5xl font-light text-[#241A16] tracking-tight leading-tight mb-4">
              EYES THAT SPEAK
              <br />
              <span className="italic font-normal text-[#8A5A2B]">FOR THEMSELVES.</span>
            </h2>

            <p className="text-sm sm:text-base text-[#635147] leading-relaxed font-light mb-6">
              Enhance your everyday look with beautifully styled lashes from the comfort of your home. Whether you desire a whisper-soft natural flutter or full, glamorous hybrid volume, each lash is meticulously placed to complement your natural contours.
            </p>

            {/* Feature points */}
            <div className="space-y-3 mb-8">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-[#EFE4D6] flex items-center justify-center text-[#8A5A2B] shrink-0">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs sm:text-sm text-[#4A3831]">Zero heavy mascara or daily curling needed</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-[#EFE4D6] flex items-center justify-center text-[#8A5A2B] shrink-0">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs sm:text-sm text-[#4A3831]">Hypoallergenic, premium grade bonding adhesive</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-[#EFE4D6] flex items-center justify-center text-[#8A5A2B] shrink-0">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs sm:text-sm text-[#4A3831]">Lash artist brings sanitised cushions & eye mapping tools</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                onClick={() => onOpenWhatsApp('Eyelash Extensions')}
                className="px-7 py-3.5 rounded-full bg-[#241A16] hover:bg-[#382A24] text-[#FAF7F2] text-xs font-semibold tracking-widest uppercase transition-all flex items-center justify-center gap-2 cursor-pointer shadow"
              >
                <MessageCircle className="w-4 h-4 text-[#C89D74]" />
                <span>ENQUIRE FOR LASH SERVICES</span>
              </button>

              <button
                onClick={() => onOpenBooking('Eyelash Extensions')}
                className="px-6 py-3.5 rounded-full bg-transparent hover:bg-[#EFE4D6] text-[#241A16] border border-[#8A5A2B]/40 text-xs font-semibold tracking-widest uppercase transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-[#8A5A2B]" />
                <span>BOOK APPOINTMENT</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
