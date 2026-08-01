import React from 'react';
import { STONE_CATEGORIES } from '../data/stoneData';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router';

export const FeaturedCollections: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section id="featured-collections" className="py-24 bg-[#FFFFFF] dark:bg-[#0A0A0C] text-gray-900 dark:text-gray-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Minimal Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs uppercase tracking-widest text-[#B68D5A] font-bold flex items-center gap-2">
              Architectural Stone Portfolio
            </span>
            <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold tracking-tight text-gray-900 dark:text-white">
              Featured Stone Collections
            </h2>
          </div>

          <button
            onClick={() => navigate('/products')}
            className="self-start md:self-end px-6 py-3 rounded-full border border-gray-300 dark:border-white/10 hover:border-[#B68D5A] hover:bg-[#B68D5A] hover:text-black text-xs uppercase tracking-widest font-bold transition-all flex items-center gap-2 group shadow-sm"
          >
            <span>Explore All Slabs ({STONE_CATEGORIES.reduce((acc, c) => acc + c.count, 0)}+)</span>
            <ArrowUpRight className="w-4 h-4 text-[#B68D5A] group-hover:text-black transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Full-Bleed Image Masonry Cards (Focus on Image, Minimal Text) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {STONE_CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              onClick={() => navigate(`/products?category=${encodeURIComponent(category.name)}`)}
              className={`group relative rounded-3xl overflow-hidden bg-black border border-gray-200 dark:border-white/10 hover:border-[#B68D5A] shadow-xl hover:shadow-[0_25px_60px_rgba(182,141,90,0.25)] transition-all duration-500 hover:-translate-y-1.5 cursor-pointer h-[440px] sm:h-[500px] lg:h-[540px] ${
                idx === 0 ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              {/* Full Bleed Image with Smooth Zoom */}
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108 opacity-95 group-hover:opacity-100"
              />

              {/* Gentle Dark Bottom Gradient */}
              <div className="absolute inset-0  to-transparent pointer-events-none transition-opacity duration-500" />
              
              {/* Hover Golden Border Glow */}
              <div className="absolute inset-0 border border-transparent group-hover:border-[#B68D5A]/40 rounded-3xl transition-colors duration-500 pointer-events-none" />

              {/* Top-Right Badge: Count */}
              <div className="absolute top-5 right-5 z-10">
                <span className="px-3.5 py-1.5 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white font-mono text-[11px] uppercase tracking-wider font-semibold shadow-md">
                  {category.count}+ Slabs
                </span>
              </div>

              {/* Minimal Bottom Floating Details */}
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 z-10 flex items-end justify-between pointer-events-none">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase tracking-widest text-[#D8B98A] font-bold block">
                    Collection
                  </span>
                  <h3 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-white tracking-tight leading-none [text-shadow:0_2px_12px_rgba(0,0,0,0.8)]">
                    {category.name}
                  </h3>
                </div>

                <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/25 group-hover:bg-[#B68D5A] group-hover:text-black text-white flex items-center justify-center transition-all duration-300 shadow-lg group-hover:scale-110 shrink-0">
                  <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
