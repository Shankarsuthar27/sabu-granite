import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router';
import { useStone } from '../context/StoneContext';
import {
  Pickaxe,
  Factory,
  Grid2X2,
  Scissors,
  Sparkles,
  ShieldCheck,
  Truck,
  Award,
  ChevronRight,
  ArrowRight,
  PhoneCall,
  CheckCircle2,
  Building2,
  Hotel,
  Landmark,
  Layers,
  X,
  Globe2,
  Box,
  Compass
} from 'lucide-react';

interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ReactNode;
  image: string;
  features: string[];
}

interface TimelineStep {
  step: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'blocks',
    title: 'Lakha Red Granite Blocks',
    subtitle: 'Direct Quarry Extraction & Raw Block Sorting',
    description: 'We directly extract, sort, and process prime Lakha Red Granite blocks from our company-owned quarries in Jalore, Rajasthan. Every block is inspected for structural integrity, vibrant coloration, and grain purity.',
    icon: <Pickaxe className="w-6 h-6 text-[#C8A96A]" />,
    image: 'main/Lakha-Red-Granite-9.webp',
    features: ['Direct Quarry Source', 'Custom Block Dimensions', 'Uniform Grain Structure', 'Export-Grade Crack-Free Blocks']
  },
  {
    id: 'slabs',
    title: 'Granite Slab Manufacturing',
    subtitle: 'Gang Saw Cutting, Calibrating & Polishing',
    description: 'Equipped with heavy-duty multi-blade Gang Saws and automated calibrators, our production unit processes high-volume jumbo granite slabs with 0.5mm precision thickness control.',
    icon: <Factory className="w-6 h-6 text-[#C8A96A]" />,
    image: 'granite/main11.jpeg',
    features: ['High-Capacity Gang Saws', 'Jumbo Slab Sizes (3200 x 1950 mm)', 'Precision 20mm & 30mm Thickness', 'Book-Matched Pattern Sorting']
  },
  {
    id: 'tiles',
    title: 'Granite Tile Manufacturing',
    subtitle: 'Precision Vitrified & Standard Tile Cutting',
    description: 'We manufacture standardized and custom-sized Lakha Red Granite tiles for residential flooring, commercial lobbies, and heavy foot-traffic industrial applications.',
    icon: <Grid2X2 className="w-6 h-6 text-[#C8A96A]" />,
    image: 'hh.jpeg',
    features: ['Standard Sizes: 60x60, 60x120, 80x160 cm', 'Mirror & Matt Industrial Finishes', 'Chamfered & Beveled Edges', 'Heavy Foot-Traffic Endurance']
  },
  {
    id: 'custom',
    title: 'Custom Architectural Cutting',
    subtitle: 'Bespoke Countertops, Columns & CNC Profiles',
    description: 'Our skilled artisans and CNC bridge cutters handle bespoke architectural stone requests, including kitchen counter tops, staircase treads, columns, and temple decor.',
    icon: <Scissors className="w-6 h-6 text-[#C8A96A]" />,
    image: 'main/main.jpg',
    features: ['CNC Precision Profiling', 'Kitchen & Bathroom Countertops', 'Staircases & Molded Skirtings', 'Architectural Columns & Carvings']
  },
  {
    id: 'polishing',
    title: 'Multi-Surface Granite Polishing',
    subtitle: 'Mirror, Honed, Leather, Flamed & Bush-Hammered',
    description: 'Utilizing automated Italian polishing heads, we offer a wide variety of custom surface finishes engineered for aesthetic luxury or non-slip outdoor applications.',
    icon: <Sparkles className="w-6 h-6 text-[#C8A96A]" />,
    image: 'main/Lakha-Red-Granite-6.webp',
    features: ['Ultra-Gloss Mirror Finish', 'Soft Matte Honed Texture', 'Tactile Leather Finish', 'Non-Slip Flamed & Bush-Hammered']
  },
  {
    id: 'processing',
    title: 'Stone Processing & Edge Calibrating',
    subtitle: 'Edge Profiling, Waterproofing & Resin Treatment',
    description: 'Every slab and tile undergoes epoxy resin reinforcement, edge chamfering, anti-stain sealant application, and automated ultrasonic thickness calibration.',
    icon: <Layers className="w-6 h-6 text-[#C8A96A]" />,
    image: 'granite/main10.jpeg',
    features: ['Vacuum Epoxy Resin Treatment', 'Automated Edge Profiling', 'Hydrophobic Stain Protection', 'Zero-Warp Calibrated Flatness']
  },
  {
    id: 'bulk',
    title: 'Bulk & Global Export Supply',
    subtitle: 'Large-Scale Production & Freight Shipping',
    description: 'As one of India’s premier Lakha Red Granite suppliers, we deliver container-load orders to commercial builders, international stone importers, and government infrastructure projects.',
    icon: <Truck className="w-6 h-6 text-[#C8A96A]" />,
    image: 'yard.jpg.jpeg',
    features: ['Container Sea Freight Shipping', 'FOB & CIF Export Terms', 'Heavy Wooden Crate Packaging', 'Guaranteed Timely Delivery Schedules']
  },
  {
    id: 'inspection',
    title: 'Rigorous Quality Assurance',
    subtitle: 'Digital Spectrometry, Thickness & Flaw Audit',
    description: 'Our dedicated quality control engineers audit every stone batch against international European and ASTM hardness, color consistency, and dimension standards.',
    icon: <ShieldCheck className="w-6 h-6 text-[#C8A96A]" />,
    image: 'main/Lakha-Red-Granite-.jpg',
    features: ['Spectrophotometer Color Grading', 'Digital Caliper Thickness Test', 'Micro-Fissure Ultrasonic Scan', 'Final Export Crate Seal Inspection']
  }
];

