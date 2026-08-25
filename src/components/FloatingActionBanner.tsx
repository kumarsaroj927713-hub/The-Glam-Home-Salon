import React from 'react';
import { Phone, MessageCircle, Calendar, Sparkles } from 'lucide-react';
import { BUSINESS_INFO } from '../data/salonData';

interface FloatingActionBannerProps {
  onOpenBooking: () => void;
  onOpenWhatsApp: () => void;
}

export const FloatingActionBanner: React.FC<FloatingActionBannerProps> = ({
  onOpenBooking,
  onOpenWhatsApp,
}) => {
  return (
    <>
      {/* Desktop Floating Action Pill (Bottom Right) */}
      <div className="hidden sm:block fixed bottom-6 right-6 z-40">
        <button
          onClick={onOpenBooking}
          className="group flex items-center gap-3 px-6 py-3.5 rounded-full bg-[#241A16] hover:bg-[#382A24] text-[#FAF7F2] text-xs font-semibold uppercase tracking-widest transition-all duration-300 shadow-2xl border border-[#C89D74]/50 cursor-pointer transform hover:-translate-y-1"
        >
          <div className="w-6 h-6 rounded-full bg-[#C89D74] text-[#241A16] flex items-center justify-center">
            <Calendar className="w-3.5 h-3.5" />
          </div>
          <span>BOOK AT HOME</span>
          <span className="w-2 h-2 rounded-full bg-[#34D399] animate-pulse"></span>
        </button>
      </div>

      {/* Mobile Sticky Bottom Action Bar (CALL | WHATSAPP | BOOK) */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-lg border-t border-[#E6D4CB] p-2.5 shadow-2xl">
        <div className="grid grid-cols-12 gap-2 items-center">
          {/* Call button */}
          <a
            href={`tel:${BUSINESS_INFO.phone}`}
            className="col-span-3 py-2.5 rounded-xl bg-[#FFFFFF] border border-[#E6D4CB] text-[#241A16] text-[11px] font-bold uppercase tracking-wider flex flex-col items-center justify-center gap-1 active:scale-95 transition-transform"
          >
            <Phone className="w-4 h-4 text-[#8A5A2B]" />
            <span>CALL</span>
          </a>

          {/* WhatsApp button */}
          <button
            onClick={onOpenWhatsApp}
            className="col-span-3 py-2.5 rounded-xl bg-[#E8F5EE] border border-[#BDE3CC] text-[#1F5438] text-[11px] font-bold uppercase tracking-wider flex flex-col items-center justify-center gap-1 active:scale-95 transition-transform cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WHATSAPP</span>
          </button>

          {/* Dominant Booking CTA */}
          <button
            onClick={onOpenBooking}
            className="col-span-6 py-3 rounded-xl bg-[#241A16] text-[#FAF7F2] text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 shadow-md active:scale-95 transition-transform border border-[#C89D74]/40 cursor-pointer"
          >
            <Calendar className="w-4 h-4 text-[#C89D74]" />
            <span>BOOK AT HOME</span>
          </button>
        </div>
      </div>
    </>
  );
};
