import React from 'react';
import { Calendar, MessageSquare, PhoneCall } from 'lucide-react';

interface ContactFABProps {
  onOpenConsultation: () => void;
}

export const ContactFAB: React.FC<ContactFABProps> = ({ onOpenConsultation }) => {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center group">
      {/* Tooltip on hover */}
      <div className="mr-3 px-3.5 py-2 bg-[#111111]/95 text-[#F8F6F2] text-xs font-medium tracking-wide uppercase rounded-md border border-[#B89B5E]/50 shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap hidden sm:block">
        <span className="text-[#B89B5E]">Strategiegespräch</span> vereinbaren
      </div>

      {/* Round Floating Action Button */}
      <button
        onClick={onOpenConsultation}
        aria-label="Strategiegespräch vereinbaren"
        className="relative w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#B89B5E] text-[#111111] hover:bg-[#D4B36A] flex items-center justify-center shadow-2xl shadow-black/60 transition-all duration-300 transform group-hover:scale-105 active:scale-95 cursor-pointer ring-4 ring-[#111111]/30 border-2 border-[#111111]"
      >
        {/* Subtle pulsing background glow */}
        <span className="absolute inset-0 rounded-full bg-[#B89B5E]/40 animate-ping opacity-75 group-hover:opacity-0 transition-opacity pointer-events-none" />

        {/* Icon */}
        <div className="relative z-10 flex items-center justify-center">
          <Calendar className="w-6 h-6 md:w-7 md:h-7 text-[#111111] transition-transform duration-300 group-hover:rotate-6" />
        </div>
      </button>
    </div>
  );
};
