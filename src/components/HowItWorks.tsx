import React from 'react';
import { Sparkles, Calendar, Coffee, Wand2, ArrowRight } from 'lucide-react';

interface HowItWorksProps {
  onOpenBooking: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ onOpenBooking }) => {
  const steps = [
    {
      step: '01',
      title: 'CHOOSE',
      subtitle: 'Select your beauty service',
      desc: 'Pick your preferred service — from nail extensions, cat-eye art, lashes, or full spa manicures.',
      icon: Sparkles,
    },
    {
      step: '02',
      title: 'BOOK',
      subtitle: 'Choose your date & time',
      desc: 'Pick a convenient slot between 9:00 AM and 11:00 PM. Provide your Lucknow address and landmark.',
      icon: Calendar,
    },
    {
      step: '03',
      title: 'RELAX',
      subtitle: 'Stay comfortably at home',
      desc: 'No traffic, no parlor queues. Sit back in your living room, make a warm beverage, and unwind.',
      icon: Coffee,
    },
    {
      step: '04',
      title: 'GET GLAMMED',
      subtitle: 'Our beauty professional comes to you',
      desc: 'Our technician arrives with sterile, salon-grade tools and creates your flawless bespoke look.',
      icon: Wand2,
    },
  ];

  return (
    <section id="how-it-works" className="py-20 sm:py-28 bg-[#FAF7F2] text-[#241A16] border-b border-[#E6D4CB]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-block text-xs uppercase tracking-[0.25em] font-semibold text-[#8A5A2B] bg-[#EFE4D6] px-3.5 py-1.5 rounded-full border border-[#D9C8BE] mb-3">
            SEAMLESS EXPERIENCE
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl lg:text-6xl font-light text-[#241A16] tracking-tight mb-4">
            HOW THE GLAM COMES TO YOU
          </h2>
          <p className="text-sm sm:text-base text-[#635147] font-light">
            Four effortless steps between you and a salon-grade pampering session.
          </p>
        </div>

        {/* 4 Steps Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 relative">
          {steps.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.step}
                className="bg-[#FFFFFF] rounded-2xl p-8 border border-[#E6D4CB] hover:border-[#C89D74] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-serif-luxury text-3xl font-light text-[#C89D74]">
                      {item.step}
                    </span>
                    <div className="w-12 h-12 rounded-2xl bg-[#EFE4D6] border border-[#D9C8BE] flex items-center justify-center text-[#8A5A2B] group-hover:bg-[#241A16] group-hover:text-[#FAF7F2] transition-colors">
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="font-serif-luxury text-2xl font-semibold text-[#241A16] tracking-wide mb-1">
                    {item.title}
                  </h3>
                  <div className="text-xs font-medium text-[#8A5A2B] uppercase tracking-wider mb-3">
                    {item.subtitle}
                  </div>
                  <p className="text-xs sm:text-sm text-[#635147] font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-[#FAF7F2] flex items-center text-[11px] font-semibold text-[#C89D74] uppercase tracking-widest">
                  <span>Step {index + 1} of 4</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Center Conversion CTA */}
        <div className="mt-14 text-center">
          <button
            onClick={onOpenBooking}
            className="px-9 py-4 rounded-full bg-[#241A16] hover:bg-[#382A24] text-[#FAF7F2] text-xs sm:text-sm font-semibold tracking-widest uppercase transition-all shadow-lg hover:shadow-xl active:scale-95 inline-flex items-center gap-2 cursor-pointer"
          >
            <span>START YOUR HOME BOOKING</span>
            <ArrowRight className="w-4 h-4 text-[#C89D74]" />
          </button>
        </div>
      </div>
    </section>
  );
};
