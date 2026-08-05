'use client'

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "./utils";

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
    offset: ["start end", "center start"],
  });

  const opacityContent = useTransform(scrollYProgress, [0, 0.6], [0, 1]);
  const clipProgress = useTransform(
    scrollYProgress,
    [0, 0.6],
    ["inset(0 100% 0 0)", "inset(0 0% 0 0)"]
  );

  const translateContent = useTransform(scrollYProgress, [0, 1], [-40, 0]);

  return (
<section
  ref={targetRef}
  className={cn(
    `
    min-h-[75vh]
    md:min-h-screen
    flex
    flex-col
    md:flex-row
    items-center
    justify-center
    gap-6
    md:gap-20
    px-6
    sm:px-10
    lg:px-20
    pt-4
    pb-8
    md:py-0
    `,
    section.reverse && "md:flex-row-reverse"
  )}
>


      
      {/* Image */}
      <motion.div
        style={{
          opacity: opacityContent,
          clipPath: clipProgress,
        }}
        className=" w-full md:flex-1 flex justify-center order-1"
      >
        <img
          src={section.imageUrl}
          alt={section.title}
          loading="lazy"
          draggable={false}
          className="
            w-full
            max-w-[300px]
            sm:max-w-[380px]
            md:max-w-[450px]
            lg:max-w-[520px]
            aspect-square
            object-cover
            rounded-2xl
            md:rounded-3xl
            shadow-2xl
            border
            border-gray-200
            dark:border-white/10
            transition-all
            duration-500
            hover:scale-[1.03]
            hover:border-[#C8A96A]
            hover:shadow-[0_20px_60px_rgba(200,169,106,0.25)]
          "
        />
      </motion.div>

      {/* Text */}
      <motion.div
        style={{ y: translateContent }}
        className="
          w-full
          md:flex-1
          max-w-xl
          order-2
          text-center
          md:text-left
        "
      >
        <h2
          className="
            font-cinzel
            font-bold
            text-3xl
            sm:text-4xl
            md:text-5xl
            lg:text-6xl
            leading-tight
            text-gray-900
            dark:text-white
          "
        >
          {section.title}
        </h2>

        <motion.p
          style={{ y: translateContent }}
          className="
            mt-5
            md:mt-8
            text-base
            md:text-lg
            leading-8
            text-gray-600
            dark:text-white/70
          "
        >
          {section.description}
        </motion.p>
      </motion.div>
    </section>
  );
};

export const Component = () => {
  const sections: Section[] = [
    {
      id: 1,
      title: "Factory Tour",
      description:
        "Experience our state-of-the-art stone processing unit equipped with precision gang saws, bridge cutters, and polishing lines.",
      imageUrl: "/main/3.jpg",
      reverse: false,
    },
    {
      id: 2,
      title: "Red Granite",
      description:
        "Premium Lakha Red and Royal Red Granite slabs direct from our quarries, featuring high compressive strength and rich natural veining.",
      imageUrl: "/main/Lakha-Red-Granite-6.webp",
      reverse: true,
    },
    {
      id: 3,
      title: "Craftsmanship & Quality",
      description:
        "Every slab undergoes rigorous petrographic inspection and nano-sealing to ensure unyielding elegance for generations.",
      imageUrl: "/main/Lakha-Red-Granite-9.webp",
      reverse: false,
    },
  ];

  return (
    <div className="w-full overflow-hidden bg-white dark:bg-[#0A0A0C]">
      <div className="max-w-7xl mx-auto flex flex-col gap-8 md:gap-0">
        {sections.map((section) => (
          <ParallaxFeatureItem key={section.id} section={section} />
        ))}
      </div>
    </div>
  );
};