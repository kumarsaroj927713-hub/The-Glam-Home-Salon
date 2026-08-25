import React, { useState } from 'react';
import { REAL_REVIEWS, BUSINESS_INFO } from '../data/salonData';
import { Star, ShieldCheck, Sparkles, ExternalLink, ThumbsUp, Quote } from 'lucide-react';

export const ReviewsSection: React.FC = () => {
  const [selectedReviewImage, setSelectedReviewImage] = useState<string | null>(null);

  return (
    <section id="reviews" className="py-20 sm:py-28 bg-[#FAF7F2] text-[#241A16] border-b border-[#E6D4CB]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Google Rating Badge */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] font-semibold text-[#8A5A2B] bg-[#EFE4D6] px-4 py-1.5 rounded-full border border-[#D9C8BE] mb-4">
            <Star className="w-3.5 h-3.5 text-[#B88E3E] fill-current" />
            <span>GENUINE CLIENT SOCIAL PROOF</span>
          </div>

          <h2 className="font-serif-luxury text-3xl sm:text-5xl lg:text-6xl font-light text-[#241A16] tracking-tight mb-4">
            BEAUTY THAT CLIENTS COME BACK FOR.
          </h2>

          <div className="flex items-center justify-center gap-3 my-4">
            <div className="flex items-center text-[#B88E3E]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
            </div>
            <span className="font-serif-luxury text-2xl font-bold text-[#241A16]">
              {BUSINESS_INFO.googleRating} ★
            </span>
            <span className="text-sm text-[#735A4F] font-medium">
              ({BUSINESS_INFO.reviewCount} Google Reviews in Lucknow)
            </span>
          </div>

          <p className="text-sm sm:text-base text-[#635147] font-light">
            Real experiences from clients who enjoyed luxury nail extensions, cat-eye art, and salon care in their Lucknow homes.
          </p>
        </div>

        {/* Real Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {REAL_REVIEWS.map((rev) => (
            <div
              key={rev.id}
              className="bg-[#FFFFFF] rounded-2xl p-6 sm:p-7 border border-[#E6D4CB] hover:border-[#C89D74] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Header with User Info & Rating */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#EFE4D6] border border-[#C89D74]/40 flex items-center justify-center font-serif-luxury text-base font-bold text-[#8A5A2B] shrink-0 overflow-hidden">
                      {rev.userImage ? (
                        <img src={rev.userImage} alt={rev.author} className="w-full h-full object-cover" />
                      ) : (
                        rev.author.charAt(0)
                      )}
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[#241A16] flex items-center gap-1.5">
                        <span>{rev.author}</span>
                      </h3>
                      <div className="text-[11px] text-[#735A4F] flex items-center gap-1.5">
                        <span>{rev.timeAgo}</span>
                        {rev.technicianMentioned && (
                          <>
                            <span>•</span>
                            <span className="text-[#8A5A2B]">Tech: {rev.technicianMentioned}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center text-[#B88E3E]">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                </div>

                {/* Service Tag */}
                <div className="inline-block px-2.5 py-0.5 rounded-md bg-[#FAF7F2] border border-[#E6D4CB] text-[11px] font-semibold text-[#8A5A2B] uppercase tracking-wider mb-3">
                  {rev.serviceType}
                </div>

                {/* Quote Content */}
                <p className="text-xs sm:text-sm text-[#4A3831] font-light leading-relaxed mb-4 italic">
                  "{rev.content}"
                </p>

                {/* Attached Nail Photo from Client */}
                {rev.nailImage && (
                  <div
                    onClick={() => setSelectedReviewImage(rev.nailImage || null)}
                    className="relative rounded-xl overflow-hidden h-40 border border-[#E6D4CB] cursor-pointer group mb-4"
                  >
                    <img
                      src={rev.nailImage}
                      alt={`${rev.author} nail art review result`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-[#241A16]/20 group-hover:bg-transparent transition-colors" />
                    <div className="absolute bottom-2 right-2 bg-[#241A16]/80 text-[#FAF7F2] text-[10px] px-2 py-0.5 rounded-md backdrop-blur-sm">
                      📸 Client Photo (Click to expand)
                    </div>
                  </div>
                )}
              </div>

              {/* Verified Badge */}
              <div className="pt-3 border-t border-[#FAF7F2] flex items-center justify-between text-[11px] text-[#2F6B4F]">
                <div className="flex items-center gap-1.5 font-medium">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Verified Home Client</span>
                </div>
                <span className="text-[10px] text-[#735A4F]">Google Review</span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA to Google Reviews */}
        <div className="mt-14 text-center">
          <a
            href={BUSINESS_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#FFFFFF] border border-[#C89D74] text-[#241A16] hover:bg-[#FAF7F2] text-xs font-semibold uppercase tracking-widest transition-all shadow-sm cursor-pointer"
          >
            <Star className="w-4 h-4 text-[#B88E3E] fill-current" />
            <span>READ ALL GOOGLE REVIEWS ({BUSINESS_INFO.reviewCount})</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#8A5A2B]" />
          </a>
        </div>

        {/* Lightbox for review image */}
        {selectedReviewImage && (
          <div
            onClick={() => setSelectedReviewImage(null)}
            className="fixed inset-0 z-50 bg-[#241A16]/90 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
          >
            <div className="max-w-2xl max-h-[85vh] rounded-2xl overflow-hidden border border-[#C89D74]">
              <img
                src={selectedReviewImage}
                alt="Enlarged client nail extension review"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
