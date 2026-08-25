import React, { useState } from 'react';
import { SERVICES_LIST } from '../data/salonData';
import { Sparkles, Calendar, ArrowRight, Check, AlertCircle, MessageCircle } from 'lucide-react';

interface ServiceDiscoveryProps {
  onOpenBooking: (serviceName?: string) => void;
  onOpenWhatsApp: (serviceName?: string) => void;
}

export const ServiceDiscovery: React.FC<ServiceDiscoveryProps> = ({ onOpenBooking, onOpenWhatsApp }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Services' },
    { id: 'nails', label: 'Nails & Art' },
    { id: 'hand-foot', label: 'Hand & Foot Care' },
    { id: 'lashes', label: 'Lashes' },
    { id: 'relaxation', label: 'Relaxation' },
    { id: 'bridal', label: 'Bridal' },
    { id: 'beauty', label: 'Home Parlour' },
  ];

  const filteredServices = activeCategory === 'all'
    ? SERVICES_LIST
    : SERVICES_LIST.filter((s) => s.category === activeCategory);

  return (
    <section id="services" className="py-20 sm:py-28 bg-[#FAF7F2] text-[#241A16] border-b border-[#E6D4CB]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-block text-xs uppercase tracking-[0.25em] font-semibold text-[#8A5A2B] bg-[#EFE4D6] px-3.5 py-1.5 rounded-full border border-[#D9C8BE] mb-3">
            COMPLETE MENU
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-light text-[#241A16] tracking-tight mb-4">
            LUXURY SERVICES AT YOUR HOME
          </h2>
          <p className="text-sm sm:text-base text-[#635147] font-light max-w-2xl mx-auto">
            Choose from our curated collection of professional salon and nail treatments, delivered directly to your doorstep in Lucknow.
          </p>

          {/* Filter Categories Pill Strip */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mt-8">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 sm:px-5 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-200 cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-[#241A16] text-[#FAF7F2] shadow-md scale-105'
                    : 'bg-[#FFFFFF] text-[#635147] border border-[#E6D4CB] hover:border-[#C89D74] hover:text-[#241A16]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="bg-[#FFFFFF] rounded-2xl border border-[#E6D4CB] hover:border-[#C89D74] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              {/* Image Preview */}
              <div className="h-52 overflow-hidden relative bg-[#241A16]">
                <img
                  src={service.image}
                  alt={service.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                {service.isHero && (
                  <div className="absolute top-3 left-3 bg-[#241A16]/90 backdrop-blur-sm text-[#FAF7F2] px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border border-[#C89D74]/40">
                    ★ Most Requested
                  </div>
                )}
                <div className="absolute bottom-3 right-3 bg-[#FAF7F2]/95 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-[#241A16] border border-[#E6D4CB] shadow">
                  {service.priceDisplay}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif-luxury text-xl font-semibold text-[#241A16] mb-2 group-hover:text-[#8A5A2B] transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#635147] font-light leading-relaxed mb-4">
                    {service.description}
                  </p>

                  {/* Included features tags */}
                  {service.features && (
                    <div className="space-y-1.5 mb-6 pt-3 border-t border-[#FAF7F2]">
                      {service.features.map((feat, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-[11px] text-[#4A3831]">
                          <Check className="w-3.5 h-3.5 text-[#C89D74] shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Bottom Action Footer */}
                <div className="pt-4 border-t border-[#FAF7F2] flex items-center justify-between gap-2">
                  <button
                    onClick={() => onOpenBooking(service.name)}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-[#241A16] hover:bg-[#382A24] text-[#FAF7F2] text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#C89D74]" />
                    <span>Book Service</span>
                  </button>

                  <button
                    onClick={() => onOpenWhatsApp(service.name)}
                    className="p-2.5 rounded-xl border border-[#BDE3CC] bg-[#E8F5EE] text-[#1F5438] hover:bg-[#D3EEDD] transition-colors cursor-pointer"
                    title="Enquire on WhatsApp"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pricing Transparency & Location Disclaimer */}
        <div className="mt-14 p-6 rounded-2xl bg-[#EFE4D6]/70 border border-[#D9C8BE] max-w-4xl mx-auto flex items-start gap-4">
          <AlertCircle className="w-5 h-5 text-[#8A5A2B] shrink-0 mt-0.5" />
          <div className="text-xs text-[#5C453B] leading-relaxed">
            <span className="font-semibold text-[#241A16] block mb-1">
              Transparent Pricing & Booking Notice
            </span>
            Confirmed listing starting price: <strong className="text-[#241A16]">Nail Extensions from ₹1,499</strong>. Final pricing for other customized nail art, lashes, or package combinations varies depending on complexity, specific products, and service requirements. Please confirm exact quotes before booking confirmation.
          </div>
        </div>
      </div>
    </section>
  );
};
