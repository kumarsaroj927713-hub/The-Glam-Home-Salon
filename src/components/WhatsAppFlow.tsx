import React, { useState } from 'react';
import { MessageCircle, Sparkles, Send, Check } from 'lucide-react';
import { BUSINESS_INFO } from '../data/salonData';

interface WhatsAppFlowProps {
  initialService?: string;
}

export const WhatsAppFlow: React.FC<WhatsAppFlowProps> = ({ initialService = 'Nail Extension' }) => {
  const [service, setService] = useState(initialService);
  const [preferredDate, setPreferredDate] = useState('Tomorrow');
  const [preferredTime, setPreferredTime] = useState('11:00 AM - 01:00 PM');
  const [location, setLocation] = useState('Gomti Nagar, Lucknow');

  const generateWhatsAppUrl = () => {
    const message = `Hello The Glam Home Salon, I would like to book a home beauty service.

Service: ${service}
Preferred Date: ${preferredDate}
Preferred Time: ${preferredTime}
Location: ${location}

Please confirm availability and pricing.`;

    const encoded = encodeURIComponent(message);
    return `https://wa.me/${BUSINESS_INFO.rawPhone}?text=${encoded}`;
  };

  return (
    <section className="py-16 sm:py-20 bg-[#FAF7F2] text-[#241A16] border-b border-[#E6D4CB]/60">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FFFFFF] rounded-3xl p-8 sm:p-12 border border-[#BDE3CC] shadow-xl relative overflow-hidden">
          {/* Subtle green accent ribbon */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#2F6B4F] via-[#C89D74] to-[#2F6B4F]" />

          <div className="text-center max-w-2xl mx-auto mb-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E8F5EE] text-[#1F5438] text-xs font-semibold uppercase tracking-widest mb-3">
              <MessageCircle className="w-4 h-4" />
              <span>DIRECT WHATSAPP CONCIERGE</span>
            </div>

            <h2 className="font-serif-luxury text-3xl sm:text-4xl font-light text-[#241A16] tracking-tight">
              Instant Booking via WhatsApp
            </h2>

            <p className="text-xs sm:text-sm text-[#635147] font-light mt-2">
              Prefer chatting directly? Customize your details below and launch our verified WhatsApp chat with a pre-filled home service request.
            </p>
          </div>

          {/* Quick Customization Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#4A3831] mb-1">
                Requested Service
              </label>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full p-3 rounded-xl bg-[#FAF7F2] border border-[#D9C8BE] text-xs text-[#241A16] focus:outline-none focus:border-[#2F6B4F]"
              >
                <option value="Nail Extension (From ₹1,499)">Nail Extension (From ₹1,499)</option>
                <option value="Acrylic Nails">Acrylic Nails</option>
                <option value="Cat Eye Magnetic Nails">Cat Eye Magnetic Nails</option>
                <option value="Nail Art & Accents">Nail Art & Accents</option>
                <option value="Eyelash Extensions">Eyelash Extensions</option>
                <option value="Luxury Spa Manicure">Luxury Spa Manicure</option>
                <option value="Bridal Beauty Consultation">Bridal Beauty Consultation</option>
                <option value="Back Massage & Relaxation">Back Massage & Relaxation</option>
                <option value="General Home Beauty Package">General Home Beauty Package</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#4A3831] mb-1">
                Your Area in Lucknow
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Gomti Nagar, Viram Khand..."
                className="w-full p-3 rounded-xl bg-[#FAF7F2] border border-[#D9C8BE] text-xs text-[#241A16] focus:outline-none focus:border-[#2F6B4F]"
              />
            </div>
          </div>

          {/* WhatsApp Preview Bubble */}
          <div className="bg-[#E8F5EE]/60 border border-[#BDE3CC] rounded-2xl p-5 mb-8 text-xs text-[#1F5438] font-mono leading-relaxed space-y-1">
            <div className="text-[10px] uppercase font-sans font-bold text-[#2F6B4F] tracking-wider mb-2">
              Generated Message Preview:
            </div>
            <p>“Hello The Glam Home Salon, I would like to book a home beauty service.</p>
            <p className="font-semibold text-[#163E29]">Service: {service}</p>
            <p>Preferred Date: {preferredDate}</p>
            <p>Preferred Time: {preferredTime}</p>
            <p className="font-semibold text-[#163E29]">Location: {location}</p>
            <p>Please confirm availability and pricing.”</p>
          </div>

          {/* Launch Button */}
          <div className="text-center">
            <a
              href={generateWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-10 py-4 rounded-full bg-[#1F5438] hover:bg-[#163E29] text-[#FAF7F2] text-xs sm:text-sm font-semibold tracking-widest uppercase transition-all shadow-lg hover:shadow-xl active:scale-95 cursor-pointer"
            >
              <MessageCircle className="w-5 h-5" />
              <span>BOOK ON WHATSAPP (+91 80908 72666)</span>
            </a>

            <div className="mt-3 text-[11px] text-[#735A4F]">
              Direct connection with our scheduling team · Replies usually within a few minutes
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
