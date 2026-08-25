import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Palette, Clock, Check, ArrowRight, Wand2, RefreshCw, MessageCircle, Calendar } from 'lucide-react';
import { BUSINESS_INFO } from '../data/salonData';

interface NailStudioSimulatorProps {
  onOpenBooking: (serviceName?: string) => void;
  onOpenWhatsApp: (customDesignText?: string) => void;
}

interface NailShape {
  id: string;
  name: string;
  desc: string;
  svgPath: string;
}

interface NailFinish {
  id: string;
  name: string;
  tag: string;
  priceDelta: number;
  gradientClass: string;
  glowEffect: string;
}

interface NailColor {
  id: string;
  name: string;
  hex: string;
  secondaryHex?: string;
  isGradient?: boolean;
}

interface NailAccent {
  id: string;
  name: string;
  priceDelta: number;
  iconLabel: string;
}

const NAIL_SHAPES: NailShape[] = [
  {
    id: 'almond',
    name: 'Almond Luxury',
    desc: 'Softly tapered, universally flattering & elongating',
    svgPath: 'M 10 95 C 10 40, 15 15, 30 5 C 45 15, 50 40, 50 95 Z'
  },
  {
    id: 'coffin',
    name: 'Ballerina / Coffin',
    desc: 'Edgy modern silhouette tapering into a clean flat tip',
    svgPath: 'M 10 95 L 18 20 L 42 20 L 50 95 Z'
  },
  {
    id: 'stiletto',
    name: 'Dramatic Stiletto',
    desc: 'Bold, statement high-fashion pointed apex',
    svgPath: 'M 10 95 C 15 50, 25 20, 30 2 C 35 20, 45 50, 50 95 Z'
  },
  {
    id: 'square',
    name: 'Modern Square',
    desc: 'Clean, sharp parallel lines with crisp straight edge',
    svgPath: 'M 12 95 L 12 15 L 48 15 L 48 95 Z'
  },
  {
    id: 'oval',
    name: 'Classic Oval',
    desc: 'Graceful, timeless gentle curved contour',
    svgPath: 'M 10 95 C 10 30, 20 10, 30 10 C 40 10, 50 30, 50 95 Z'
  }
];

const NAIL_FINISHES: NailFinish[] = [
  {
    id: 'cat-eye',
    name: 'Velvet Cat-Eye Magnetic',
    tag: 'Trending Star',
    priceDelta: 400,
    gradientClass: 'bg-gradient-to-tr from-[#2A1713] via-[#D89B73] to-[#FCEEE3]',
    glowEffect: 'radial-gradient(ellipse at center, rgba(245,210,175,0.7) 0%, rgba(200,157,116,0.2) 60%, transparent 100%)'
  },
  {
    id: 'high-gloss',
    name: 'Liquid Glass Glaze',
    tag: 'Ultra Gloss',
    priceDelta: 0,
    gradientClass: 'bg-gradient-to-b from-white/40 via-transparent to-black/20',
    glowEffect: 'linear-gradient(135deg, rgba(255,255,255,0.5) 0%, transparent 50%, rgba(255,255,255,0.2) 100%)'
  },
  {
    id: 'chrome-pearl',
    name: 'Glazed Donut / Pearl Chrome',
    tag: 'Viral Look',
    priceDelta: 350,
    gradientClass: 'bg-gradient-to-tr from-[#E6D4CB] via-[#FFF5EE] to-[#D4AF37]',
    glowEffect: 'linear-gradient(90deg, rgba(255,255,255,0.8) 0%, rgba(212,175,55,0.4) 50%, rgba(255,255,255,0.8) 100%)'
  },
  {
    id: 'matte-cashmere',
    name: 'Velvet Matte Cashmere',
    tag: 'Sophisticated',
    priceDelta: 200,
    gradientClass: 'bg-gradient-to-b from-black/10 to-black/30',
    glowEffect: 'none'
  }
];

