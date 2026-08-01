import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';

export interface HeroSlide {
  id: string;
  img: string;
  category: string;
  title: string;
  subtitle: string;
  location?: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    img: '/main7.jpeg',
    category: 'PREMIUM MARBLE & GRANITE',
    title: 'Welcome to Sabu Granites',
   
    subtitle: 'Quarry-direct marble, granite, and sintered porcelain slabs crafted for ultra-luxury architecture, commercial landmarks, and interior masterpieces.',
    location: 'Sabu Granite Factory, India'
  },
  {
    id: 'slide-2',
    img: '/main.jpeg',
    category: 'EXOTIC STONE COLLECTIONS',
     title: "Best Lakha Red Granite",
    subtitle: 'Hand-selected natural marble and rare quartzites quarried from the richest mineral reserves across the globe.',
    location: 'Quarry & Mines Reserve'
  },
  {
    id: 'slide-3',
    img: '/main1.jpeg',
    category: 'ARCHITECTURAL SLABS',
    title: 'Largest Manufacturer of Lakha Red Granites',
    subtitle: 'Custom-cut slabs with precision book-matching for high-end residential mansions, 5-star hotels, and executive spaces.',
    location: 'Processing Hub'
  },
  {
    id: 'slide-4',
    img: '/main3.jpeg',
    category: 'PRECISION PROCESSING',
    title: 'State-of-the-Art Italian Technology',
    subtitle: 'Computer-controlled gang saws and diamond polishing lines delivering mirror-finish polish and flawless dimensional accuracy.',
    location: 'Factory Sawmill'
  },
  {
    id: 'slide-5',
    img: '/main6.jpeg',
    category: 'FINISHED LUXURY INTERIORS',
    title: 'Elegance Sealed in Natural Granite',
    subtitle: 'Stain-resistant, high-durability natural surfaces engineered to withstand decades of daily use without losing brilliance.',
    location: 'Showroom Gallery'
  },
  {
    id: 'slide-6',
    img: '/granite/main11.jpeg',
    category: 'QUARRY DIRECT SUPPLY',
    title: 'Unrivaled Quality at Direct Prices',
    subtitle: 'Exporting premium blocks, gangsaw slabs, and calibrated tiles to over 25 countries worldwide.',
    location: 'Export Yard'
  }
];

interface HeroSliderProps {
  onSlideChange?: (slide: HeroSlide, index: number) => void;
  autoPlayInterval?: number; // milliseconds (default: 6000)
}

export const HeroSlider: React.FC<HeroSliderProps> = ({
  onSlideChange,
  autoPlayInterval = 6000
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progressKey, setProgressKey] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    setProgressKey((prev) => prev + 1);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
    setProgressKey((prev) => prev + 1);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setProgressKey((prev) => prev + 1);
  };

  // Auto-play timer
  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      nextSlide();
    }, autoPlayInterval);
    return () => clearInterval(timer);
  }, [isPlaying, autoPlayInterval, nextSlide]);

  // Keyboard navigation (Left / Right keys)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  // Notify parent component of active slide
  useEffect(() => {
    if (onSlideChange) {
      onSlideChange(HERO_SLIDES[currentIndex], currentIndex);
    }
  }, [currentIndex, onSlideChange]);

  const currentSlide = HERO_SLIDES[currentIndex];

  return (
    <div className="relative w-full h-full overflow-hidden select-none bg-[#0D0D0D]">
      {/* Cinematic Fullscreen Background Slide with Ken Burns Effect */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: [0.25, 1, 0.5, 1] }}
          className="absolute inset-0 w-full h-full"
        >
          {/* Ken Burns Zoom Scale Animation */}
          <motion.div
            initial={{ scale: 1.15, filter: 'brightness(0.9)' }}
            animate={{ scale: 1, filter: 'brightness(0.95)' }}
            transition={{ duration: autoPlayInterval / 1000 + 1, ease: 'easeOut' }}
            className="w-full h-full bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${currentSlide.img})` }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Dark Luxury Cinematic Vignette & Gradient Overlays */}
      <div className="absolute inset-0  pointer-events-none z-[1]" />
      <div className="absolute inset-0 to-transparent pointer-events-none z-[1]" />

      {/* Subtle Warm Gold Vignette Glow */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#B68D5A]/10 rounded-full blur-[140px] pointer-events-none z-[1]" />

      {/* Floating Light Particles Overlay Effect */}
      <div className="absolute inset-0 pointer-events-none z-[2] opacity-30 background-size:32px_32px]" />

      {/* Controls Bar & Progress Indicators (Bottom Right Desktop) */}
      <div className="absolute bottom-8 right-6 sm:right-12 z-30 flex items-center gap-6">
        {/* Slide Counter */}
        <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-white/80 bg-black/40 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 shadow-lg">
          <span className="text-[#B68D5A] font-bold">
            {String(currentIndex + 1).padStart(2, '0')}
          </span>
          <span className="text-white/40">/</span>
          <span>{String(HERO_SLIDES.length).padStart(2, '0')}</span>
        </div>

        {/* Play/Pause Toggle */}
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="p-2.5 rounded-full  backdrop-blur-md border border-white/10 text-white/80 hover:text-white transition-all duration-300 hover:scale-105 active:scale-95"
          title={isPlaying ? 'Pause Slideshow' : 'Play Slideshow'}
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
        </button>

        {/* Prev / Next Arrows */}
        <div className="flex items-center gap-2">
          <button
            onClick={prevSlide}
            className="p-3 rounded-full  hover:text-black backdrop-blur-md border border-white/10 text-white transition-all duration-300 hover:scale-110 active:scale-95 shadow-lg group"
            title="Previous Slide"
          >
            <ChevronLeft className="w-5 h-5 transition-transform group-hover:-translate-x-0.5" />
          </button>
          <button
            onClick={nextSlide}
            className="p-3 rounded-full  hover:text-black backdrop-blur-md border border-white/10 text-white transition-all duration-300 hover:scale-110 active:scale-95 shadow-lg group"
            title="Next Slide"
          >
            <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>

      {/* Animated Bottom Slide Progress Bar */}
      <div className="absolute bottom-0 inset-x-0 h-1 bg-white/10 z-30">
        {isPlaying && (
          <motion.div
            key={progressKey}
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: autoPlayInterval / 1000, ease: 'linear' }}
            className="h-full bg-gradient-to-r from-[#B68D5A] to-[#D6B27A]"
          />
        )}
      </div>

      {/* Thumbnail Bar / Indicator Dots (Bottom Left Desktop) */}
      <div className="absolute bottom-8 left-6 sm:left-12 z-30 hidden md:flex items-center gap-2.5">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === currentIndex;
          return (
            <button
              key={slide.id}
              onClick={() => goToSlide(idx)}
              className={`group relative flex items-center transition-all duration-500 ${
                isActive ? 'w-10' : 'w-3 hover:w-6'
              }`}
              title={slide.title}
            >
              <div
                className={`h-1.5 w-full rounded-full transition-all duration-500 ${
                  isActive
                    ? 'bg-[#B68D5A] shadow-[0_0_12px_rgba(182,141,90,0.8)]'
                    : 'bg-white/30 group-hover:bg-white/60'
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default HeroSlider;