const TIMELINE_STEPS: TimelineStep[] = [
  { step: '01', title: 'Quarrying', description: 'Eco-friendly blasting and wire-saw slicing at quarry', icon: <Pickaxe className="w-5 h-5 text-[#C8A96A]" /> },
  { step: '02', title: 'Block Extraction', description: 'Sorting jumbo raw granite blocks with heavy cranes', icon: <Box className="w-5 h-5 text-[#C8A96A]" /> },
  { step: '03', title: 'Factory Transit', description: 'Transporting blocks to our Jalore processing factory', icon: <Truck className="w-5 h-5 text-[#C8A96A]" /> },
  { step: '04', title: 'Gang Saw Cutting', description: 'Precision multi-blade slicing into 20mm & 30mm slabs', icon: <Scissors className="w-5 h-5 text-[#C8A96A]" /> },
  { step: '05', title: 'Auto Polishing', description: '16-head automated Italian polishing for mirror luster', icon: <Sparkles className="w-5 h-5 text-[#C8A96A]" /> },
  { step: '06', title: 'Quality Audit', description: 'Digital thickness, gloss level, and flaw verification', icon: <ShieldCheck className="w-5 h-5 text-[#C8A96A]" /> },
  { step: '07', title: 'Seaworthy Packing', description: 'Bundling slabs in fumigated wooden A-frames & crates', icon: <Layers className="w-5 h-5 text-[#C8A96A]" /> },
  { step: '08', title: 'Global Delivery', description: 'Despatching container loads to domestic & export ports', icon: <Globe2 className="w-5 h-5 text-[#C8A96A]" /> }
];

const GALLERY_IMAGES = [
  { id: 1, title: 'Jumbo Lakha Red Granite Block Sorting', category: 'Quarry & Mining', src: 'main/Lakha-Red-Granite-9.webp' },
  { id: 2, title: 'Gang Saw Production Line', category: 'Factory Machinery', src: 'granite/main11.jpeg' },
  { id: 3, title: 'High-Gloss Lakha Red Polished Slabs', category: 'Finished Slabs', src: 'main/Lakha-Red-Granite-.jpg' },
  { id: 4, title: 'Precision Cut Floor Tiles Yard', category: 'Granite Tiles', src: 'hh.jpeg' },
  { id: 5, title: 'Automated Surface Calibration Unit', category: 'Processing Line', src: 'granite/main10.jpeg' },
  { id: 6, title: 'Factory Stockyard & Container Loading', category: 'Warehouse & Export', src: 'yard.jpg.jpeg' },
];

