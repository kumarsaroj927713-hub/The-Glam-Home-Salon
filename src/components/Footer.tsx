import React from 'react';
import { BUSINESS_INFO } from '../data/salonData';
import { Phone, MessageCircle, MapPin, Clock, Star, Sparkles, Heart } from 'lucide-react';
import { PolicyType } from './LegalModal';

interface FooterProps {
  onOpenBooking: (serviceName?: string) => void;
  onOpenWhatsApp: () => void;
  onOpenPolicy: (type: PolicyType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking, onOpenWhatsApp, onOpenPolicy }) => {
  return (
    <footer className="bg-[#1A120E] text-[#D9C8BE] pt-16 pb-28 sm:pb-16 border-t border-[#382A24]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-[#382A24]">
          {/* Brand & Hindi Info Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-serif-luxury text-3xl text-[#FAF7F2] font-semibold tracking-tight">
                THE GLAM
              </span>
              <span className="text-[10px] tracking-[0.25em] uppercase px-2 py-0.5 rounded-full bg-[#C89D74]/20 text-[#C89D74] font-semibold border border-[#C89D74]/30">
                HOME SALON
              </span>
            </div>

            <div className="text-xs uppercase tracking-widest text-[#E6D4CB] font-medium flex items-center gap-2">
              <span>थे ग्लैम होम सैलून</span>
              <span>•</span>
              <span>Lucknow</span>
            </div>

            <p className="text-xs sm:text-sm text-[#A8968B] font-light leading-relaxed">
              Professional salon-quality nail extensions, magnetic cat-eye artistry, lashes, and luxury beauty care delivered directly to your doorstep in Lucknow.
            </p>

            <div className="flex items-center gap-2 text-xs text-[#C89D74]">
              <Star className="w-4 h-4 fill-current text-[#C89D74]" />
              <span className="font-semibold text-[#FAF7F2]">{BUSINESS_INFO.googleRating} ★</span>
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#A8968B] hover:text-[#C89D74] underline transition-colors"
              >
                ({BUSINESS_INFO.reviewCount} Verified Google Reviews)
              </a>
            </div>

            <div className="pt-2 flex items-center gap-3">
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#241A16] border border-[#C89D74]/40 text-xs text-[#FAF7F2] hover:bg-[#382A24] transition-colors"
              >
                <span>Instagram: {BUSINESS_INFO.instagram}</span>
              </a>
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#241A16] border border-[#C89D74]/40 text-xs text-[#FAF7F2] hover:bg-[#382A24] transition-colors"
              >
                <span>Google Maps</span>
              </a>
            </div>
          </div>

          {/* Service Links */}
          <div className="lg:col-span-3 space-y-3 text-xs">
            <div className="text-xs uppercase tracking-[0.2em] font-semibold text-[#FAF7F2] mb-3">
              Home Beauty Services
            </div>
            <ul className="space-y-2.5">
              <li>
                <button
                  onClick={() => onOpenBooking('Nail Extension')}
                  className="hover:text-[#FAF7F2] transition-colors text-left cursor-pointer"
                >
                  Nail Extensions (From ₹1,499)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenBooking('Acrylic Nails')}
                  className="hover:text-[#FAF7F2] transition-colors text-left cursor-pointer"
                >
                  Acrylic Nails & Sculpting
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenBooking('Cat Eye Nails')}
                  className="hover:text-[#FAF7F2] transition-colors text-left cursor-pointer"
                >
                  Cat Eye Magnetic Art
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenBooking('Eyelash Extensions')}
                  className="hover:text-[#FAF7F2] transition-colors text-left cursor-pointer"
                >
                  Eyelash Extensions & Volume
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenBooking('Luxury Spa Manicure')}
                  className="hover:text-[#FAF7F2] transition-colors text-left cursor-pointer"
                >
                  Luxury Spa Manicure & Foot Care
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenBooking('Bridal Services')}
                  className="hover:text-[#FAF7F2] transition-colors text-left cursor-pointer"
                >
                  Bespoke Bridal Consultations
                </button>
              </li>
            </ul>
          </div>

          {/* Fast Navigation */}
          <div className="lg:col-span-2 space-y-3 text-xs">
            <div className="text-xs uppercase tracking-[0.2em] font-semibold text-[#FAF7F2] mb-3">
              Navigation
            </div>
            <ul className="space-y-2.5">
              <li><a href="#" className="hover:text-[#FAF7F2] transition-colors">Home</a></li>
              <li><a href="#why-home" className="hover:text-[#FAF7F2] transition-colors">Why Home Salon</a></li>
              <li><a href="#services" className="hover:text-[#FAF7F2] transition-colors">All Services</a></li>
              <li><a href="#nails-featured" className="hover:text-[#FAF7F2] transition-colors">Nail Studio</a></li>
              <li><a href="#how-it-works" className="hover:text-[#FAF7F2] transition-colors">How It Works</a></li>
              <li><a href="#reviews" className="hover:text-[#FAF7F2] transition-colors">Google Reviews</a></li>
              <li><a href="#gallery" className="hover:text-[#FAF7F2] transition-colors">Gallery</a></li>
              <li><a href="#contact" className="hover:text-[#FAF7F2] transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact & Hours Column */}
          <div className="lg:col-span-3 space-y-3 text-xs">
            <div className="text-xs uppercase tracking-[0.2em] font-semibold text-[#FAF7F2] mb-3">
              Lucknow Concierge
            </div>
            <p className="flex items-start gap-2 text-[#A8968B]">
              <MapPin className="w-4 h-4 text-[#C89D74] shrink-0 mt-0.5" />
              <span>Near Azad Chowk, Viram Khand, Gomti Nagar, Lucknow 226010</span>
            </p>
            <p className="flex items-center gap-2 text-[#A8968B]">
              <Clock className="w-4 h-4 text-[#C89D74] shrink-0" />
              <span>Daily: {BUSINESS_INFO.hours}</span>
            </p>
            <p className="flex items-center gap-2 text-[#FAF7F2] font-semibold">
              <Phone className="w-4 h-4 text-[#C89D74] shrink-0" />
              <a href={`tel:${BUSINESS_INFO.phone}`} className="hover:underline">{BUSINESS_INFO.phone}</a>
            </p>

            <div className="pt-2">
              <button
                onClick={() => onOpenBooking()}
                className="w-full py-2.5 rounded-full bg-[#C89D74] hover:bg-[#B88E3E] text-[#241A16] font-semibold tracking-wider uppercase text-[11px] transition-all cursor-pointer shadow"
              >
                Book Appointment
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#A8968B]">
          <div>
            © 2026 {BUSINESS_INFO.name}. All Rights Reserved.
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <button
              onClick={() => onOpenPolicy('privacy')}
              className="hover:text-[#FAF7F2] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => onOpenPolicy('terms')}
              className="hover:text-[#FAF7F2] transition-colors cursor-pointer"
            >
              Terms & Conditions
            </button>
            <button
              onClick={() => onOpenPolicy('booking')}
              className="hover:text-[#FAF7F2] transition-colors cursor-pointer"
            >
              Booking & Cancellation Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
