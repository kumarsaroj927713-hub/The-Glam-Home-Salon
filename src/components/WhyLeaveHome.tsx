import React from 'react';
import { Home, Clock, Sparkles, CalendarDays, ShieldCheck } from 'lucide-react';

export const WhyLeaveHome: React.FC = () => {
  const benefits = [
    {
      num: '01',
      title: 'WE COME TO YOU',
      description: 'Professional beauty services at your chosen location. From Gomti Nagar to surrounding Lucknow areas, our artist brings complete salon equipment to your door.',
      icon: Home,
    },
    {
      num: '02',
      title: 'NO SALON WAITING',
      description: 'Skip congested traffic, parking hassles, and noisy parlor waiting lines. Your slot is dedicated solely to you with undivided professional care.',
      icon: Clock,
    },
    {
      num: '03',
      title: 'YOUR COMFORT ZONE',
      description: 'Enjoy your beauty appointment in your own space. Sip your own coffee, relax in loungewear, or multitask in your home office while getting pampered.',
      icon: Sparkles,
    },
    {
      num: '04',
      title: 'BOOK WHEN IT SUITS YOU',
      description: 'Choose your preferred date and convenient time window between 9:00 AM and 11:00 PM. Flexible scheduling tailored around your busy lifestyle.',
      icon: CalendarDays,
    },
  ];

  return (
    <section id="why-home" className="py-20 sm:py-28 bg-[#FAF7F2] text-[#241A16] border-b border-[#E6D4CB]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 sm:mb-20">
          <div className="inline-block text-xs uppercase tracking-[0.3em] font-semibold text-[#8A5A2B] bg-[#EFE4D6] px-4 py-1.5 rounded-full border border-[#D9C8BE]/50 mb-4">
            THE LUXURY ADVANTAGE
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl lg:text-6xl font-light text-[#241A16] tracking-tight mb-6">
            WHY LEAVE HOME?
          </h2>
          <div className="font-serif-luxury text-xl sm:text-2xl lg:text-3xl text-[#5C453B] leading-relaxed italic font-normal space-y-1">
            <p>Your time is valuable.</p>
            <p>Your comfort matters.</p>
            <p className="text-[#8A5A2B]">Your beauty appointment can happen right where you are.</p>
          </div>
        </div>

        {/* 4 Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {benefits.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.num}
                className="group relative bg-[#FFFFFF] rounded-2xl p-8 border border-[#E6D4CB] hover:border-[#C89D74] transition-all duration-300 hover:shadow-xl hover:shadow-[#C89D74]/10 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-serif-luxury text-2xl font-bold text-[#C89D74] tracking-widest">
                      {item.num}
                    </span>
                    <div className="w-10 h-10 rounded-full bg-[#FAF7F2] border border-[#E6D4CB] flex items-center justify-center text-[#8A5A2B] group-hover:bg-[#241A16] group-hover:text-[#FAF7F2] transition-colors">
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="font-serif-luxury text-xl font-semibold text-[#241A16] tracking-wide mb-3">
                    {item.title}
                  </h3>

                  <p className="text-sm text-[#635147] leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#FAF7F2] flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#8A5A2B]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C89D74]"></span>
                  <span>Delivered to your door</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Informative Note */}
        <div className="mt-12 text-center text-xs text-[#735A4F] max-w-xl mx-auto italic font-light">
          * Service slots are subject to appointment scheduling and technician availability. Prior request recommended for peak weekend & bridal slots.
        </div>
      </div>
    </section>
  );
};