const INDUSTRIES = [
  { title: 'Commercial Towers & Malls', desc: 'Heavy-duty Lakha Red granite cladding and durable flooring for high footfall spaces.', icon: <Building2 className="w-7 h-7 text-[#C8A96A]" /> },
  { title: 'Luxury Hotels & Resorts', desc: 'Mirror-polished granite foyers, grand staircases, and spa counters.', icon: <Hotel className="w-7 h-7 text-[#C8A96A]" /> },
  { title: 'Monumental Temples & Heritage Sites', desc: 'Authentic Indian Lakha Red stone carved for pillars, altars, and sacred floors.', icon: <Landmark className="w-7 h-7 text-[#C8A96A]" /> },
  { title: 'Residential Estates & Villas', desc: 'Bespoke kitchen countertops, bathroom vanities, and outdoor patio paving.', icon: <Compass className="w-7 h-7 text-[#C8A96A]" /> },
  { title: 'Hospitals & Healthcare Centers', desc: 'Hygienic, anti-bacterial, non-porous polished stone surfaces.', icon: <ShieldCheck className="w-7 h-7 text-[#C8A96A]" /> },
  { title: 'Infrastructure & Airports', desc: 'Flame-finished non-slip paving for plazas, metro stations, and terminals.', icon: <Globe2 className="w-7 h-7 text-[#C8A96A]" /> }
];

