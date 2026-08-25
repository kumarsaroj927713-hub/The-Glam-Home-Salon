import React from 'react';
import { Sparkles, Calendar, Check, ArrowRight } from 'lucide-react';

interface ManicureSectionProps {
  onOpenBooking: (serviceName?: string) => void;
}

export const ManicureSection: React.FC<ManicureSectionProps> = ({ onOpenBooking }) => {
  const manicureServices = [
    { name: 'Luxury Spa Manicure', desc: 'Botanical hand soak, gentle dead skin scrub, cuticle grooming & deep massage.', tag: 'Spa Care' },
    { name: 'Nail Cut & Precision Filing', desc: 'Shape symmetry, edge smoothing, natural cuticle oil treatment & buff.', tag: 'Essential' },
    { name: 'Gel / Lacquer Polish Change', desc: 'Fresh coat of high-shine long-wear polish in your choice of shade.', tag: 'Refresh' },
    { name: 'Nail Repair & Crack Treatment', desc: 'Silk wrap crack mending and reinforcement to save natural nails.', tag: 'Care' },
    { name: 'Synthetic Nail Removal', desc: 'Safe, non-damaging acetone wrap soak-off with plate rehydration.', tag: 'Safe Removal' },
    { name: 'Callus & Foot Smoothing', desc: 'Targeted heel softening treatment and nourishing balm seal at home.', tag: 'Foot Care' },
  ];

  return (
    <section className="py-20 sm:py-28 bg-[#FAF7F2] text-[#241A16] border-b border-[#E6D4CB]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Narrative & Services Grid */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="inline-block text-xs uppercase tracking-[0.25em] font-semibold text-[#8A5A2B] bg-[#EFE4D6] px-3.5 py-1.5 rounded-full border border-[#D9C8BE] mb-4">
              HAND & FOOT SANCTUARY
            </div>

            <h2 className="font-serif-luxury text-3xl sm:text-5xl font-light text-[#241A16] tracking-tight leading-tight mb-4">
              LITTLE DETAILS.
              <br />
              <span className="italic font-normal text-[#8A5A2B]">BEAUTIFUL HANDS.</span>
            </h2>

            <p className="text-sm sm:text-base text-[#635147] leading-relaxed font-light mb-8">
              A serene spa experience brought to your favorite chair. From restorative hand massages to precision cuticle work and gentle callus removal, your hands receive thorough, gentle rejuvenation.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {manicureServices.map((srv, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6D4CB] hover:border-[#C89D74] transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <h3 className="font-serif-luxury text-base font-semibold text-[#241A16]">
                        {srv.name}
                      </h3>
                      <span className="text-[10px] uppercase font-semibold text-[#8A5A2B] bg-[#EFE4D6] px-2 py-0.5 rounded-full">
                        {srv.tag}
                      </span>
                    </div>
                    <p className="text-xs text-[#635147] font-light leading-relaxed mb-3">
                      {srv.desc}
                    </p>
                  </div>
                  <button
                    onClick={() => onOpenBooking(srv.name)}
                    className="text-[11px] font-semibold uppercase tracking-wider text-[#8A5A2B] hover:text-[#241A16] flex items-center gap-1 cursor-pointer"
                  >
                    <span>Book Service</span>
                    <ArrowRight className="w-3 h-3 text-[#C89D74]" />
                  </button>
                </div>
              ))}
            </div>

            <div className="text-xs text-[#735A4F] italic">
              * Price upon enquiry based on package selection. Purely sterile, individualized tool packs used for every appointment.
            </div>
          </div>

          {/* Right Column: Imagery */}
          <div className="lg:col-span-5 order-1 lg:order-2">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-[#E6D4CB] aspect-[4/3] sm:aspect-[4/5] bg-[#241A16]">
              <img
                src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1000&q=85"
                alt="Spa Manicure at Home in Lucknow"
                className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#241A16]/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-xs text-[#FAF7F2] font-light leading-relaxed">
                <span className="font-serif-luxury text-lg italic block text-[#FAF7F2] font-medium mb-1">
                  Pure in-home relaxation
                </span>
                No hurried appointments — just personalized grooming and soothing hand massage in your own quiet space.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
