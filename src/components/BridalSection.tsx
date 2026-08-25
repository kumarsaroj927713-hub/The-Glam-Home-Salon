import React from 'react';
import { Crown, Sparkles, MessageCircle, Calendar, CheckCircle2, Heart } from 'lucide-react';

interface BridalSectionProps {
  onOpenBooking: (serviceName?: string) => void;
  onOpenWhatsApp: (serviceName?: string) => void;
}

export const BridalSection: React.FC<BridalSectionProps> = ({ onOpenBooking, onOpenWhatsApp }) => {
  const bridalOfferings = [
    {
      title: 'Bespoke Bridal Nail Extensions',
      desc: 'Extravagant lengths tailored with intricate rhinestones, gold foil, and wedding motifs.',
      image: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Bridal Eyelash Artistry',
      desc: 'Tear-proof, feather-soft volume lashes that stay picture-perfect through every wedding ritual.',
      image: 'https://images.unsplash.com/photo-1583001931096-959e9a1a6223?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Pre-Wedding Spa & Hands Pamper',
      desc: 'Deep relaxing manicures and soothing massage for the bride and immediate family.',
      image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=600&q=80'
    },
  ];

  return (
    <section id="bridal" className="py-20 sm:py-28 bg-[#241A16] text-[#FAF7F2] relative overflow-hidden border-b border-[#382A24]">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#C89D74]/15 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Editorial Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] font-semibold text-[#E6D4CB] bg-[#FAF7F2]/10 px-4 py-1.5 rounded-full border border-[#C89D74]/40 mb-4">
            <Crown className="w-3.5 h-3.5 text-[#C89D74]" />
            <span>THE BRIDAL ATELIER</span>
          </div>

          <h2 className="font-serif-luxury text-3xl sm:text-5xl lg:text-6xl font-light text-[#FAF7F2] tracking-tight leading-tight mb-4">
            BRIDAL GLAM,
            <br />
            <span className="italic font-normal text-[#E8D6CE]">WITHOUT LEAVING HOME.</span>
          </h2>

          <p className="text-sm sm:text-base text-[#D9C8BE] leading-relaxed font-light max-w-2xl mx-auto">
            From intimate pre-wedding appointments to your special-day beauty preparation, bring professional beauty services directly to your doorstep in Lucknow.
          </p>
        </div>

        {/* 3 Bridal Spotlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-14">
          {bridalOfferings.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#2D211C] rounded-2xl overflow-hidden border border-[#382A24] hover:border-[#C89D74]/70 transition-all duration-300 group flex flex-col justify-between"
            >
              <div className="h-56 overflow-hidden relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-[0.9]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2D211C] via-transparent to-transparent" />
              </div>
              <div className="p-6">
                <h3 className="font-serif-luxury text-xl font-medium text-[#FAF7F2] mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#D9C8BE] font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Plan Bridal Service Action Box */}
        <div className="bg-gradient-to-r from-[#2D211C] via-[#382A24] to-[#2D211C] rounded-3xl p-8 sm:p-12 border border-[#C89D74]/40 text-center max-w-4xl mx-auto shadow-2xl">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Heart className="w-4 h-4 text-[#C89D74] fill-current" />
            <span className="text-xs uppercase tracking-widest font-semibold text-[#E6D4CB]">
              Tailored Bridal Consultations
            </span>
          </div>

          <h3 className="font-serif-luxury text-2xl sm:text-4xl text-[#FAF7F2] font-light mb-4">
            Plan Your Intimate Wedding Glam
          </h3>

          <p className="text-xs sm:text-sm text-[#D9C8BE] font-light max-w-xl mx-auto mb-6">
            Services include customized bridal nail extensions, 3D charm art, lash enhancements, manicure sessions, and family beauty packages delivered to your home or hotel suite in Lucknow.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => onOpenWhatsApp('Bridal Consultation')}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#C89D74] hover:bg-[#B88E3E] text-[#241A16] text-xs font-semibold tracking-widest uppercase transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg"
            >
              <MessageCircle className="w-4 h-4" />
              <span>PLAN YOUR BRIDAL SERVICE</span>
            </button>

            <button
              onClick={() => onOpenBooking('Bridal Services')}
              className="w-full sm:w-auto px-7 py-4 rounded-full bg-transparent hover:bg-[#FAF7F2]/10 text-[#FAF7F2] border border-[#E6D4CB]/40 text-xs font-semibold tracking-widest uppercase transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-[#C89D74]" />
              <span>REQUEST BRIDAL BOOKING</span>
            </button>
          </div>

          <div className="mt-6 pt-4 border-t border-[#FAF7F2]/10 text-[11px] text-[#A8968B] italic">
            * Important: Custom bridal services are subject to consultation and availability. Please book in advance for peak wedding dates in Lucknow.
          </div>
        </div>
      </div>
    </section>
  );
};
