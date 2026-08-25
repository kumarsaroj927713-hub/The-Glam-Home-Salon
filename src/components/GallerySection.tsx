import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/salonData';
import { GalleryItem } from '../types';
import { Sparkles, X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filters = [
    { id: 'all', label: 'All Work' },
    { id: 'nails', label: 'Nails & Extensions' },
    { id: 'nail-art', label: 'Cat Eye & Art' },
    { id: 'lashes', label: 'Lashes' },
    { id: 'bridal', label: 'Bridal' },
    { id: 'home-service', label: 'Home Setup' },
  ];

  const filteredItems = activeFilter === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  const handleNext = () => {
    if (!selectedItem) return;
    const currentIndex = filteredItems.findIndex((i) => i.id === selectedItem.id);
    const nextIndex = (currentIndex + 1) % filteredItems.length;
    setSelectedItem(filteredItems[nextIndex]);
  };

  const handlePrev = () => {
    if (!selectedItem) return;
    const currentIndex = filteredItems.findIndex((i) => i.id === selectedItem.id);
    const prevIndex = (currentIndex - 1 + filteredItems.length) % filteredItems.length;
    setSelectedItem(filteredItems[prevIndex]);
  };

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-[#FAF7F2] text-[#241A16] border-b border-[#E6D4CB]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-block text-xs uppercase tracking-[0.25em] font-semibold text-[#8A5A2B] bg-[#EFE4D6] px-3.5 py-1.5 rounded-full border border-[#D9C8BE] mb-3">
            VISUAL PORTFOLIO
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-light text-[#241A16] tracking-tight mb-4">
            GALLERY OF ARTISTRY
          </h2>
          <p className="text-sm sm:text-base text-[#635147] font-light max-w-xl mx-auto">
            A glimpse into handcrafted nail art, lash extensions, and sanitized in-home beauty services delivered to Lucknow homes.
          </p>

          {/* Filter Bar */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setActiveFilter(f.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                  activeFilter === f.id
                    ? 'bg-[#241A16] text-[#FAF7F2] shadow-sm'
                    : 'bg-[#FFFFFF] text-[#635147] border border-[#E6D4CB] hover:border-[#C89D74]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry / Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="group relative rounded-2xl overflow-hidden bg-[#241A16] border border-[#E6D4CB] cursor-pointer aspect-[3/4] shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-[0.93]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#241A16]/90 via-[#241A16]/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />

              <div className="absolute top-3 right-3 p-2 rounded-full bg-[#241A16]/70 text-[#FAF7F2] backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-3.5 h-3.5" />
              </div>

              <div className="absolute bottom-4 left-4 right-4 text-left">
                <span className="text-[10px] font-semibold text-[#E6D4CB] bg-[#241A16]/80 px-2.5 py-0.5 rounded-full border border-[#FAF7F2]/20 uppercase tracking-widest inline-block mb-1.5">
                  {item.tag}
                </span>
                <h3 className="font-serif-luxury text-base font-semibold text-[#FAF7F2]">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedItem && (
          <div
            className="fixed inset-0 z-50 bg-[#241A16]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onClick={() => setSelectedItem(null)}
          >
            <div
              className="relative max-w-4xl w-full bg-[#2D211C] rounded-3xl overflow-hidden border border-[#C89D74]/40 shadow-2xl flex flex-col md:flex-row text-[#FAF7F2]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image Pane */}
              <div className="relative md:w-3/5 bg-[#1A120E] min-h-[350px] md:min-h-[480px] flex items-center justify-center overflow-hidden">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  className="w-full h-full object-cover"
                />

                {/* Left/Right Navigation */}
                <button
                  onClick={handlePrev}
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[#241A16]/80 text-[#FAF7F2] hover:bg-[#C89D74] hover:text-[#241A16] transition-colors"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNext}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[#241A16]/80 text-[#FAF7F2] hover:bg-[#C89D74] hover:text-[#241A16] transition-colors"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Details Pane */}
              <div className="p-8 md:w-2/5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] font-semibold text-[#C89D74] uppercase tracking-widest bg-[#FAF7F2]/10 px-3 py-1 rounded-full border border-[#C89D74]/30">
                      {selectedItem.tag}
                    </span>
                    <button
                      onClick={() => setSelectedItem(null)}
                      className="p-1.5 rounded-full hover:bg-[#FAF7F2]/10 text-[#FAF7F2]"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <h3 className="font-serif-luxury text-2xl sm:text-3xl font-light text-[#FAF7F2] mb-3">
                    {selectedItem.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#D9C8BE] font-light leading-relaxed mb-6">
                    {selectedItem.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-[#382A24] space-y-2 text-xs text-[#A8968B]">
                  <div className="flex justify-between">
                    <span>Location:</span>
                    <strong className="text-[#FAF7F2]">Lucknow Home Service</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Cleanliness:</span>
                    <strong className="text-[#FAF7F2]">100% Sanitized Tools</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
