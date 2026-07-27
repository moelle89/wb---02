import React from 'react';
import { TEAM_MEMBERS } from '../data/kanzleiData';
import { TeamMember } from '../types';
import { Quote, ArrowRight, Phone, Mail } from 'lucide-react';

interface ExklusiveBeratungProps {
  onSelectPartner: (partner: TeamMember) => void;
  onOpenConsultation: () => void;
}

export const ExklusiveBeratung: React.FC<ExklusiveBeratungProps> = ({
  onSelectPartner,
  onOpenConsultation
}) => {
  const partners = TEAM_MEMBERS.filter(m => m.category === 'partner');

  return (
    <section className="py-28 bg-[#111111] text-white border-b border-[#B89B5E]/30 relative overflow-hidden">
      
      {/* Background Decorative Gold Grid Lines */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <div className="max-w-[1600px] mx-auto h-full grid grid-cols-6 border-x border-[#B89B5E]">
          <div className="border-r border-[#B89B5E]" />
          <div className="border-r border-[#B89B5E]" />
          <div className="border-r border-[#B89B5E]" />
          <div className="border-r border-[#B89B5E]" />
          <div className="border-r border-[#B89B5E]" />
        </div>
      </div>

      <div className="max-w-[1500px] mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Quote Block */}
        <div className="text-center max-w-4xl mx-auto mb-20 border-y border-[#B89B5E]/30 py-12 px-6 bg-[#1B1B1B]/50 backdrop-blur-sm">
          <Quote className="w-12 h-12 text-[#B89B5E] mx-auto mb-6 opacity-60" />
          <h2 className="font-serif-luxury text-3xl sm:text-5xl lg:text-6xl text-white font-light tracking-wide leading-tight mb-4">
            »Beratung beginnt dort, wo{' '}
            <span className="text-[#B89B5E] italic">Standardlösungen enden.«</span>
          </h2>
          <p className="text-xs uppercase tracking-[0.3em] text-[#B89B5E] font-medium">
            Persönliche Verantwortung · Führende Partner · Diskrete Betreuung
          </p>
        </div>

        {/* Partners Showcase */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-[#B89B5E] font-semibold block mb-2">
                Führung & Gesellschafterkreis
              </span>
              <h3 className="font-serif-luxury text-3xl text-white font-light">
                Die Partner der Beratergruppe
              </h3>
            </div>
            <p className="text-xs text-gray-400 max-w-md font-light leading-relaxed mt-2 md:mt-0">
              Erfahrene Persönlichkeiten mit unternehmerischer Haltung. Unsere Partner übernehmen die persönliche Verantwortung für Ihre Strategie.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {partners.map((partner) => (
              <div
                key={partner.id}
                className="group bg-[#1B1B1B] border border-[#B89B5E]/20 hover:border-[#B89B5E] transition-all duration-500 overflow-hidden shadow-2xl flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-80 overflow-hidden">
                    <img
                      src={partner.imageUrl}
                      alt={partner.name}
                      className="w-full h-full object-cover object-top transform group-hover:scale-105 transition-transform duration-700 ease-out filter grayscale group-hover:grayscale-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1B1B1B] via-transparent to-transparent" />
                  </div>

                  <div className="p-6">
                    <h4 className="font-serif-luxury text-2xl text-white mb-1 group-hover:text-[#B89B5E] transition-colors">
                      {partner.name}
                    </h4>
                    <p className="text-xs text-[#B89B5E] uppercase tracking-wider mb-4 font-medium">
                      {partner.role}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {partner.specialties.map((spec, i) => (
                        <span key={i} className="text-[10px] bg-[#111111] text-gray-300 px-2.5 py-1 border border-[#DDD7CC]/10">
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>



              </div>
            ))}
          </div>
        </div>

        {/* Action Prompt */}
        <div className="text-center pt-8">
          <button
            onClick={onOpenConsultation}
            className="px-8 py-4 bg-[#B89B5E] text-[#111111] hover:bg-[#D4B36A] font-semibold text-xs uppercase tracking-[0.2em] transition-all cursor-pointer shadow-xl"
          >
            Persönliches Erstgespräch mit einem Partner anfragen
          </button>
        </div>

      </div>
    </section>
  );
};
