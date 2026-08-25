import React, { useState } from 'react';
import { Sparkles, Calendar, ArrowRight, CheckCircle2 } from 'lucide-react';

interface NailExperienceProps {
  onOpenBooking: (serviceName?: string) => void;
  onOpenWhatsApp: (serviceName?: string) => void;
}

export const NailExperience: React.FC<NailExperienceProps> = ({ onOpenBooking, onOpenWhatsApp }) => {
  const [selectedStyle, setSelectedStyle] = useState<number>(0);

  const nailStyles = [
    {
      title: 'Acrylic Nails',
      tag: 'Sculpted Strength',
      desc: 'Heavy-duty sculpted overlays and length extensions crafted for resilient shape and seamless durability.',
      image: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=900&q=80',
      price: 'Price on Enquiry',
    },
    {
      title: 'Nail Extensions',
      tag: 'Signature Service',
      desc: 'Bespoke gel tip extensions customized into your favorite silhouette (almond, square, coffin).',
      image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=80',
      price: 'From ₹1,499',
    },
    {
      title: 'Nail Art & Accents',
      tag: 'Hand-Crafted Art',
      desc: 'Intricate 3D florals, chrome effects, French ombre, line art, and shimmering gold foil detailing.',
      image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=900&q=80',
      price: 'Price on Enquiry',
    },
    {
      title: 'Cat Eye Nails',
      tag: 'Magnetic Velvet Finish',
      desc: 'Dimensional velvet shine crafted with specialized magnetic particles that refract illumination gracefully.',
      image: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=900&q=80',
      price: 'Price on Enquiry',
    },
    {
      title: 'Nail Repair & Care',
      tag: 'Plate Protection',
      desc: 'Gentle synthetic nail removal, tip repair, crack mending, and cuticle nourishment in your home.',
      image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80',
      price: 'Price on Enquiry',
    },
    {
      title: 'Nail Painting & Polish',
      tag: 'Clean Luxury Refresh',
      desc: 'Precision shaping, clean cuticle maintenance, and long-wear glossy gel or lacquer coatings.',
      image: 'https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=900&q=80',
      price: 'Price on Enquiry',
    }
  ];

  return (
    <section className="py-20 sm:py-28 bg-[#FAF7F2] text-[#241A16] border-b border-[#E6D4CB]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block text-xs uppercase tracking-[0.25em] font-semibold text-[#8A5A2B] bg-[#EFE4D6] px-3.5 py-1.5 rounded-full border border-[#D9C8BE] mb-3">
            BESPOKE HAND ATELIER
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl lg:text-6xl font-light text-[#241A16] tracking-tight mb-4">
            YOUR NAILS. YOUR STYLE.
          </h2>
          <p className="font-serif-luxury text-xl sm:text-2xl text-[#5C453B] italic font-normal">
            Minimal. Elegant. Bold. Completely yours.
          </p>
          <p className="text-xs text-[#735A4F] mt-2 font-light">
            * Custom artwork and complex designs are confirmed individually prior to appointment setup.
          </p>
        </div>

        {/* Interactive Style Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {nailStyles.map((style, idx) => (
            <div
              key={idx}
              className="bg-[#FFFFFF] rounded-2xl overflow-hidden border border-[#E6D4CB] hover:border-[#C89D74] transition-all duration-300 hover:shadow-xl group flex flex-col justify-between"
            >
              <div className="relative h-60 overflow-hidden bg-[#241A16]">
                <img
                  src={style.image}
                  alt={style.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-[#241A16]/80 backdrop-blur-sm text-[#FAF7F2] border border-[#FAF7F2]/20">
                    {style.tag}
                  </span>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-serif-luxury text-xl font-semibold text-[#241A16]">
                      {style.title}
                    </h3>
                    <span className="text-xs font-semibold text-[#8A5A2B] bg-[#EFE4D6] px-2.5 py-0.5 rounded-full">
                      {style.price}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#635147] leading-relaxed font-light mb-6">
                    {style.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#FAF7F2] flex items-center justify-between">
                  <button
                    onClick={() => onOpenBooking(style.title)}
                    className="text-xs font-semibold text-[#241A16] hover:text-[#8A5A2B] uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>Request Booking</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#C89D74]" />
                  </button>

                  <button
                    onClick={() => onOpenWhatsApp(style.title)}
                    className="text-[11px] font-semibold text-[#1F5438] hover:underline"
                  >
                    Ask on WhatsApp
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
