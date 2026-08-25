import React from 'react';
import { Calendar, MessageCircle, Phone, Sparkles } from 'lucide-react';
import { BUSINESS_INFO } from '../data/salonData';

interface FinalConversionProps {
  onOpenBooking: () => void;
  onOpenWhatsApp: () => void;
}

export const FinalConversion: React.FC<FinalConversionProps> = ({ onOpenBooking, onOpenWhatsApp }) => {
  return (
    <section className="py-24 sm:py-32 bg-[#1A120E] text-[#FAF7F2] relative overflow-hidden">
      {/* Soft Luxury Glows */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#C89D74]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-[#8A5A2B]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FAF7F2]/10 border border-[#C89D74]/40 text-[#E6D4CB] text-xs uppercase tracking-[0.3em] font-semibold mb-6">
          <Sparkles className="w-3.5 h-3.5 text-[#C89D74]" />
          <span>YOUR APPOINTMENT · YOUR HOME · YOUR COMFORT</span>
        </div>

        <h2 className="font-serif-luxury text-4xl sm:text-6xl md:text-7xl font-light text-[#FAF7F2] tracking-tight leading-[1.08] mb-6">
          DON'T GO TO THE SALON.
          <br />
          <span className="italic font-normal text-[#E8D6CE]">BRING THE GLAM HOME.</span>
        </h2>

        <p className="text-sm sm:text-lg text-[#D9C8BE] font-light max-w-2xl mx-auto leading-relaxed mb-10">
          Professional beauty services, personalized for you and delivered to your doorstep in Lucknow.
        </p>

        {/* 3 High-Conversion Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-xl mx-auto">
          <button
            onClick={onOpenBooking}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#C89D74] hover:bg-[#B88E3E] text-[#241A16] text-xs sm:text-sm font-semibold tracking-widest uppercase transition-all duration-300 transform hover:-translate-y-0.5 shadow-xl shadow-[#C89D74]/20 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Calendar className="w-4 h-4 text-[#241A16]" />
            <span>BOOK HOME SERVICE</span>
          </button>

          <button
            onClick={onOpenWhatsApp}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#1F5438] hover:bg-[#163E29] text-[#FAF7F2] text-xs sm:text-sm font-semibold tracking-widest uppercase transition-all flex items-center justify-center gap-2 shadow-lg cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WHATSAPP US</span>
          </button>

          <a
            href={`tel:${BUSINESS_INFO.phone}`}
            className="w-full sm:w-auto px-7 py-4 rounded-full bg-transparent hover:bg-[#FAF7F2]/10 text-[#FAF7F2] border border-[#E6D4CB]/40 text-xs sm:text-sm font-semibold tracking-widest uppercase transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Phone className="w-4 h-4 text-[#C89D74]" />
            <span>CALL NOW</span>
          </a>
        </div>

        {/* Trust Badges */}
        <div className="mt-14 pt-8 border-t border-[#FAF7F2]/10 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs text-[#D9C8BE] font-light">
          <div>★ 4.8 / 5 Rated by Lucknow Clients</div>
          <div>• 100% Sanitized Tools & Kits</div>
          <div>• Nail Extensions From ₹1,499</div>
          <div>• Direct In-Home Technician Visits</div>
        </div>
      </div>
    </section>
  );
};
