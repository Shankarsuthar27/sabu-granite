import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';

export const FloatingWhatsAppButton: React.FC = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {/* Phone Direct Call Button */}
      <a
        href="tel:+919829227777"
        className="w-12 h-12 rounded-full bg-[#0B1F44] text-white flex items-center justify-center shadow-2xl hover:bg-black hover:scale-110 transition-all border border-white/20 group relative"
        title="Call +91 9829227777"
      >
        <Phone className="w-5 h-5 text-[#C8A96A]" />
        <span className="absolute right-14 bg-[#0B1F44] text-white text-xs font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-lg border border-white/10">
          Call +91 98292 27777
        </span>
      </a>

      {/* WhatsApp Direct Chat Button */}
      <a
        href="https://wa.me/919829227777?text=Hi%20Sabu%20Granite%2C%20I%20would%20like%20to%20enquire%20about%20your%20products."
        target="_blank"
        rel="noopener noreferrer"
        className="w-13 h-13 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-all border-2 border-white group relative p-3 animate-bounce"
        title="WhatsApp +91 9829227777"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-6 h-6 fill-current text-white">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.403.002 9.803-4.394 9.806-9.8.001-2.615-1.013-5.074-2.859-6.921C16.375 2.036 13.918 1.017 11.3 1.017c-5.409 0-9.81 4.399-9.813 9.8-.001 1.77.464 3.498 1.347 5.022L1.817 21.39l5.961-1.565-.131-.22z"/>
        </svg>
        <span className="absolute right-16 bg-[#25D366] text-white text-xs font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-lg">
          WhatsApp 9829227777
        </span>
      </a>
    </div>
  );
};
