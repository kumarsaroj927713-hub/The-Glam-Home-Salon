import React, { useState } from 'react';
import { LUCKNOW_AREAS, BUSINESS_INFO } from '../data/salonData';
import { MapPin, Search, CheckCircle2, Clock, AlertCircle, ArrowRight, MessageCircle } from 'lucide-react';

interface ServiceAreaCheckerProps {
  onOpenBooking: (areaName?: string) => void;
  onOpenWhatsApp: (areaName?: string) => void;
}

export const ServiceAreaChecker: React.FC<ServiceAreaCheckerProps> = ({ onOpenBooking, onOpenWhatsApp }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [checkedResult, setCheckedResult] = useState<{
    area: string;
    status: string;
    isSupported: boolean;
    note: string;
  } | null>(null);

  const handleCheckArea = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    const match = LUCKNOW_AREAS.find((a) =>
      a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.zone.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.pin.includes(searchQuery)
    );

    if (match) {
      setCheckedResult({
        area: match.name,
        status: match.status,
        isSupported: true,
        note: `Great news! We service ${match.name} (${match.zone}). Home slots can be booked online or via WhatsApp.`
      });
    } else {
      setCheckedResult({
        area: searchQuery,
        status: 'Area Coverage On Consultation',
        isSupported: true,
        note: `We regularly expand across Lucknow. Please submit your request or message us on WhatsApp with your exact address near ${searchQuery} to confirm immediate technician dispatch.`
      });
    }
  };

  return (
    <section id="service-area" className="py-20 sm:py-28 bg-[#FAF7F2] text-[#241A16] border-b border-[#E6D4CB]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Narrative */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] font-semibold text-[#8A5A2B] bg-[#EFE4D6] px-3.5 py-1.5 rounded-full border border-[#D9C8BE] mb-4">
              <MapPin className="w-3.5 h-3.5 text-[#C89D74]" />
              <span>SERVICE LOCATIONS</span>
            </div>

            <h2 className="font-serif-luxury text-3xl sm:text-5xl font-light text-[#241A16] tracking-tight leading-tight mb-4">
              WE BRING THE GLAM
              <br />
              <span className="italic font-normal text-[#8A5A2B]">TO YOU.</span>
            </h2>

            <p className="text-sm sm:text-base text-[#635147] font-light leading-relaxed mb-6">
              Headquartered near <strong className="text-[#241A16]">Shaheed Chandrashekhar Azad Chowk, Viram Khand, Gomti Nagar</strong>, our mobile beauty technicians provide on-demand home visits across Lucknow neighborhoods.
            </p>

            <p className="text-xs text-[#735A4F] italic mb-8">
              * Home-service availability may depend on location, technician availability and service type.
            </p>

            {/* Popular Area Chips */}
            <div className="space-y-2">
              <div className="text-xs uppercase tracking-wider font-semibold text-[#4A3831]">
                Frequent Lucknow Service Hubs:
              </div>
              <div className="flex flex-wrap gap-2">
                {['Gomti Nagar', 'Viram Khand', 'Vibhuti Khand', 'Indira Nagar', 'Hazratganj', 'Mahanagar', 'Aliganj', 'Sushant Golf City'].map((area) => (
                  <button
                    key={area}
                    onClick={() => {
                      setSearchQuery(area);
                      setCheckedResult({
                        area,
                        status: 'Primary Hub / High Availability',
                        isSupported: true,
                        note: `Home beauty service active in ${area}. Fast technician dispatch available.`
                      });
                    }}
                    className="px-3 py-1 rounded-lg text-xs bg-[#FFFFFF] border border-[#E6D4CB] hover:border-[#C89D74] text-[#4A3831] hover:text-[#241A16] transition-all cursor-pointer"
                  >
                    📍 {area}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Area Lookup Interactive Box */}
          <div className="lg:col-span-6">
            <div className="bg-[#FFFFFF] rounded-3xl p-8 sm:p-10 border border-[#E6D4CB] shadow-xl">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-[#8A5A2B] mb-2">
                <Search className="w-4 h-4 text-[#C89D74]" />
                <span>Instant Area Lookup</span>
              </div>

              <h3 className="font-serif-luxury text-2xl font-semibold text-[#241A16] mb-4">
                Check Availability For Your Address
              </h3>

              <form onSubmit={handleCheckArea} className="space-y-4">
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="e.g. Viram Khand, Gomti Nagar, Indira Nagar, 226010..."
                    className="w-full pl-4 pr-32 py-3.5 rounded-xl bg-[#FAF7F2] border border-[#D9C8BE] text-sm text-[#241A16] focus:outline-none focus:border-[#C89D74] transition-colors"
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 top-1.5 bottom-1.5 px-5 rounded-lg bg-[#241A16] text-[#FAF7F2] text-xs font-semibold uppercase tracking-wider hover:bg-[#382A24] transition-colors cursor-pointer"
                  >
                    CHECK
                  </button>
                </div>
              </form>

              {/* Checked Result Feedback */}
              {checkedResult && (
                <div className="mt-6 p-5 rounded-2xl bg-[#FAF7F2] border border-[#C89D74] space-y-3">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#241A16]">
                    <CheckCircle2 className="w-4 h-4 text-[#2F6B4F]" />
                    <span>{checkedResult.area} — {checkedResult.status}</span>
                  </div>
                  <p className="text-xs text-[#635147] leading-relaxed">
                    {checkedResult.note}
                  </p>

                  <div className="flex items-center gap-3 pt-2">
                    <button
                      onClick={() => onOpenBooking(checkedResult.area)}
                      className="px-4 py-2 rounded-lg bg-[#241A16] text-[#FAF7F2] text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Book Slot in {checkedResult.area}</span>
                      <ArrowRight className="w-3 h-3 text-[#C89D74]" />
                    </button>
                    <button
                      onClick={() => onOpenWhatsApp(checkedResult.area)}
                      className="px-3.5 py-2 rounded-lg border border-[#BDE3CC] bg-[#E8F5EE] text-[#1F5438] text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </button>
                  </div>
                </div>
              )}

              <div className="mt-6 pt-6 border-t border-[#FAF7F2] text-[11px] text-[#735A4F] flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#8A5A2B] shrink-0" />
                <span>Operating daily from 9:00 AM to 11:00 PM across Lucknow</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
