import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, Calendar, Menu, X, Sparkles, MapPin, Clock, Instagram } from 'lucide-react';
import { BUSINESS_INFO } from '../data/salonData';

interface NavbarProps {
  onOpenBooking: (preselectedService?: string) => void;
  onOpenWhatsApp: (service?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking, onOpenWhatsApp }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Custom Studio', href: '#custom-studio' },
    { label: 'Services', href: '#services' },
    { label: 'Nails & Cat Eye', href: '#nails-featured' },
    { label: 'Lashes', href: '#lashes' },
    { label: 'Bridal', href: '#bridal' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Lucknow Areas', href: '#service-area' },
  ];

  return (
    <>
      {/* Top Announcement Ribbon */}
      <div className="bg-[#1A120E] text-[#E6D4CB] text-xs py-2 px-4 border-b border-[#382A24]/60">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 tracking-wider">
            <span className="inline-block w-2 h-2 rounded-full bg-[#C89D74] animate-pulse"></span>
            <span className="font-medium text-[#FAF7F2]">Luxury Home Beauty in Lucknow</span>
            <span className="hidden sm:inline text-[#E6D4CB]/60">|</span>
            <a
              href={BUSINESS_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 text-xs text-[#E6D4CB]/80 hover:text-[#C89D74] transition-colors"
            >
              <MapPin className="w-3 h-3 text-[#C89D74]" /> Near Gomti Nagar & Across Lucknow
            </a>
          </div>
          <div className="flex items-center gap-4 text-xs">
            {/* Instagram Link in Top bar */}
            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-[#E6D4CB]/90 hover:text-[#C89D74] transition-colors"
              title="Follow on Instagram"
            >
              <Instagram className="w-3.5 h-3.5 text-[#C89D74]" />
              <span className="hidden sm:inline">@theglamhomesalon</span>
            </a>

            <span className="hidden md:flex items-center gap-1.5 text-[#E6D4CB]/90">
              <Clock className="w-3.5 h-3.5 text-[#C89D74]" /> {BUSINESS_INFO.hours}
            </span>

            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="flex items-center gap-1 text-[#C89D74] hover:text-[#FAF7F2] transition-colors font-medium"
            >
              <Phone className="w-3 h-3" />
              <span>{BUSINESS_INFO.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FAF7F2]/95 backdrop-blur-md shadow-sm border-b border-[#E6D4CB]/60 py-3'
            : 'bg-[#FAF7F2] border-b border-[#E6D4CB]/30 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo & Name */}
          <a href="#" className="flex flex-col group">
            <div className="flex items-center gap-2">
              <span className="font-serif-luxury text-2xl sm:text-3xl tracking-tight text-[#241A16] font-semibold">
                THE GLAM
              </span>
              <span className="text-[10px] tracking-[0.25em] uppercase px-2 py-0.5 rounded-full bg-[#C89D74]/15 text-[#8A5A2B] font-semibold border border-[#C89D74]/30">
                HOME SALON
              </span>
            </div>
            <div className="flex items-center gap-2 text-[11px] tracking-widest text-[#735A4F] uppercase font-medium">
              <span>थे ग्लैम होम सैलून</span>
              <span className="w-1 h-1 rounded-full bg-[#C89D74]"></span>
              <span>Lucknow</span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[13px] tracking-wider uppercase text-[#4A3831] hover:text-[#B88E3E] font-medium transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#C89D74] hover:after:w-full after:transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-2.5">
            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full text-[#8A5A2B] bg-[#EFE4D6] hover:bg-[#E2D2C1] border border-[#D9C8BE] transition-all"
              title="Instagram: @theglamhomesalon"
            >
              <Instagram className="w-4 h-4" />
            </a>

            <button
              onClick={() => onOpenWhatsApp()}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-[#1F5438] bg-[#E8F5EE] border border-[#BDE3CC] hover:bg-[#D3EEDD] transition-all cursor-pointer"
              title="Chat on WhatsApp"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </button>

            <button
              onClick={() => onOpenBooking()}
              className="flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold tracking-wider uppercase text-[#FAF7F2] bg-[#241A16] hover:bg-[#382A24] active:scale-95 transition-all shadow-sm border border-[#241A16] cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5 text-[#C89D74]" />
              <span>Book Home Service</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-[#241A16] hover:bg-[#E6D4CB]/30"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden bg-[#241A16]/60 backdrop-blur-sm">
          <div className="fixed inset-y-0 right-0 max-w-xs w-full bg-[#FAF7F2] shadow-2xl p-6 flex flex-col justify-between border-l border-[#E6D4CB]">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#E6D4CB]">
                <div>
                  <div className="font-serif-luxury text-xl font-bold text-[#241A16]">THE GLAM</div>
                  <div className="text-xs text-[#735A4F]">थे ग्लैम होम सैलून · Lucknow</div>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-full hover:bg-[#E6D4CB]/50 text-[#241A16]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="py-6 space-y-3">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-sm font-medium tracking-wide uppercase text-[#382A24] hover:text-[#C89D74] py-1.5"
                  >
                    {link.label}
                  </a>
                ))}

                <div className="pt-2 flex items-center gap-3">
                  <a
                    href={BUSINESS_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-xs font-semibold text-[#8A5A2B] bg-[#EFE4D6] px-3 py-2 rounded-xl border border-[#D9C8BE] w-full"
                  >
                    <Instagram className="w-4 h-4" />
                    <span>Instagram Profile</span>
                  </a>
                  <a
                    href={BUSINESS_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-xs font-semibold text-[#8A5A2B] bg-[#EFE4D6] px-3 py-2 rounded-xl border border-[#D9C8BE] w-full"
                  >
                    <MapPin className="w-4 h-4" />
                    <span>Google Maps</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[#E6D4CB] space-y-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full py-3 rounded-xl bg-[#241A16] text-[#FAF7F2] text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2 shadow"
              >
                <Calendar className="w-4 h-4 text-[#C89D74]" />
                Book Home Service
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenWhatsApp();
                }}
                className="w-full py-3 rounded-xl bg-[#1F5438] text-[#FAF7F2] text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2 shadow"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us
              </button>

              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="w-full py-2.5 rounded-xl border border-[#C89D74] text-[#241A16] text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-[#C89D74]" />
                Call +91 80908 72666
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

