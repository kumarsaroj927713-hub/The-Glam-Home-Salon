import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Star, Sparkles, Calendar, ChevronDown, CheckCircle2, ShieldCheck, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/salonData';

interface HeroProps {
  onOpenBooking: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative min-h-[92vh] sm:min-h-[95vh] flex items-center justify-center overflow-hidden bg-[#241A16] text-[#FAF7F2]">
      {/* Background Lifestyle Image with Parallax & Luxury Overlay */}
      <div
        className="absolute inset-0 z-0 will-change-transform scale-105"
        style={{
          transform: `translateY(${scrollY * 0.15}px)`,
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=2000&q=85"
          alt="Luxury home beauty salon service experience in Lucknow"
          className="w-full h-full object-cover object-center brightness-[0.42] contrast-[1.08]"
          loading="eager"
        />
        {/* Subtle Luxury Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#241A16] via-[#241A16]/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#241A16]/80 via-[#241A16]/40 to-transparent" />
      </div>

      {/* Main Hero Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center flex flex-col items-center">
        {/* Rating Trust Badge */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FAF7F2]/10 backdrop-blur-md border border-[#C89D74]/40 text-[#FAF7F2] text-xs uppercase tracking-widest mb-6"
        >
          <div className="flex items-center text-[#E5B56A]">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3 h-3 fill-current" />
            ))}
          </div>
          <span className="font-semibold text-[#E6D4CB]">
            ★ {BUSINESS_INFO.googleRating} / 5 · {BUSINESS_INFO.reviewCount} CLIENT REVIEWS
          </span>
          <span className="text-[#C89D74]/60">·</span>
          <span className="hidden sm:inline text-xs text-[#E6D4CB]/80">Lucknow Home Service</span>
        </motion.div>

        {/* Eyebrow Label */}
        <motion.div
          initial={{ opacity: 0, tracking: '0.1em' }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="text-xs sm:text-sm uppercase tracking-[0.3em] font-medium text-[#C89D74] mb-3"
        >
          LUXURY BEAUTY · AT YOUR DOORSTEP
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="font-serif-luxury text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight leading-[1.08] font-light text-[#FAF7F2] max-w-4xl"
        >
          GLAMOUR,
          <br />
          <span className="italic font-normal text-[#E8D6CE]">DELIVERED HOME.</span>
        </motion.h1>

        {/* Self-drawing Decorative Gold Line */}
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 96, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="h-[1.5px] bg-gradient-to-r from-transparent via-[#C89D74] to-transparent my-6"
        />

        {/* Subtitle / Alternate Catchphrase */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="font-serif-luxury text-lg sm:text-2xl text-[#E8D6CE] italic mb-3 font-normal"
        >
          Your beauty appointment, without the journey.
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-sm sm:text-base text-[#D9C8BE] max-w-2xl leading-relaxed mb-9 font-light"
        >
          Professional nail, beauty and personal-care services delivered to your home in Lucknow.
          Sit back, relax and let the glam come to you.
        </motion.p>

        {/* Call to Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.95 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <button
            onClick={onOpenBooking}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#C89D74] hover:bg-[#B88E3E] text-[#241A16] text-xs sm:text-sm font-semibold tracking-widest uppercase transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg shadow-[#C89D74]/20 flex items-center justify-center gap-2 group cursor-pointer"
          >
            <Calendar className="w-4 h-4 text-[#241A16]" />
            <span>BOOK HOME SERVICE</span>
          </button>

          <a
            href="#services"
            className="w-full sm:w-auto px-7 py-4 rounded-full bg-transparent hover:bg-[#FAF7F2]/10 text-[#FAF7F2] border border-[#E6D4CB]/40 text-xs sm:text-sm font-medium tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-[#C89D74]" />
            <span>EXPLORE SERVICES</span>
          </a>
        </motion.div>

        {/* Key Highlights Pill Row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 1.1 }}
          className="mt-12 pt-8 border-t border-[#FAF7F2]/10 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-left w-full max-w-3xl"
        >
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#C89D74] shrink-0" />
            <span className="text-xs text-[#D9C8BE] font-light">Zero Travel & Traffic</span>
          </div>
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#C89D74] shrink-0" />
            <span className="text-xs text-[#D9C8BE] font-light">100% Sanitized Tools</span>
          </div>
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#C89D74] shrink-0" />
            <span className="text-xs text-[#D9C8BE] font-light">Nail Extensions From ₹1,499</span>
          </div>
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#C89D74] shrink-0" />
            <span className="text-xs text-[#D9C8BE] font-light">Gomti Nagar & Lucknow</span>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <div className="mt-10 sm:mt-14 flex flex-col items-center gap-2 text-[10px] tracking-[0.25em] uppercase text-[#C89D74]">
          <span>DISCOVER THE GLAM</span>
          <ChevronDown className="w-4 h-4 animate-bounce text-[#C89D74]" />
        </div>
      </div>
    </section>
  );
};