export default function ServicesPage() {
  const navigate = useNavigate();
  const { setIsConsultationModalOpen } = useStone();
  const [selectedGalleryImage, setSelectedGalleryImage] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-[#FFFFFF] dark:bg-[#0A0A0C] text-gray-900 dark:text-gray-100 font-sans-luxury selection:bg-[#C8A96A]/30 selection:text-[#C8A96A] overflow-x-hidden">
      
      {/* 1. CINEMATIC HERO SECTION */}
      <section className="relative w-full min-h-[90vh] flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#0A0A0C]">
        {/* Parallax / Zoom Background Image */}
        <motion.div 
          initial={{ scale: 1.15 }}
          animate={{ scale: 1.02 }}
          transition={{ duration: 12, ease: "easeOut", repeat: Infinity, repeatType: "mirror" }}
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          <img
            src="granite/main9.jpeg"
            alt="Sabu Granite Manufacturing Factory"
            className="w-full h-full object-cover opacity-40 filter brightness-75"
          />
        </motion.div>

        {/* Ambient Dark Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C] via-[#0A0A0C]/70 to-black/80 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(10,10,12,0.85)_100%)] pointer-events-none" />

        {/* Floating Particles / Dust Glow */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0.1, y: 300, x: (i - 4) * 150 }}
              animate={{ y: -150, opacity: [0.1, 0.4, 0] }}
              transition={{ duration: 10 + i * 2, repeat: Infinity, ease: "linear", delay: i * 1.2 }}
              className="absolute left-1/2 bottom-0 w-2 h-2 rounded-full bg-[#C8A96A]/40 blur-[1px]"
            />
          ))}
        </div>

        {/* Hero Content */}
        <div className="relative z-20 max-w-5xl mx-auto text-center space-y-8 my-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className=""
          >
            
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="font-serif-luxury text-4xl sm:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[1.1]"
          >
            Premium Granite <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-[#F0D59D] via-[#C8A96A] to-[#997637] bg-clip-text text-transparent">
              Manufacturing Services
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="text-base sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-light"
          >
            From Quarry to Finished Stone — Delivering World-Class Lakha Red Granite with Precision, State-of-the-Art Technology, and Uncompromising Craftsmanship.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <button
              onClick={() => {
                const el = document.getElementById('services-grid');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#C8A96A] to-[#A08044] text-black font-bold text-xs uppercase tracking-widest hover:brightness-110 shadow-xl shadow-[#C8A96A]/20 transition-all flex items-center justify-center gap-2 group"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button
              onClick={() => setIsConsultationModalOpen(true)}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs uppercase tracking-widest backdrop-blur-md transition-all flex items-center justify-center gap-2"
            >
              <PhoneCall className="w-4 h-4 text-[#C8A96A]" />
              <span>Contact Sales Team</span>
            </button>
          </motion.div>
        </div>
      </section>

      {/* 2. INTRODUCTION SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 border-b border-gray-200 dark:border-gray-800/60">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Typography */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#C8A96A]">
              <Award className="w-4 h-4" />
              <span>25+ Years Industrial Leadership</span>
            </div>

            <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-gray-900 dark:text-white leading-tight">
              India’s Largest Manufacturer of Lakha Red Granite
            </h2>

            <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
              Sabu Granite Industries stands as a cornerstone of India’s natural stone manufacturing sector. Located in Jalore, Rajasthan, we specialize in high-capacity quarrying, gang saw slab cutting, tile calibration, and custom stone fabrication.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="p-4 rounded-2xl bg-gray-50 dark:bg-[#121216] border border-gray-200 dark:border-gray-800 space-y-1">
                <span className="text-2xl font-bold text-[#C8A96A] font-mono">5M+ Sq. Ft.</span>
                <p className="text-xs text-gray-500 dark:text-gray-400">Annual Processing Output</p>
              </div>

              <div className="p-4 rounded-2xl bg-gray-50 dark:bg-[#121216] border border-gray-200 dark:border-gray-800 space-y-1">
                <span className="text-2xl font-bold text-[#C8A96A] font-mono">100% Export</span>
                <p className="text-xs text-gray-500 dark:text-gray-400">Quality Certified Standards</p>
              </div>
            </div>
          </motion.div>

          {/* Right Image Presentation */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative group rounded-3xl overflow-hidden shadow-2xl border border-gray-200 dark:border-gray-800"
          >
            <img
              src="granite/main11.jpeg"
              alt="Sabu Granite Production Unit"
              className="w-full h-[450px] object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
            <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
              <span className="text-xs text-[#C8A96A] font-bold uppercase tracking-widest">Jalore Production Facility</span>
              <h4 className="font-serif-luxury text-xl font-bold">Automated Gang Saw & Polishing Plant</h4>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. SERVICES GRID */}
      <section id="services-grid" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C8A96A]">Comprehensive Manufacturing</span>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-gray-900 dark:text-white">
            Our Core Granite Services
          </h2>
          <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400">
            From raw quarry extraction to international container shipments, discover our end-to-end industrial capabilities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES_LIST.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group relative rounded-3xl bg-gray-50 dark:bg-[#121216] border border-gray-200 dark:border-gray-800/80 hover:border-[#C8A96A]/60 shadow-md hover:shadow-2xl transition-all duration-500 flex flex-col justify-between overflow-hidden"
            >
              {/* Card Image Header */}
              <div className="relative h-56 w-full overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121216] via-transparent to-transparent opacity-90" />
                
                {/* Floating Icon */}
                <div className="absolute top-4 left-4 p-3 rounded-2xl bg-black/60 backdrop-blur-md border border-white/20">
                  {service.icon}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 space-y-4 flex-grow flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#C8A96A] font-mono">
                    Service 0{idx + 1}
                  </span>
                  <h3 className="font-serif-luxury text-xl font-bold text-gray-900 dark:text-white leading-tight">
                    {service.title}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-3">
                    {service.description}
                  </p>
                </div>

                {/* Features Pill List */}
                <div className="space-y-1.5 pt-2">
                  {service.features.slice(0, 2).map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-2 text-[11px] text-gray-700 dark:text-gray-300 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#C8A96A] shrink-0" />
                      <span className="truncate">{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Action CTA */}
                <button
                  onClick={() => setIsConsultationModalOpen(true)}
                  className="w-full mt-4 py-3 rounded-xl bg-gray-200 dark:bg-white/5 group-hover:bg-[#C8A96A] text-gray-900 dark:text-white group-hover:text-black font-bold text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <span>Inquire Service</span>
                  <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. MANUFACTURING PROCESS TIMELINE */}
      <section className="bg-gray-100 dark:bg-[#0E0E12] py-24 border-y border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C8A96A]">Seamless Quality Workflow</span>
            <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-gray-900 dark:text-white">
              Our 8-Step Manufacturing Journey
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              How we transform raw quarry reserves into polished Lakha Red Granite masterpieces.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TIMELINE_STEPS.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="relative p-6 rounded-2xl bg-white dark:bg-[#141418] border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-xl transition-all duration-300 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold font-mono text-[#C8A96A]">{step.step}</span>
                  <div className="p-2.5 rounded-xl bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10">
                    {step.icon}
                  </div>
                </div>

                <div>
                  <h4 className="font-serif-luxury text-lg font-bold text-gray-900 dark:text-white">{step.title}</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FACTORY SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-20">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C8A96A]">Inside Sabu Granite Facility</span>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-gray-900 dark:text-white">
            State-of-the-Art Production Showcase
          </h2>
        </div>

        {/* Feature 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-[#C8A96A] font-mono">01 / Modern Machinery</span>
            <h3 className="font-serif-luxury text-3xl font-bold text-gray-900 dark:text-white">
              Italian Multi-Blade Gang Saws
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              Our factory operates high-precision multi-blade gang saws capable of slicing massive Lakha Red Granite blocks into perfectly uniform 20mm and 30mm thick slabs with zero micro-cracks.
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="px-3.5 py-1.5 rounded-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-xs font-semibold text-gray-700 dark:text-gray-300">High Speed Sawing</span>
              <span className="px-3.5 py-1.5 rounded-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-xs font-semibold text-gray-700 dark:text-gray-300">0.5mm Parallel Tolerance</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-3xl overflow-hidden border border-gray-200 dark:border-gray-800 shadow-2xl"
          >
            <img src="granite/main11.jpeg" alt="Gang Saw Machinery" className="w-full h-[380px] object-cover" />
          </motion.div>
        </div>

        {/* Feature 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1 rounded-3xl overflow-hidden border border-gray-200 dark:border-gray-800 shadow-2xl"
          >
            <img src="granite/main10.jpeg" alt="Automated Polishing Line" className="w-full h-[380px] object-cover" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2 space-y-6"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-[#C8A96A] font-mono">02 / Polishing Technology</span>
            <h3 className="font-serif-luxury text-3xl font-bold text-gray-900 dark:text-white">
              16-Head Automatic Line Polishing
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              Equipped with diamond abrasive grinding heads, our automated line polishing machine delivers a mirror-like ultra-gloss reflective finish that highlights the natural red crystals of Lakha stone.
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="px-3.5 py-1.5 rounded-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-xs font-semibold text-gray-700 dark:text-gray-300">Glass-Mirror Polish</span>
              <span className="px-3.5 py-1.5 rounded-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-xs font-semibold text-gray-700 dark:text-gray-300">Epoxy Resin Armor</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6. WHY CHOOSE OUR SERVICES */}
      <section className="bg-gray-50 dark:bg-[#0A0A0E] py-24 border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C8A96A]">Why Partner With Sabu Granite</span>
            <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-gray-900 dark:text-white">
              Unrivaled Manufacturing Advantages
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Largest Lakha Red Source', desc: 'Direct quarry ownership guaranteeing genuine stone color and continuous long-term supply.' },
              { title: 'Italian Technology Saws', desc: 'Cutting-edge multi-blade gang saws producing mirror-flat calibrated slabs.' },
              { title: 'Export-Grade Quality', desc: '100% inspected against international European and American stone standards.' },
              { title: 'Skilled Craftsmen', desc: 'Over 25 years of master stonecutters and experienced production engineers.' },
              { title: 'Rapid Production Cycle', desc: 'High-volume monthly capacity delivering large architectural orders on time.' },
              { title: 'Custom Dimensional Cuts', desc: 'Tailor-made slab sizes, stair treads, tiles, and CNC counter profiles.' },
              { title: 'Seaworthy Crate Packing', desc: 'Fumigated wooden A-frame crates ensuring zero transit damage worldwide.' },
              { title: 'Direct Factory Pricing', desc: 'Eliminating intermediaries to offer competitive wholesale manufacturer rates.' }
            ].map((adv, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white dark:bg-[#121216] border border-gray-200 dark:border-gray-800/80 shadow-sm hover:border-[#C8A96A] hover:shadow-xl transition-all duration-300 space-y-3 group"
              >
                <CheckCircle2 className="w-6 h-6 text-[#C8A96A] group-hover:scale-110 transition-transform" />
                <h4 className="font-serif-luxury text-base font-bold text-gray-900 dark:text-white">{adv.title}</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{adv.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. INDUSTRIES WE SERVE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C8A96A]">Versatile Applications</span>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-gray-900 dark:text-white">
            Industries We Serve
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {INDUSTRIES.map((ind, i) => (
            <div key={i} className="p-8 rounded-3xl bg-gray-50 dark:bg-[#121216] border border-gray-200 dark:border-gray-800 space-y-4 hover:border-[#C8A96A]/50 transition-all shadow-sm hover:shadow-lg">
              <div className="p-3.5 rounded-2xl bg-white dark:bg-black/50 border border-gray-200 dark:border-white/10 w-fit">
                {ind.icon}
              </div>
              <h4 className="font-serif-luxury text-xl font-bold text-gray-900 dark:text-white">{ind.title}</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{ind.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 8. GALLERY PREVIEW LIGHTBOX */}
      <section className="bg-[#0E0E12] py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C8A96A]">Visual Proof of Excellence</span>
            <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-white">
              Factory & Production Gallery
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GALLERY_IMAGES.map((img) => (
              <div
                key={img.id}
                onClick={() => setSelectedGalleryImage(img.src)}
                className="group relative h-64 rounded-2xl overflow-hidden cursor-pointer border border-white/10 shadow-xl"
              >
                <img src={img.src} alt={img.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#C8A96A]">{img.category}</span>
                  <h4 className="text-sm font-bold text-white leading-tight">{img.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LIGHTBOX MODAL */}
      <AnimatePresence>
        {selectedGalleryImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
          >
            <button
              onClick={() => setSelectedGalleryImage(null)}
              className="absolute top-6 right-6 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 border border-white/20 transition-all"
            >
              <X className="w-6 h-6" />
            </button>
            <img src={selectedGalleryImage} alt="Enlarged Factory View" className="max-h-[85vh] max-w-[90vw] object-contain rounded-2xl shadow-2xl" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* 9. CALL TO ACTION SECTION */}
      <section className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#0A0A0C] text-white text-center overflow-hidden">
        <img src="yard.jpg.jpeg" alt="Sabu Granite Stockyard" className="absolute inset-0 w-full h-full object-cover opacity-20 filter brightness-50" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C] via-[#0A0A0C]/80 to-transparent" />

        <div className="relative z-10 max-w-4xl mx-auto space-y-8">
          <h2 className="font-serif-luxury text-3xl sm:text-6xl font-bold leading-tight">
            Ready to Source Premium <br />
            <span className="text-[#C8A96A]">Lakha Red Granite?</span>
          </h2>
          <p className="text-base sm:text-xl text-gray-300 max-w-2xl mx-auto font-light">
            Get direct manufacturer quotes, request complimentary stone sample chips, or schedule a tour of our Jalore production facility.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={() => setIsConsultationModalOpen(true)}
              className="w-full sm:w-auto px-9 py-4 rounded-full bg-gradient-to-r from-[#C8A96A] to-[#A08044] text-black font-bold text-xs uppercase tracking-widest hover:brightness-110 shadow-2xl shadow-[#C8A96A]/30 transition-all flex items-center justify-center gap-2"
            >
              <span>Request Instant Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => navigate('/contact')}
              className="w-full sm:w-auto px-9 py-4 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs uppercase tracking-widest backdrop-blur-md transition-all"
            >
              Contact Sales Office
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
