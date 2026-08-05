import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Compass, Calendar, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { ContactInfoCard } from './ContactInfoCard';
import { InteractiveMap } from './InteractiveMap';
import { VisitRequestModal } from './VisitRequestModal';
import { TrustStrip } from './TrustStrip';

export interface CompanyLocationConfig {
  companyName: string;
  address: string;
  phone: string;
  email: string;
  workingHours: string;
  sundayHours: string;
  mapEmbedUrl: string;
  directionsUrl: string;
  latitude: number;
  longitude: number;
}

export const companyLocation: CompanyLocationConfig = {
  companyName: "Sabu Granite Industries",
  address: "F-113, RIICO Industrial Area, Phase III, Jalore, Rajasthan, India — 343001",
  phone: "+91 98292 27777",
  email: "info@sabugranite.com",
  workingHours: "Monday – Saturday: 9:00 AM – 6:00 PM",
  sundayHours: "Sunday: Closed",
  mapEmbedUrl: "https://www.google.com/maps?q=Sabu+Granite+Industries,+Jalore,+Rajasthan&z=13&output=embed",
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=Sabu+Granite+Industries+Jalore+Rajasthan",
  latitude: 24.9346803,
  longitude: 72.6860215,
};

export const LocationSection: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section id="showrooms" className="py-24 bg-[#111114] text-white relative overflow-hidden">
      {/* Background Architectural Grid Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none opacity-40" />

      {/* Subtle Background Radial Gold Glow */}
      <div className="absolute top-1/3 -left-32 w-[500px] h-[500px] bg-[#C8A96A]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 -right-32 w-[500px] h-[500px] bg-[#C8A96A]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* 1. Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mb-16 space-y-4"
        >
          <div className="flex items-center gap-3">
            <span className="text-xs uppercase tracking-widest text-[#C8A96A] font-bold inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C8A96A]/10 border border-[#C8A96A]/30">
              <Compass className="w-3.5 h-3.5 text-[#C8A96A]" />
              <span>STRATUM VI — VISIT US</span>
            </span>
            <div className="h-px bg-gradient-to-r from-[#C8A96A]/40 to-transparent flex-1 max-w-[120px]" />
          </div>

          <h2 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-none">
            Come to the source.
          </h2>

          <p className="text-gray-400 text-base sm:text-lg font-sans-luxury leading-relaxed max-w-2xl">
            Visit our manufacturing facility and experience the scale, precision, and craftsmanship behind every slab we produce.
          </p>

          {/* Animated Architectural Line */}
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-1 bg-[#C8A96A] rounded-full mt-4"
          />
        </motion.div>

        {/* 50/50 Split Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">

          {/* LEFT SIDE: Contact Information & Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">

            {/* 4 Interactive Contact Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <ContactInfoCard
                icon={MapPin}
                eyebrow="FACILITY"
                title="VISIT OUR FACILITY"
                value={companyLocation.companyName}
                subValue={companyLocation.address}
                href={companyLocation.directionsUrl}
                actionLabel="View on Maps"
              />

              <ContactInfoCard
                icon={Phone}
                eyebrow="DIRECT"
                title="CALL OUR TEAM"
                value={companyLocation.phone}
                subValue="Direct Factory Line"
                href={`tel:${companyLocation.phone.replace(/\s+/g, '')}`}
                actionLabel="Call Now"
              />

              <ContactInfoCard
                icon={Mail}
                eyebrow="ENQUIRY"
                title="SEND AN ENQUIRY"
                value={companyLocation.email}
                subValue="24/7 Concierge Support"
                href={`mailto:${companyLocation.email}`}
                actionLabel="Email Us"
              />

              <ContactInfoCard
                icon={Clock}
                eyebrow="HOURS"
                title="WORKING HOURS"
                value={companyLocation.workingHours}
                subValue={companyLocation.sundayHours}
              />
            </div>

            {/* 6. CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                href={companyLocation.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-4 px-6 rounded-2xl bg-[#C8A96A] hover:bg-[#D4B677] text-black font-bold text-xs uppercase tracking-widest transition-all shadow-xl flex items-center justify-center gap-2 group"
              >
                <span>Get Directions</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                onClick={() => setIsModalOpen(true)}
                className="flex-1 py-4 px-6 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/20 hover:border-[#C8A96A] text-white font-bold text-xs uppercase tracking-widest transition-all shadow-xl flex items-center justify-center gap-2 group"
              >
                <Calendar className="w-4 h-4 text-[#C8A96A]" />
                <span>Request Factory Visit</span>
              </button>
            </div>

          </div>

          {/* RIGHT SIDE: Interactive Map */}
          <div className="lg:col-span-7">
            <InteractiveMap
              mapEmbedUrl={companyLocation.mapEmbedUrl}
              companyName={companyLocation.companyName}
              location="Jalore, Rajasthan"
              directionsUrl={companyLocation.directionsUrl}
            />
          </div>

        </div>

        {/* 11. Bottom Trust Strip */}
        <TrustStrip />

      </div>

      {/* Factory Visit Modal */}
      <VisitRequestModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
};
