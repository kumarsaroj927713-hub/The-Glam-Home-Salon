import React from 'react';
import { BUSINESS_INFO } from '../data/salonData';
import { MapPin, Phone, MessageCircle, Clock, Calendar, ExternalLink, Navigation } from 'lucide-react';

interface LocationContactProps {
  onOpenBooking: () => void;
  onOpenWhatsApp: () => void;
}

export const LocationContact: React.FC<LocationContactProps> = ({ onOpenBooking, onOpenWhatsApp }) => {
  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#FAF7F2] text-[#241A16] border-b border-[#E6D4CB]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block text-xs uppercase tracking-[0.25em] font-semibold text-[#8A5A2B] bg-[#EFE4D6] px-3.5 py-1.5 rounded-full border border-[#D9C8BE] mb-3">
            GET IN TOUCH
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl lg:text-6xl font-light text-[#241A16] tracking-tight mb-3">
            READY TO GET GLAMMED?
          </h2>
          <p className="font-serif-luxury text-xl sm:text-2xl text-[#5C453B] italic font-normal">
            Your home. Your time. Your beauty appointment.
          </p>
        </div>

        {/* Contact & Location Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Business Info Column */}
          <div className="lg:col-span-6 bg-[#FFFFFF] rounded-3xl p-8 sm:p-10 border border-[#E6D4CB] shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-[#241A16] text-[#FAF7F2] flex items-center justify-center font-serif-luxury text-2xl font-bold">
                  G
                </div>
                <div>
                  <h3 className="font-serif-luxury text-2xl font-semibold text-[#241A16]">
                    {BUSINESS_INFO.name}
                  </h3>
                  <div className="text-xs text-[#735A4F] uppercase tracking-wider font-medium">
                    {BUSINESS_INFO.hindiName} · Lucknow Home Beauty
                  </div>
                </div>
              </div>

              {/* Info Items */}
              <div className="space-y-4 mb-8 text-xs sm:text-sm text-[#4A3831]">
                <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[#FAF7F2] border border-[#E6D4CB]">
                  <MapPin className="w-5 h-5 text-[#C89D74] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[#241A16] font-semibold">HQ Reference Location:</strong>
                    <span>{BUSINESS_INFO.address}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[#FAF7F2] border border-[#E6D4CB]">
                  <Clock className="w-5 h-5 text-[#C89D74] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[#241A16] font-semibold">Operational Hours:</strong>
                    <span>Daily: {BUSINESS_INFO.hours} (Appointments scheduled in advance)</span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[#FAF7F2] border border-[#E6D4CB]">
                  <Phone className="w-5 h-5 text-[#C89D74] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[#241A16] font-semibold">Direct Concierge Phone:</strong>
                    <a href={`tel:${BUSINESS_INFO.phone}`} className="text-[#8A5A2B] font-semibold hover:underline">
                      {BUSINESS_INFO.phone}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 border-t border-[#FAF7F2]">
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="py-3 px-4 rounded-xl bg-[#241A16] hover:bg-[#382A24] text-[#FAF7F2] text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow cursor-pointer text-center"
              >
                <Phone className="w-3.5 h-3.5 text-[#C89D74]" />
                <span>CALL NOW</span>
              </a>

              <button
                onClick={onOpenWhatsApp}
                className="py-3 px-4 rounded-xl bg-[#1F5438] hover:bg-[#163E29] text-[#FAF7F2] text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow cursor-pointer"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WHATSAPP</span>
              </button>

              <button
                onClick={onOpenBooking}
                className="py-3 px-4 rounded-xl bg-[#C89D74] hover:bg-[#B88E3E] text-[#241A16] text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>BOOK HOME</span>
              </button>
            </div>
          </div>

          {/* Interactive Map Visual Column */}
          <div className="lg:col-span-6 bg-[#FFFFFF] rounded-3xl p-8 sm:p-10 border border-[#E6D4CB] shadow-xl flex flex-col justify-between relative overflow-hidden">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs uppercase tracking-widest font-semibold text-[#8A5A2B] flex items-center gap-1.5">
                  <Navigation className="w-3.5 h-3.5 text-[#C89D74]" />
                  <span>Serving Gomti Nagar & Lucknow</span>
                </span>
                <span className="text-xs font-semibold text-[#2F6B4F] bg-[#E8F5EE] px-2.5 py-0.5 rounded-full">
                  Mobile Service Active
                </span>
              </div>

              <h3 className="font-serif-luxury text-2xl font-semibold text-[#241A16] mb-3">
                The Salon Comes To Your Doorstep
              </h3>

              <p className="text-xs sm:text-sm text-[#635147] font-light leading-relaxed mb-6">
                Even though we are a dedicated home-service business, you can view our verified registered hub near Shaheed Chandrashekhar Azad Chowk, Viram Khand on Google Maps.
              </p>

              {/* Styled Map Graphic Representation */}
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative rounded-2xl overflow-hidden h-52 bg-[#EFE4D6] border border-[#D9C8BE] flex items-center justify-center p-4 group cursor-pointer block"
              >
                <img
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=80"
                  alt="Lucknow Gomti Nagar map backdrop"
                  className="absolute inset-0 w-full h-full object-cover opacity-30 grayscale group-hover:scale-105 transition-transform duration-500"
                />
                <div className="relative z-10 text-center p-4 bg-[#FFFFFF]/95 backdrop-blur-md rounded-xl border border-[#C89D74]/40 shadow-md group-hover:border-[#C89D74] transition-all">
                  <MapPin className="w-6 h-6 text-[#C89D74] mx-auto mb-1 animate-bounce" />
                  <div className="font-serif-luxury text-base font-bold text-[#241A16]">
                    Viram Khand, Gomti Nagar
                  </div>
                  <div className="text-[11px] text-[#735A4F]">Near Shaheed Azad Chowk · Lucknow 226010</div>
                  <div className="mt-2 inline-flex items-center gap-1 text-[10px] uppercase tracking-wider font-semibold text-[#8A5A2B] bg-[#FAF7F2] px-2.5 py-1 rounded-full border border-[#D9C8BE]">
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </div>
                </div>
              </a>
            </div>

            <div className="mt-6 pt-4 border-t border-[#FAF7F2] flex items-center justify-between">
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#8A5A2B] hover:text-[#241A16] uppercase tracking-wider transition-colors cursor-pointer"
              >
                <MapPin className="w-3.5 h-3.5 text-[#C89D74]" />
                <span>OPEN IN GOOGLE MAPS APP</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8A5A2B] hover:text-[#241A16] uppercase tracking-wider transition-colors cursor-pointer"
              >
                <span>INSTAGRAM</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
