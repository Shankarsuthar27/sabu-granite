'use client'

import { useRef } from "react"
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown } from "lucide-react"
import { cn } from "./utils"

interface Section {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  reverse: boolean;
}

const ParallaxFeatureItem = ({ section }: { section: Section }) => {
  const targetRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "center start"]
  });

  const opacityContent = useTransform(scrollYProgress, [0, 0.7], [0, 1]);
  const clipProgress = useTransform(scrollYProgress, [0, 0.7], ["inset(0 100% 0 0)", "inset(0 0% 0 0)"]);
  const translateContent = useTransform(scrollYProgress, [0, 1], [-50, 0]);

  return (
    <div 
      ref={targetRef} 
      className={cn(
        "h-screen flex items-center justify-center md:gap-30 gap-10 px-6 sm:px-12 md:px-20",
        section.reverse ? 'flex-row-reverse' : ''
      )}
    >
      <motion.div style={{ y: translateContent }} className="flex-1 max-w-md">
        <h2 className="text-4xl md:text-6xl font-cinzel font-bold text-gray-900 dark:text-white leading-tight">
          {section.title}
        </h2>
        <motion.p 
          style={{ y: translateContent }} 
          className="text-gray-600 dark:text-white/70 mt-3 md:mt-10 font-sans text-sm md:text-base leading-relaxed"
        >
          {section.description}
        </motion.p>
      </motion.div>
      <motion.div 
        style={{ 
          opacity: opacityContent,
          clipPath: clipProgress,
        }}
        className="flex-1 flex justify-center items-center"
      >
        <img 
          src={section.imageUrl} 
          className="w-full max-w-[320px] sm:max-w-[420px] md:max-w-[500px] aspect-square object-cover rounded-3xl shadow-2xl border border-gray-100 dark:border-white/10 hover:border-[#C8A96A]/60 hover:scale-[1.03] hover:shadow-[0_20px_50px_rgba(200,169,106,0.25)] transition-all duration-500 cursor-pointer" 
          alt={`Section ${section.id}`}
        />
      </motion.div>
    </div>
  );
};

export const Component = () => {
  // Array of section data
  const sections: Section[] = [
    {
      id: 1,
      title: "Factory Tour",
      description: "Experience our state-of-the-art stone processing unit equipped with precision gang saws, bridge cutters, and polishing lines.",
      imageUrl: 'main/3.jpg',
      reverse: false
    },
    {
      id: 2,
      title: "Red Granite",
      description: "Premium Lakha Red and Royal Red Granite slabs direct from our quarries, featuring high compressive strength and rich natural veining.",
      imageUrl: 'main/Lakha-Red-Granite-6.webp',
      reverse: true
    },
    {
      id: 3,
      title: "Craftsmanship & Quality",
      description: "Every slab undergoes rigorous petrographic inspection and nano-sealing to ensure unyielding elegance for generations.",
      imageUrl: 'main/Lakha-Red-Granite-9.webp',
      reverse: false
    }
  ];

  return (
    <div className="w-full overflow-hidden bg-white dark:bg-[#0A0A0C]">
      

      <div className="flex flex-col max-w-7xl mx-auto">
        {sections.map((section) => (
          <ParallaxFeatureItem key={section.id} section={section} />
        ))}
      </div>

      {/* <div className="min-h-screen w-full flex flex-col items-center justify-center px-4">
        <h1 className="text-6xl md:text-8xl font-cinzel text-[#C8A96A] tracking-widest">
          The End
        </h1>
      </div> */}
    </div>
  );
};
