import React from 'react';
import { SERVICES_DATA } from '../data/kanzleiData';
import { ServiceItem } from '../types';

interface KompetenzbereicheProps {
  onSelectService: (service: ServiceItem) => void;
  onOpenConsultation: () => void;
}

export const Kompetenzbereiche: React.FC<KompetenzbereicheProps> = ({
  onSelectService,
  onOpenConsultation,
}) => {
  return (
    <section id="leistungen" className="py-28 bg-[#111111] text-white border-b border-[#B89B5E]/20 relative">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-12">
        
        {/* Header Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-[#B89B5E] font-semibold block mb-3">
              Interdisziplinäre Exzellenz
            </span>
            <h2 className="font-serif-luxury text-3xl sm:text-5xl text-white font-light tracking-wide">
              Unsere Kompetenzbereiche
            </h2>
          </div>
          <p className="text-sm text-gray-400 max-w-md font-light leading-relaxed">
            Spezialisierte Expertise unter einem Dach. Alle rechtlichen, steuerlichen und betriebswirtschaftlichen Lösungen greifen nahtlos ineinander.
          </p>
        </div>

        {/* 10 Premium Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service) => {
            return (
              <div
                key={service.id}
                onClick={() => onSelectService(service)}
                className="group relative h-[450px] sm:h-[500px] lg:h-[550px] overflow-hidden cursor-pointer shadow-xl"
              >
                <img
                  src={service.imageUrl}
                  alt={service.title}
                  className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
                
                <div className="absolute bottom-5 left-4 right-4 sm:left-6 sm:right-6 bg-[#262626e6] p-5 lg:p-6 shadow-2xl transition-transform duration-500 h-[210px] sm:h-[230px] flex flex-col">
                  <h3 className="font-serif-luxury text-2xl sm:text-3xl text-[#B89B5E] mb-2 leading-tight">
                    {service.title}
                  </h3>
                  <p className="font-serif-luxury text-base sm:text-[18px] text-white mb-1 leading-snug">
                    {service.shortDesc}
                  </p>
                  <p className="font-serif-luxury text-gray-400 text-sm sm:text-base mb-4 leading-snug flex-grow">
                    {service.fullDesc}
                  </p>
                  
                  <div className="flex flex-wrap gap-x-3 gap-y-1 font-serif-luxury text-white text-sm sm:text-base mt-auto">
                    {service.keyBenefits.map((benefit, idx) => (
                      <span key={idx}>{benefit}</span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Section Bottom Consultation Prompt */}
        <div className="mt-16 text-center border-t border-[#B89B5E]/20 pt-12">
          <p className="text-gray-400 text-sm mb-6 font-light">
            Suchen Sie nach einer kombinierten Strukturierung für Ihr Unternehmen und Privatvermögen?
          </p>
          <button
            onClick={onOpenConsultation}
            className="px-8 py-4 bg-[#B89B5E] text-[#111111] hover:bg-[#D4B36A] font-semibold text-xs uppercase tracking-[0.2em] transition-all cursor-pointer"
          >
            Individuelles Anliegen besprechen
          </button>
        </div>

      </div>
    </section>
  );
};