const NAIL_COLORS: NailColor[] = [
  { id: 'french-ombre', name: 'Baby Boomer French Ombre', hex: '#E8B4B8', secondaryHex: '#FBF5F0', isGradient: true },
  { id: 'wine-burgundy', name: 'Royal Velvet Burgundy', hex: '#4A0E17', secondaryHex: '#721B24', isGradient: true },
  { id: 'champagne-gold', name: 'Rose Champagne Shimmer', hex: '#C89D74', secondaryHex: '#F3E5D8', isGradient: true },
  { id: 'midnight-sapphire', name: 'Midnight Galaxy Sapphire', hex: '#0F2537', secondaryHex: '#1E4D6B', isGradient: true },
  { id: 'milky-white', name: 'Parisian Milk Pearl', hex: '#F7F3EE', secondaryHex: '#E5DBD0', isGradient: true },
  { id: 'emerald-noir', name: 'Emerald Noir Velvet', hex: '#0B291E', secondaryHex: '#1B543D', isGradient: true }
];

const NAIL_ACCENTS: NailAccent[] = [
  { id: 'none', name: 'Clean Solid Aesthetic', priceDelta: 0, iconLabel: '✨ None' },
  { id: 'floral-3d', name: 'Handcrafted 3D Floral Charms', priceDelta: 450, iconLabel: '🌸 3D Florals' },
  { id: 'gold-foil', name: '24K Gold Foil Flake Accents', priceDelta: 300, iconLabel: '✨ Gold Foil' },
  { id: 'rhinestones', name: 'Swarovski-Style Crystal Clusters', priceDelta: 400, iconLabel: '💎 Crystals' },
  { id: 'heart-art', name: 'Delicate Heart Fine-Line Art', priceDelta: 250, iconLabel: '❤️ Line Art' }
];

