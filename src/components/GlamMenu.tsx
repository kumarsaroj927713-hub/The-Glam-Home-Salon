import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, Check, Heart, Eye, Crown, Shield } from 'lucide-react';
import { GlamTheme } from '../types';

interface GlamMenuProps {
  onOpenBooking: (serviceName?: string) => void;
}

export const GlamMenu: React.FC<GlamMenuProps> = ({ onOpenBooking }) => {
  const [activeTheme, setActiveTheme] = useState<GlamTheme>('nails');

  const themeData: Record<GlamTheme, {
    title: string;
    tagline: string;
    description: string;
    startingPrice: string;
    cta: string;
    accentColor: string;
    bgImage: string;
    previewImages: string[];
    highlights: string[];
    preselectService: string;
  }> = {
    nails: {
      title: 'THE NAIL ATELIER',
      tagline: 'Sculpted Lengths · Magnetic Cat Eye · High-Gloss Art',
      description: 'Experience Lucknow\'s favorite home nail service. From timeless nude extensions to dimensional cat-eye magnetic sets and 3D floral art, crafted with sterile implements right on your table.',
      startingPrice: 'Nail Extensions From ₹1,499',
      cta: 'BOOK NAIL ATELIER',
      accentColor: '#C89D74',
      bgImage: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1200&q=80',
      previewImages: [
        'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=600&q=80'
      ],
      highlights: ['Gel & Acrylic Extensions', 'Cat Eye Magnetic Shimmer', 'Handcrafted 3D Charms', 'Damage-Free Safe Removal'],
      preselectService: 'Nail Extension'
    },
    lashes: {
      title: 'THE LASH SANCTUARY',
      tagline: 'Feather-Light Volume · Natural Lift · Zero Mascara Need',
      description: 'Custom lash mappings designed to flatter your natural eye shape. Individually bonded weightless silk fibers that offer a wide-awake, elegant look for weeks.',
      startingPrice: 'Price on Enquiry',
      cta: 'ENQUIRE FOR LASHES',
      accentColor: '#D4A373',
      bgImage: 'https://images.unsplash.com/photo-1583001931096-959e9a1a6223?auto=format&fit=crop&w=1200&q=80',
      previewImages: [
        'https://images.unsplash.com/photo-1583001931096-959e9a1a6223?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=600&q=80'
      ],
      highlights: ['Classic, Hybrid & Russian Sets', 'Featherweight Comfort', 'Hypoallergenic Adhesive', 'Lash Care Consultation'],
      preselectService: 'Eyelash Extensions'
    },
    bridal: {
      title: 'THE BRIDAL SUITE',
      tagline: 'Pre-Wedding Pampering · Intimate Home Suite · Bridal Nail Art',
      description: 'Complete luxury pre-wedding preparation delivered to your home in Lucknow. Enjoy relaxed bridal nail extensions, opulent gold foil art, and grooming without the salon chaos.',
      startingPrice: 'Consultation & Custom Quote',
      cta: 'PLAN BRIDAL SERVICE',
      accentColor: '#B88E3E',
      bgImage: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=1200&q=80',
      previewImages: [
        'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=600&q=80'
      ],
      highlights: ['Custom 3D Bridal Nails', 'Bridesmaids Group Sessions', 'Pre-Wedding Pampering', 'Tailored Consultation'],
      preselectService: 'Bridal Services'
    }
  };

  const current = themeData[activeTheme];

  return (
    <section className="py-20 sm:py-28 bg-[#FAF7F2] text-[#241A16] relative overflow-hidden border-b border-[#E6D4CB]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] font-semibold text-[#8A5A2B] bg-[#EFE4D6] px-4 py-1.5 rounded-full border border-[#D9C8BE] mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#C89D74]" />
            <span>INTERACTIVE CATALOGUE</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-light text-[#241A16] tracking-tight">
            EXPLORE THE GLAM EXPERIENCE
          </h2>
          <p className="text-sm sm:text-base text-[#635147] mt-3 font-light">
            Select a service universe to transform your visual lookbook.
          </p>

          {/* Interactive Switcher Buttons */}
          <div className="mt-8 inline-flex p-1.5 rounded-full bg-[#EFE4D6] border border-[#D9C8BE] shadow-inner">
            <button
              onClick={() => setActiveTheme('nails')}
              className={`px-6 sm:px-8 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                activeTheme === 'nails'
                  ? 'bg-[#241A16] text-[#FAF7F2] shadow-md'
                  : 'text-[#635147] hover:text-[#241A16]'
              }`}
            >
              <Heart className="w-3.5 h-3.5" />
              <span>NAILS</span>
            </button>
            <button
              onClick={() => setActiveTheme('lashes')}
              className={`px-6 sm:px-8 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                activeTheme === 'lashes'
                  ? 'bg-[#241A16] text-[#FAF7F2] shadow-md'
                  : 'text-[#635147] hover:text-[#241A16]'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>LASHES</span>
            </button>
            <button
              onClick={() => setActiveTheme('bridal')}
              className={`px-6 sm:px-8 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                activeTheme === 'bridal'
                  ? 'bg-[#241A16] text-[#FAF7F2] shadow-md'
                  : 'text-[#635147] hover:text-[#241A16]'
              }`}
            >
              <Crown className="w-3.5 h-3.5" />
              <span>BRIDAL</span>
            </button>
          </div>
        </div>

        {/* Dynamic Catalogue Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTheme}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.45 }}
            className="bg-[#241A16] rounded-3xl overflow-hidden shadow-2xl border border-[#382A24] text-[#FAF7F2] grid grid-cols-1 lg:grid-cols-12 min-h-[500px]"
          >
            {/* Left Narrative / Details Column */}
            <div className="lg:col-span-6 p-8 sm:p-12 lg:p-14 flex flex-col justify-between relative z-10">
              <div>
                <div className="inline-block text-xs uppercase tracking-[0.25em] font-semibold text-[#C89D74] border-b border-[#C89D74]/40 pb-1 mb-4">
                  {current.tagline}
                </div>
                <h3 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-light text-[#FAF7F2] tracking-wide mb-4">
                  {current.title}
                </h3>
                <p className="text-sm sm:text-base text-[#D9C8BE] leading-relaxed font-light mb-8">
                  {current.description}
                </p>

                {/* Highlights List */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {current.highlights.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-xs text-[#FAF7F2] font-medium">
                      <div className="w-4 h-4 rounded-full bg-[#C89D74]/20 flex items-center justify-center text-[#C89D74] shrink-0">
                        <Check className="w-3 h-3" />
                      </div>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-[#382A24] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-[#A8968B]">Starting Experience</div>
                  <div className="font-serif-luxury text-xl sm:text-2xl font-semibold text-[#FAF7F2]">
                    {current.startingPrice}
                  </div>
                </div>

                <button
                  onClick={() => onOpenBooking(current.preselectService)}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#C89D74] hover:bg-[#B88E3E] text-[#241A16] text-xs font-semibold tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-[#C89D74]/20 cursor-pointer"
                >
                  <span>{current.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Right Visual Image Showcase */}
            <div className="lg:col-span-6 relative min-h-[340px] lg:min-h-full bg-[#1A120E] overflow-hidden">
              <img
                src={current.bgImage}
                alt={current.title}
                className="w-full h-full object-cover object-center brightness-[0.85] transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#241A16] via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#241A16] lg:via-transparent lg:to-transparent" />

              {/* Inset Mini Thumbnails */}
              <div className="absolute bottom-4 right-4 left-4 sm:left-auto flex items-center gap-2.5 p-2 rounded-2xl bg-[#241A16]/80 backdrop-blur-md border border-[#FAF7F2]/10">
                {current.previewImages.map((thumb, idx) => (
                  <div key={idx} className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden border border-[#C89D74]/40 shrink-0">
                    <img src={thumb} alt="Preview look" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
