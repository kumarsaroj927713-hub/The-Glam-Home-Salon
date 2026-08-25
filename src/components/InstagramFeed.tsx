import React from 'react';
import { BUSINESS_INFO } from '../data/salonData';
import { Instagram, Sparkles, ExternalLink } from 'lucide-react';

export const InstagramFeed: React.FC = () => {
  const instaPosts = [
    {
      img: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=600&q=80',
      tag: '#NailArtLucknow'
    },
    {
      img: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=600&q=80',
      tag: '#CatEyeNails'
    },
    {
      img: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=600&q=80',
      tag: '#HomeSalonLucknow'
    },
    {
      img: 'https://images.unsplash.com/photo-1583001931096-959e9a1a6223?auto=format&fit=crop&w=600&q=80',
      tag: '#LashExtensions'
    },
    {
      img: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=600&q=80',
      tag: '#BridalGlam'
    },
    {
      img: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=600&q=80',
      tag: '#HomeSpaManicure'
    }
  ];

  return (
    <section className="py-20 bg-[#FAF7F2] text-[#241A16] border-b border-[#E6D4CB]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] font-semibold text-[#8A5A2B] bg-[#EFE4D6] px-3.5 py-1.5 rounded-full border border-[#D9C8BE] mb-3">
            <Instagram className="w-3.5 h-3.5 text-[#8A5A2B]" />
            <span>EDITORIAL LOOKBOOK</span>
          </div>

          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-light text-[#241A16] tracking-tight mb-2">
            FOLLOW THE GLAM.
          </h2>

          <p className="font-serif-luxury text-lg text-[#8A5A2B] italic">
            {BUSINESS_INFO.instagram}
          </p>
        </div>

        {/* 6 Grid items */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 mb-10">
          {instaPosts.map((post, idx) => (
            <a
              key={idx}
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative rounded-2xl overflow-hidden aspect-square border border-[#E6D4CB] bg-[#241A16] block cursor-pointer"
            >
              <img
                src={post.img}
                alt="Instagram look"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-[#241A16]/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-3 text-center text-[#FAF7F2]">
                <Instagram className="w-5 h-5 mb-1 text-[#C89D74]" />
                <span className="text-[10px] font-semibold tracking-wider uppercase">
                  {post.tag}
                </span>
                <span className="text-[9px] text-[#C89D74] mt-1 flex items-center gap-1">
                  <span>View Post</span>
                  <ExternalLink className="w-2.5 h-2.5" />
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <a
            href={BUSINESS_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#FFFFFF] border border-[#C89D74] text-[#241A16] hover:bg-[#241A16] hover:text-[#FAF7F2] text-xs font-semibold uppercase tracking-widest transition-all cursor-pointer shadow-sm"
          >
            <Instagram className="w-4 h-4 text-[#C89D74]" />
            <span>FOLLOW @THEGLAMHOMESALON ON INSTAGRAM</span>
          </a>
        </div>
      </div>
    </section>
  );
};
