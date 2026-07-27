import React from 'react';
import { ArrowRight, ChevronDown, ShieldCheck } from 'lucide-react';

interface HeroProps {
  onOpenConsultation: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenConsultation, onNavigate }) => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center bg-[#111111] text-white overflow-hidden pt-20">
      {/* Background Image with Cinematic Dark Gradient Vignette */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=90"
          alt="Exklusive Architektur & Wirtschaftskanzlei"
          className="w-full h-full object-cover object-center opacity-30 transform scale-105 transition-transform duration-10000 ease-out"
        />
        {/* Multilayer Radial Gradient Overlay for Dark Luxury Feel */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/70 to-[#111111]/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111111] via-transparent to-[#111111]/90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#111111]/60 to-[#111111]" />
      </div>

      {/* Decorative Gold Subtle Geometric Lines */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-15">
        <div className="max-w-[1600px] mx-auto h-full grid grid-cols-12 px-6 lg:px-12">
          <div className="border-r border-[#B89B5E]" />
          <div className="col-span-10 border-r border-[#B89B5E]" />
          <div />
        </div>
      </div>

      {/* Hero Main Content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 text-center my-auto py-20 flex flex-col items-center">
        
        {/* Subtle Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 border border-[#B89B5E]/40 bg-[#1B1B1B]/80 backdrop-blur-md mb-8 rounded-full">
          <ShieldCheck className="w-3.5 h-3.5 text-[#B89B5E]" />
          <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#B89B5E]">
            Interdisziplinäre Wirtschaftskanzlei
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="font-serif-luxury text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light tracking-wide leading-[1.1] mb-8 text-white max-w-5xl">
          Aus Steuern,<br />
          <span className="italic font-normal text-[#B89B5E]">Vermögen machen.</span>
        </h1>

        {/* Subheadline */}
        <p className="text-base sm:text-lg md:text-xl text-gray-300 font-light max-w-2xl leading-relaxed mb-12 tracking-wide">
          Strategische Weitsicht und exzellente Beratung für anspruchsvolle Unternehmen, Gesellschafter und Inhaberfamilien im europäischen Raum.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center gap-5 sm:gap-6 w-full sm:w-auto">
          <button
            onClick={onOpenConsultation}
            className="w-full sm:w-auto px-8 py-4 bg-[#B89B5E] text-[#111111] hover:bg-[#D4B36A] font-semibold text-xs uppercase tracking-[0.2em] transition-all duration-300 shadow-xl hover:shadow-[#B89B5E]/20 flex items-center justify-center gap-3 cursor-pointer group"
          >
            <span>Strategiegespräch vereinbaren</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={() => onNavigate('leistungen')}
            className="w-full sm:w-auto px-8 py-4 border border-[#DDD7CC]/30 hover:border-[#B89B5E] text-white hover:text-[#B89B5E] font-medium text-xs uppercase tracking-[0.2em] transition-all duration-300 backdrop-blur-sm cursor-pointer"
          >
            Leistungen entdecken
          </button>
        </div>

        {/* Key USPs Quick Banner */}
        <div className="mt-20 pt-8 border-t border-[#B89B5E]/20 grid grid-cols-2 md:grid-cols-3 gap-6 text-left max-w-4xl w-full">
          <div>
            <span className="block text-2xl font-serif-luxury text-[#B89B5E]">100%</span>
            <span className="text-xs text-gray-400 tracking-wider">Interdisziplinär aus einer Hand</span>
          </div>
          <div>
            <span className="block text-2xl font-serif-luxury text-[#B89B5E]">4 Standorte</span>
            <span className="text-xs text-gray-400 tracking-wider">Karlsruhe · Gießen · Leverkusen · Eisenach</span>
          </div>
          <div>
            <span className="block text-2xl font-serif-luxury text-[#B89B5E]">40+ Jahre</span>
            <span className="text-xs text-gray-400 tracking-wider">Erfahrung im gehobenen Mittelstand</span>
          </div>
        </div>

      </div>

      {/* Smooth Scroll Down Indicator */}
      <button
        onClick={() => onNavigate('vertrauen')}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 text-gray-400 hover:text-[#B89B5E] transition-colors flex flex-col items-center gap-2 cursor-pointer group"
        aria-label="Scroll Down"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase opacity-70 group-hover:opacity-100 transition-opacity">
          Entdecken
        </span>
        <ChevronDown className="w-4 h-4 animate-bounce text-[#B89B5E]" />
      </button>
    </section>
  );
};
