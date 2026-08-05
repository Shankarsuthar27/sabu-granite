import React from 'react';
import {
  Award,
  CircleDollarSign,
  Palette,
  Truck,
  HeartHandshake,
  Grid,
  Sparkles
} from 'lucide-react';
import { motion } from 'motion/react';

const FEATURES = [
  {
    icon: Award,
    title: 'Premium Quality Materials'
  },
  {
    icon: CircleDollarSign,
    title: 'Affordable & Competitive Pricing'
  },
  {
    icon: Palette,
    title: 'Latest Designs & Wide Collection'
  },
  {
    icon: Grid,
    title: 'Wide Product Range'
  },
  {
    icon: Truck,
    title: 'Fast & Reliable Delivery'
  },
  {
    icon: HeartHandshake,
    title: 'Trusted Customer Service'
  }
];

const COUNTERS = [
  { value: '5,000+', label: 'Products & Slabs in Stock' },
  { value: '10,000+', label: 'Satisfied Luxury Clients' },
  { value: '25+', label: 'Years of Craftsmanship' },
  { value: '50+', label: 'Suppliers Worldwide' }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 120,
      damping: 14
    }
  }
};

export const WhyChooseUs: React.FC = () => {
  return (
    <section id="why-choose-us" className="py-24 bg-[#F8F8F8] dark:bg-[#0E0E11] text-gray-900 dark:text-gray-100 relative overflow-hidden">
      {/* Background Subtle Gradient Blurs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-[#C8A96A]/10 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -right-20 w-96 h-96 bg-[#C8A96A]/10 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, ease: [0.215, 0.61, 0.355, 1] }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <motion.span
            whileHover={{ scale: 1.05 }}
            className="text-xs uppercase tracking-widest text-[#C8A96A] font-bold inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C8A96A]/10 border border-[#C8A96A]/30 shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C8A96A] animate-pulse" />
            <span>Sabu Granite</span>
          </motion.span>

          <h2 className="font-serif-luxury text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
            Sabu Granite has a large collection of designs.
          </h2>

          <p className="text-gray-600 dark:text-gray-400 text-lg font-sans-luxury font-medium">
            Architects &amp; Designers Choose Us.
          </p>
        </motion.div>

        {/* 6 Compact Luxury Feature Cards with Staggered Entrance */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5 mb-20"
        >
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                whileHover={{
                  y: -6,
                  scale: 1.03,
                  transition: { type: 'spring', stiffness: 350, damping: 18 }
                }}
                className="p-5 rounded-2xl bg-white dark:bg-[#141417] border border-gray-200 dark:border-gray-800 hover:border-[#C8A96A]/60 shadow-md hover:shadow-xl hover:shadow-[#C8A96A]/10 transition-colors duration-300 group relative overflow-hidden flex flex-col items-start justify-between min-h-[160px]"
              >
                {/* Subtle Hover Gradient Glow inside Card */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#C8A96A]/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <motion.div
                  whileHover={{ rotate: 8, scale: 1.12 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                  className="w-11 h-11 rounded-xl bg-[#C8A96A]/10 border border-[#C8A96A]/30 flex items-center justify-center text-[#C8A96A] mb-4 shadow-sm group-hover:bg-[#C8A96A] group-hover:text-black transition-colors duration-300 shrink-0"
                >
                  <Icon className="w-5 h-5" />
                </motion.div>

                <h3 className="font-serif-luxury text-base font-bold text-gray-900 dark:text-white leading-snug group-hover:text-[#C8A96A] transition-colors">
                  {feature.title}
                </h3>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Animated Counter Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 35, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#111114] border border-[#C8A96A]/30 rounded-3xl p-8 sm:p-12 shadow-2xl text-white relative overflow-hidden"
        >
          {/* Ambient Glow in Counter Bar */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#C8A96A]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-y lg:divide-y-0 lg:divide-x divide-white/10 relative z-10">
            {COUNTERS.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + idx * 0.1 }}
                whileHover={{ scale: 1.05, y: -4 }}
                className="pt-4 lg:pt-0 lg:px-4 cursor-default transition-transform"
              >
                <motion.span
                  initial={{ scale: 0.8 }}
                  whileInView={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, delay: 0.3 + idx * 0.1 }}
                  className="font-serif-luxury font-bold text-4xl sm:text-5xl bg-gradient-to-r from-[#E2C78A] via-[#C8A96A] to-[#A38243] bg-clip-text text-transparent block mb-2"
                >
                  {stat.value}
                </motion.span>
                <span className="text-xs uppercase tracking-widest text-gray-300 font-semibold font-sans-luxury">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

