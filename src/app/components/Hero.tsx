import React, { useState } from 'react';
import { useStone } from '../context/StoneContext';
import { ArrowRight, Play, Sparkles, ChevronDown, Award, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router';
import HeroSlider, { HeroSlide } from './ui/HeroSlider';

export const Hero: React.FC = () => {
  const { setIsConsultationModalOpen } = useStone();
  const navigate = useNavigate();
  const [activeSlide, setActiveSlide] = useState<HeroSlide | null>(null);

  const handleScrollToCollections = () => {
    const el = document.getElementById('featured-collections');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    else navigate('/products');
  };

  return (
    <section className="relative w-full h-screen min-h-[750px] overflow-hidden flex items-center justify-start select-none bg-[#0D0D0D]">
      {/* Background Image Slider */}
      <div className="absolute inset-0 z-0 w-full h-full">
        <HeroSlider onSlideChange={(slide) => setActiveSlide(slide)} />
      </div>

      {/* Left-Aligned Hero Content Overlay */}
      <div className="relative z-20 w-full max-w-[1500px] mx-auto px-6 sm:px-10 lg:px-14 pt-16 sm:pt-20 pointer-events-none">
        <div className="max-w-2xl space-y-4 sm:space-y-6 pointer-events-auto">
          {/* Small Label Pill */}
         
          {/* Dynamic Compact Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <h1 className="font-serif-luxury text-2xl sm:text-4xl md:text-5xl lg:text-[56px] font-bold tracking-tight text-white leading-[1.12] drop-shadow-xl">
              {activeSlide ? activeSlide.title : "Nature's Finest Stone,"}
              <br />
              <span className="bg-gradient-to-r from-[#C8A96A] via-[#E5C37E] to-[#D8B98A] bg-clip-text text-transparent italic font-normal">
                Engineered to Perfection
              </span>
            </h1>
          </motion.div>

          {/* Compact Subtitle (Max Width 550px) */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xs sm:text-base text-white/80 font-sans-luxury font-light leading-relaxed max-w-[550px] drop-shadow"
          >
            {activeSlide
              ? activeSlide.subtitle
              : 'Quarry-direct marble, granite, and sintered porcelain slabs crafted for ultra-luxury architecture and bespoke interior masterpieces.'}
          </motion.p>

          {/* Small CTA Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap items-center gap-3 pt-2"
          >
            {/* Primary Compact Pill Button: Explore Collection */}
            <button
              onClick={handleScrollToCollections}
              className="group relative px-5 py-2.5 sm:px-6 sm:py-3 rounded-full bg-gradient-to-r from-[#C8A96A] to-[#D8B98A] text-black font-sans-luxury text-[11px] sm:text-xs tracking-wider uppercase font-bold shadow-md hover:scale-105 active:scale-95 transition-all duration-200 flex items-center gap-2 overflow-hidden"
            >
              <span className="relative z-10">Explore Collection</span>
              <ArrowRight className="w-3.5 h-3.5 relative z-10 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            {/* Secondary Compact Glass Button: Watch Factory Tour */}
            <button
              onClick={() => setIsConsultationModalOpen(true)}
              className="group relative px-4 py-2.5 sm:px-5 sm:py-3 rounded-full bg-white/15 dark:bg-black/40 hover:bg-white/25 backdrop-blur-md border border-white/20 hover:border-[#C8A96A]/60 text-white font-sans-luxury text-[11px] sm:text-xs tracking-wider uppercase font-semibold transition-all duration-200 flex items-center gap-2 shadow-sm hover:scale-105 active:scale-95"
            >
              <div className="w-5 h-5 rounded-full bg-[#C8A96A]/20 flex items-center justify-center text-[#C8A96A] group-hover:bg-[#C8A96A] group-hover:text-black transition-colors">
                <Play className="w-3 h-3 fill-current ml-0.5" />
              </div>
              <span>Watch Factory</span>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Center Scroll Indicator Anchored at Bottom */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 pointer-events-auto">
        <button
          onClick={handleScrollToCollections}
          className="group flex flex-col items-center gap-1 text-white/60 hover:text-[#C8A96A] transition-colors p-1.5"
          aria-label="Scroll to content"
        >
          <div className="p-2 rounded-full bg-black/40 backdrop-blur-md border border-white/10 group-hover:border-[#C8A96A]/40 transition-all duration-200 animate-bounce">
            <ChevronDown className="w-4 h-4" />
          </div>
        </button>
      </div>
    </section>
  );
};

export default Hero;