export const NailStudioSimulator: React.FC<NailStudioSimulatorProps> = ({
  onOpenBooking,
  onOpenWhatsApp
}) => {
  const [selectedShape, setSelectedShape] = useState<NailShape>(NAIL_SHAPES[0]);
  const [selectedFinish, setSelectedFinish] = useState<NailFinish>(NAIL_FINISHES[0]);
  const [selectedColor, setSelectedColor] = useState<NailColor>(NAIL_COLORS[0]);
  const [selectedAccent, setSelectedAccent] = useState<NailAccent>(NAIL_ACCENTS[1]);
  const [activeTab, setActiveTab] = useState<'shape' | 'finish' | 'color' | 'accent'>('finish');

  // Base starting price
  const basePrice = 1499;
  const totalPrice = basePrice + selectedFinish.priceDelta + selectedAccent.priceDelta;

  const handleCustomWhatsApp = () => {
    const summary = `Hi The Glam Home Salon! I designed my custom nail look on your interactive studio:
- Shape: ${selectedShape.name}
- Finish: ${selectedFinish.name}
- Color/Shade: ${selectedColor.name}
- Accent/Art: ${selectedAccent.name}
- Estimated Total: ₹${totalPrice}

I would like to book this home service in Lucknow!`;

    const url = `https://wa.me/${BUSINESS_INFO.rawPhone}?text=${encodeURIComponent(summary)}`;
    window.open(url, '_blank');
  };

  const handleBookLook = () => {
    const customTitle = `Custom Nail Set: ${selectedShape.name} (${selectedFinish.name} + ${selectedAccent.name})`;
    onOpenBooking(customTitle);
  };

  return (
    <section id="custom-studio" className="py-20 sm:py-28 bg-[#1F1714] text-[#FAF7F2] relative overflow-hidden">
      {/* Ambient background glow accents */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#C89D74]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#B88E3E]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Editorial Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] font-semibold text-[#C89D74] bg-[#382A24] px-4 py-1.5 rounded-full border border-[#C89D74]/30 mb-3 shadow-inner">
            <Wand2 className="w-3.5 h-3.5 text-[#C89D74]" />
            <span>INTERACTIVE GLAM STUDIO</span>
          </div>

          <h2 className="font-serif-luxury text-3xl sm:text-5xl lg:text-6xl font-light text-[#FAF7F2] tracking-tight mb-3">
            DESIGN YOUR BESPOKE LOOK.
          </h2>

          <p className="font-serif-luxury text-lg sm:text-xl text-[#D9C8BE] italic font-normal max-w-2xl mx-auto">
            Customize your dream nail shape, velvet magnetic sheen, and handcrafted 3D accents before our artist arrives at your home.
          </p>
        </div>

        {/* Main Interactive Studio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Real-Time Visual Nail Canvas Simulator */}
          <div className="lg:col-span-5 bg-[#2B201B] border border-[#4A3831] rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative shadow-2xl overflow-hidden">
            {/* Top Status */}
            <div className="flex items-center justify-between pb-4 border-b border-[#4A3831]/80">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#C89D74] font-semibold block">
                  LIVE STUDIO PREVIEW
                </span>
                <span className="font-serif-luxury text-xl font-medium text-[#FAF7F2]">
                  {selectedShape.name}
                </span>
              </div>
              <span className="text-xs px-3 py-1 rounded-full bg-[#C89D74]/20 border border-[#C89D74]/40 text-[#FAF7F2] font-medium">
                {selectedFinish.tag}
              </span>
            </div>

            {/* Visual Hand & Nail Canvas */}
            <div className="relative py-12 flex flex-col items-center justify-center my-4 min-h-[300px]">
              {/* Subtle spotlight back glow */}
              <div
                className="absolute w-44 h-44 rounded-full blur-2xl opacity-40 transition-all duration-700 pointer-events-none"
                style={{ backgroundColor: selectedColor.hex }}
              />

              {/* Hand silhouette layout representation: 5 stylized interactive nail tips */}
              <div className="flex items-end justify-center gap-3 sm:gap-4 relative z-10">
                {[0.82, 0.94, 1, 0.92, 0.74].map((scaleFactor, index) => {
                  const fingerNames = ['Pinky', 'Ring', 'Middle', 'Index', 'Thumb'];
                  const isFocalFinger = index === 1 || index === 2; // Accent on Ring or Middle

                  return (
                    <motion.div
                      key={index}
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      className="flex flex-col items-center"
                    >
                      {/* Nail Tip */}
                      <div
                        className="relative transition-all duration-500 shadow-xl overflow-hidden cursor-pointer"
                        style={{
                          width: `${34 * scaleFactor}px`,
                          height: `${75 * scaleFactor}px`,
                          borderRadius:
                            selectedShape.id === 'almond'
                              ? '45% 45% 15% 15%'
                              : selectedShape.id === 'stiletto'
                              ? '50% 50% 10% 10%'
                              : selectedShape.id === 'coffin'
                              ? '30% 30% 10% 10%'
                              : selectedShape.id === 'square'
                              ? '10% 10% 10% 10%'
                              : '35% 35% 20% 20%'
                        }}
                      >
                        {/* Base Color Fill */}
                        <div
                          className="absolute inset-0 transition-all duration-500"
                          style={{
                            background: selectedColor.isGradient
                              ? `linear-gradient(160deg, ${selectedColor.secondaryHex || selectedColor.hex} 0%, ${selectedColor.hex} 100%)`
                              : selectedColor.hex
                          }}
                        />

                        {/* Finish Texture Effect (Cat Eye Magnetic Sheen, Chrome, or Gloss) */}
                        {selectedFinish.id === 'cat-eye' && (
                          <motion.div
                            animate={{
                              x: ['-40%', '40%', '-40%'],
                              opacity: [0.6, 0.95, 0.6]
                            }}
                            transition={{
                              duration: 3.5,
                              repeat: Infinity,
                              ease: 'easeInOut'
                            }}
                            className="absolute -inset-x-8 inset-y-0 transform -rotate-45"
                            style={{
                              background:
                                'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.7) 50%, transparent 100%)'
                            }}
                          />
                        )}

                        {selectedFinish.id === 'chrome-pearl' && (
                          <div
                            className="absolute inset-0 opacity-70 mix-blend-overlay"
                            style={{
                              background:
                                'linear-gradient(135deg, rgba(255,255,255,0.8) 0%, rgba(200,157,116,0.5) 50%, rgba(255,255,255,0.9) 100%)'
                            }}
                          />
                        )}

                        {/* Glass Gloss highlight */}
                        <div className="absolute top-1 left-1.5 w-1.5 h-1/2 bg-white/40 rounded-full blur-[0.5px]" />

                        {/* Accent Overlay on Ring finger or Middle finger */}
                        {isFocalFinger && selectedAccent.id !== 'none' && (
                          <div className="absolute inset-0 flex items-center justify-center pointer-events-none text-xs">
                            {selectedAccent.id === 'floral-3d' && (
                              <span className="drop-shadow-md text-sm animate-pulse">🌸</span>
                            )}
                            {selectedAccent.id === 'gold-foil' && (
                              <div className="w-full h-full bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:4px_4px] opacity-80" />
                            )}
                            {selectedAccent.id === 'rhinestones' && (
                              <span className="drop-shadow-lg text-xs animate-bounce">💎</span>
                            )}
                            {selectedAccent.id === 'heart-art' && (
                              <span className="drop-shadow-md text-xs text-white/90">🤍</span>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Finger Joint Visual Stem */}
                      <div
                        className="w-full bg-[#3D2C24] border-t border-[#4A3831] mt-1 rounded-b-md shadow-inner"
                        style={{ height: `${30 * scaleFactor}px` }}
                      />
                      <span className="text-[9px] text-[#A8968B] mt-1 uppercase tracking-wider font-light">
                        {fingerNames[index]}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Summary Bar */}
            <div className="pt-4 border-t border-[#4A3831]/80 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#A8968B] flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#C89D74]" />
                  <span>Duration: ~75–90 mins</span>
                </span>
                <span className="text-[#FAF7F2] font-semibold">
                  Estimated: <strong className="text-[#C89D74] text-sm">₹{totalPrice}</strong>
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={handleBookLook}
                  className="py-2.5 px-3 rounded-xl bg-[#C89D74] hover:bg-[#B88E3E] text-[#241A16] font-semibold text-xs tracking-wider uppercase flex items-center justify-center gap-1.5 transition-all shadow-md active:scale-95 cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>BOOK THIS LOOK</span>
                </button>

                <button
                  onClick={handleCustomWhatsApp}
                  className="py-2.5 px-3 rounded-xl bg-[#1F5438] hover:bg-[#163E29] text-[#FAF7F2] font-semibold text-xs tracking-wider uppercase flex items-center justify-center gap-1.5 transition-all shadow-md active:scale-95 cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>SEND ON WA</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Customization Controls */}
          <div className="lg:col-span-7 bg-[#251B17] border border-[#4A3831] rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl">
            <div>
              {/* Studio Tabs */}
              <div className="grid grid-cols-4 gap-2 p-1.5 bg-[#1A120F] rounded-2xl border border-[#382A24] mb-6">
                {[
                  { id: 'shape', label: '1. Shape' },
                  { id: 'finish', label: '2. Sheen & Finish' },
                  { id: 'color', label: '3. Shade' },
                  { id: 'accent', label: '4. 3D Accent' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`py-2 px-1 text-center text-xs font-semibold rounded-xl transition-all cursor-pointer truncate ${
                      activeTab === tab.id
                        ? 'bg-[#C89D74] text-[#241A16] shadow'
                        : 'text-[#D9C8BE] hover:text-[#FAF7F2] hover:bg-[#2B201B]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab 1: Shape Selection */}
              {activeTab === 'shape' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-3"
                >
                  <h3 className="text-xs uppercase tracking-widest text-[#C89D74] font-semibold mb-3">
                    Choose Your Silhouette:
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {NAIL_SHAPES.map((shape) => {
                      const isSelected = selectedShape.id === shape.id;
                      return (
                        <div
                          key={shape.id}
                          onClick={() => setSelectedShape(shape)}
                          className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                            isSelected
                              ? 'bg-[#382A24] border-[#C89D74] shadow-lg text-[#FAF7F2]'
                              : 'bg-[#1F1714] border-[#4A3831] hover:border-[#C89D74]/60 text-[#D9C8BE]'
                          }`}
                        >
                          <div>
                            <div className="text-sm font-semibold flex items-center gap-2">
                              <span>{shape.name}</span>
                              {isSelected && <Check className="w-3.5 h-3.5 text-[#C89D74]" />}
                            </div>
                            <div className="text-[11px] text-[#A8968B] mt-0.5">{shape.desc}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* Tab 2: Finish / Sheen */}
              {activeTab === 'finish' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-3"
                >
                  <h3 className="text-xs uppercase tracking-widest text-[#C89D74] font-semibold mb-3">
                    Select Texture & Optical Sheen:
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {NAIL_FINISHES.map((finish) => {
                      const isSelected = selectedFinish.id === finish.id;
                      return (
                        <div
                          key={finish.id}
                          onClick={() => setSelectedFinish(finish)}
                          className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                            isSelected
                              ? 'bg-[#382A24] border-[#C89D74] shadow-lg text-[#FAF7F2]'
                              : 'bg-[#1F1714] border-[#4A3831] hover:border-[#C89D74]/60 text-[#D9C8BE]'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-9 h-9 rounded-xl ${finish.gradientClass} border border-white/20 shadow-inner shrink-0`}
                            />
                            <div>
                              <div className="text-sm font-semibold flex items-center gap-1.5">
                                <span>{finish.name}</span>
                              </div>
                              <div className="text-[11px] text-[#C89D74] font-medium">
                                {finish.priceDelta === 0 ? 'Included in Base' : `+ ₹${finish.priceDelta}`}
                              </div>
                            </div>
                          </div>
                          {isSelected && <Check className="w-4 h-4 text-[#C89D74]" />}
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* Tab 3: Color Palette */}
              {activeTab === 'color' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-3"
                >
                  <h3 className="text-xs uppercase tracking-widest text-[#C89D74] font-semibold mb-3">
                    Choose Editorial Shade:
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {NAIL_COLORS.map((col) => {
                      const isSelected = selectedColor.id === col.id;
                      return (
                        <div
                          key={col.id}
                          onClick={() => setSelectedColor(col)}
                          className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                            isSelected
                              ? 'bg-[#382A24] border-[#C89D74] shadow-lg text-[#FAF7F2]'
                              : 'bg-[#1F1714] border-[#4A3831] hover:border-[#C89D74]/60 text-[#D9C8BE]'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className="w-7 h-7 rounded-full border border-white/30 shadow shrink-0"
                              style={{
                                background: col.isGradient
                                  ? `linear-gradient(135deg, ${col.secondaryHex} 0%, ${col.hex} 100%)`
                                  : col.hex
                              }}
                            />
                            <span className="text-xs font-semibold">{col.name}</span>
                          </div>
                          {isSelected && <Check className="w-3.5 h-3.5 text-[#C89D74]" />}
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* Tab 4: 3D Accents */}
              {activeTab === 'accent' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-3"
                >
                  <h3 className="text-xs uppercase tracking-widest text-[#C89D74] font-semibold mb-3">
                    Hand-Applied Artwork & Charms:
                  </h3>
                  <div className="grid grid-cols-1 gap-2.5">
                    {NAIL_ACCENTS.map((acc) => {
                      const isSelected = selectedAccent.id === acc.id;
                      return (
                        <div
                          key={acc.id}
                          onClick={() => setSelectedAccent(acc)}
                          className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                            isSelected
                              ? 'bg-[#382A24] border-[#C89D74] shadow-lg text-[#FAF7F2]'
                              : 'bg-[#1F1714] border-[#4A3831] hover:border-[#C89D74]/60 text-[#D9C8BE]'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-base">{acc.iconLabel.split(' ')[0]}</span>
                            <div>
                              <div className="text-xs font-semibold">{acc.name}</div>
                              <div className="text-[10px] text-[#C89D74]">
                                {acc.priceDelta === 0 ? 'No extra fee' : `+ ₹${acc.priceDelta} for focal nails`}
                              </div>
                            </div>
                          </div>
                          {isSelected && <Check className="w-3.5 h-3.5 text-[#C89D74]" />}
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </div>

            {/* Quick Navigation Footer */}
            <div className="mt-8 pt-4 border-t border-[#4A3831] flex items-center justify-between text-xs">
              <div className="text-[#A8968B]">
                Looking for another service? All home packages include sanitized equipment setup.
              </div>
              <button
                onClick={() => {
                  const tabs: Array<'shape' | 'finish' | 'color' | 'accent'> = ['shape', 'finish', 'color', 'accent'];
                  const currentIndex = tabs.indexOf(activeTab);
                  const nextIndex = (currentIndex + 1) % tabs.length;
                  setActiveTab(tabs[nextIndex]);
                }}
                className="inline-flex items-center gap-1.5 text-[#C89D74] hover:text-[#FAF7F2] font-semibold tracking-wider uppercase transition-colors cursor-pointer"
              >
                <span>NEXT STEP</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
