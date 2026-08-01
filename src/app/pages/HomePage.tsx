import React, { useEffect } from 'react';
import { Hero } from '../components/Hero';
import { LuxuryCategorySection } from '../components/LuxuryCategorySection';
import { FeaturedCollections } from '../components/FeaturedCollections';

import Lenis from '@studio-freight/lenis';
import { Component } from '../components/ui/parallax-scroll-feature-section';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { ShowroomLocations } from '../components/ShowroomLocations';
import { BlogSection } from '../components/BlogSection';
import { ConsultationFormSection } from '../components/ConsultationFormSection';

export const HomePage: React.FC = () => {
  useEffect(() => {
    const lenis = new Lenis();
    
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#FFFFFF] dark:bg-[#0A0A0C] text-gray-900 dark:text-gray-100 overflow-x-clip">
      {/* 1. HERO SECTION */}
      <Hero />

      {/* LUXURY SHOWROOM CATEGORY SECTION */}
      <LuxuryCategorySection />

      {/* 2. FEATURED STONE COLLECTIONS */}
      <FeaturedCollections />

      {/* LUXURY PARALLAX ATELIER */}
    
    <Component />



      {/* 3. WHY CHOOSE US */}
      <WhyChooseUs />

      {/* 5. SHOWROOM LOCATIONS */}
      <ShowroomLocations />


      {/* 8. BLOG SECTION */}
      <BlogSection />

      {/* 9. CONTACT & CONSULTATION SECTION */}
      <ConsultationFormSection />
    </div>
  );
};
