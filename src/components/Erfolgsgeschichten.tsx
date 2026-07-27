import React, { useState } from 'react';
import { CASE_STUDIES } from '../data/kanzleiData';
import { CaseStudy } from '../types';
import { ArrowRight, Quote, ShieldAlert, Compass, CheckCircle2 } from 'lucide-react';

interface ErfolgsgeschichtenProps {
  onOpenConsultation: () => void;
}

export const Erfolgsgeschichten: React.FC<ErfolgsgeschichtenProps> = ({ onOpenConsultation }) => {
  const [selectedCase, setSelectedCase] = useState<CaseStudy>(CASE_STUDIES[0]);

  return (
    <section id="fallstudien" className="py-28 bg-[#F8F6F2] text-[#2E2E2E] border-b border-[#DDD7CC]">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-12">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-[#B89B5E] font-semibold block mb-3">
            Nachweisbare Resultate
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl text-[#1B1B1B] font-light tracking-wide mb-4">
            Erfolgsgeschichten aus der Praxis
          </h2>
          <p className="text-sm text-gray-600 font-light leading-relaxed">
            Einblicke in anspruchsvolle Mandate für Unternehmer, Familienbetriebe und M&A-Transaktionen.
          </p>
        </div>

        {/* Case Selector Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {CASE_STUDIES.map((cs) => {
            const isSelected = cs.id === selectedCase.id;
            return (
              <button
                key={cs.id}
                onClick={() => setSelectedCase(cs)}
                className={`p-6 text-left transition-all duration-300 border cursor-pointer relative overflow-hidden flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#111111] text-white border-[#B89B5E] shadow-2xl scale-[1.02]'
                    : 'bg-white text-[#2E2E2E] border-[#DDD7CC] hover:border-[#B89B5E]'
                }`}
              >
                <div>
                  <span className={`text-[10px] uppercase tracking-widest block mb-2 font-mono ${isSelected ? 'text-[#B89B5E]' : 'text-[#B89B5E]'}`}>
                    {cs.industry}
                  </span>
                  <h3 className={`font-serif-luxury text-xl mb-4 font-light leading-snug ${isSelected ? 'text-white' : 'text-[#1B1B1B]'}`}>
                    {cs.title}
                  </h3>
                </div>

                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider pt-4 border-t border-gray-200/20">
                  <span className={isSelected ? 'text-[#B89B5E]' : 'text-gray-500'}>Case Study ansehen</span>
                  <ArrowRight className={`w-4 h-4 ${isSelected ? 'text-[#B89B5E]' : 'text-gray-400'}`} />
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Case Study Detail Display */}
        <div className="bg-white border border-[#DDD7CC] shadow-2xl p-8 lg:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Narrative Column */}
            <div className="lg:col-span-8 space-y-8">
              
              <div className="border-b border-[#DDD7CC] pb-6">
                <span className="text-xs uppercase tracking-[0.25em] text-[#B89B5E] font-semibold block mb-2">
                  {selectedCase.industry}
                </span>
                <h3 className="font-serif-luxury text-3xl sm:text-4xl text-[#1B1B1B] font-light">
                  {selectedCase.title}
                </h3>
              </div>

              {/* 1. Ausgangssituation */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-[#1B1B1B]">
                  <ShieldAlert className="w-4 h-4 text-amber-700" />
                  <span>1. Ausgangssituation</span>
                </div>
                <p className="text-sm text-gray-700 font-light leading-relaxed pl-6 border-l-2 border-amber-700/30">
                  {selectedCase.challenge}
                </p>
              </div>

              {/* 2. Strategie */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-[#1B1B1B]">
                  <Compass className="w-4 h-4 text-[#B89B5E]" />
                  <span>2. Strategie & Kanzlei-Architektur</span>
                </div>
                <p className="text-sm text-gray-700 font-light leading-relaxed pl-6 border-l-2 border-[#B89B5E]">
                  {selectedCase.strategy}
                </p>
              </div>

              {/* 3. Ergebnis */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-[#1B1B1B]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                  <span>3. Messbares Ergebnis</span>
                </div>
                <p className="text-sm text-gray-700 font-light leading-relaxed pl-6 border-l-2 border-emerald-700/30">
                  {selectedCase.result}
                </p>
              </div>

              {/* Quote */}
              {selectedCase.quote && (
                <div className="bg-[#111111] text-white p-6 border-l-4 border-[#B89B5E] flex items-start gap-4">
                  <Quote className="w-8 h-8 text-[#B89B5E] shrink-0 opacity-80" />
                  <div>
                    <p className="font-serif-luxury text-lg italic text-[#F8F6F2]">
                      »{selectedCase.quote}«
                    </p>
                    <span className="text-[10px] uppercase tracking-widest text-[#B89B5E] font-medium block mt-2">
                      Mandanten-Inhaber · {selectedCase.industry}
                    </span>
                  </div>
                </div>
              )}

            </div>

            {/* Right Metrics & Media Column */}
            <div className="lg:col-span-4 space-y-6">
              
              <div className="relative overflow-hidden border border-[#DDD7CC] shadow-md">
                <img
                  src={selectedCase.imageUrl}
                  alt={selectedCase.title}
                  className="w-full h-64 object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white text-xs font-mono">
                  ANONYMISIERTES REALE MANDAT
                </div>
              </div>

              {/* Metrics Highlights Box */}
              {selectedCase.metrics && (
                <div className="bg-[#1B1B1B] text-white p-6 border border-[#B89B5E]/30 space-y-4">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#B89B5E] font-semibold block border-b border-[#B89B5E]/20 pb-2">
                    Key Performance Metrics
                  </span>
                  {selectedCase.metrics.map((m, idx) => (
                    <div key={idx} className="flex items-center justify-between">
                      <span className="text-xs text-gray-400">{m.label}</span>
                      <span className="font-serif-luxury text-2xl text-[#B89B5E] font-semibold">{m.value}</span>
                    </div>
                  ))}
                </div>
              )}

              <button
                onClick={onOpenConsultation}
                className="w-full py-4 bg-[#B89B5E] text-[#111111] hover:bg-[#D4B36A] font-semibold text-xs uppercase tracking-[0.2em] transition-colors shadow-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Ähnlichen Fall prüfen lassen</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
