import React from 'react';
import { Quote, ArrowRight } from 'lucide-react';
import imgTease from '../assets/img/tease.webp';

interface PhilosophieProps {
  onOpenConsultation: () => void;
}

export const Philosophie: React.FC<PhilosophieProps> = ({ onOpenConsultation }) => {
  return (
    <section id="philosophie" className="py-28 bg-[#F8F6F2] text-[#2E2E2E] border-b border-[#DDD7CC] overflow-hidden">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-12">
        
        {/* Section Tagline */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-[#B89B5E] font-semibold block mb-3">
            Unsere Haltung & Philosophie
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl text-[#1B1B1B] font-light tracking-wide">
            Mehr als Beratung. Strategische Partnerschaft.
          </h2>
        </div>

        {/* Asymmetric 12-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Emotional High-End Photo with Gold Line Framing */}
          <div className="lg:col-span-7 relative">
            <div className="relative z-10 overflow-hidden group shadow-2xl border border-[#DDD7CC]">
              <img
                src={imgTease}
                alt="Strategisches Beratungsgespräch"
                className="w-full h-[500px] lg:h-[600px] object-cover object-center transform group-hover:scale-105 transition-transform duration-1000 ease-out"
              />
            </div>

            {/* Subtle Gold Background Accent Line */}
            <div className="absolute -top-6 -left-6 w-full h-full border border-[#B89B5E]/30 pointer-events-none hidden sm:block -z-0" />
          </div>

          {/* Right Column: Quote & Editorial Content */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            
            {/* Main Quote Block */}
            <div className="relative mb-8 pl-8 border-l-2 border-[#B89B5E]">
              <Quote className="w-10 h-10 text-[#B89B5E]/30 absolute -top-4 -left-3 -z-10" />
              <blockquote className="font-serif-luxury text-3xl sm:text-4xl text-[#111111] leading-snug font-light">
                »Unternehmer brauchen keinen Steuerberater.{' '}
                <span className="text-[#B89B5E] italic">Sie brauchen einen strategischen Partner.«</span>
              </blockquote>
            </div>

            {/* Text Paragraphs */}
            <div className="space-y-6 text-sm text-gray-700 font-light leading-relaxed mb-10">
              <p>
                Wir legen Wert auf gemeinsames Verständnis übergeordneter Ideale,
                die ein Team von über 100 Menschen in Selbst- und Fremdwahrnehmung entwickelt hat.
                Wichtiger als schöne Marketingsätze ist uns der gelebte Inhalt unserer Werte.
              </p>
              <p>
                Als Deutschlands erste Wirtschaftskanzlei bieten wir Dir ein umfassendes Leistungsspektrum – von der Unternehmensberatung und Unternehmerentwicklung über Steuer- und Rechtsberatung sowie Wirtschaftsprüfung bis hin zu Vermögensgestaltung, Vorsorge und Absicherung sowie Vermögensverwaltung.
              </p>
            </div>

            {/* Action */}
            <div>
              <button
                onClick={onOpenConsultation}
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#111111] text-white hover:bg-[#B89B5E] hover:text-[#111111] transition-all duration-300 text-xs uppercase tracking-[0.2em] font-semibold cursor-pointer group"
              >
                <span>Sprechen Sie mit unseren Partnern</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
