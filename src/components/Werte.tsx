import React from 'react';
import { VALUES_DATA } from '../data/kanzleiData';

export const Werte: React.FC = () => {
  return (
    <section className="py-28 bg-[#111111] text-white border-b border-[#B89B5E]/30 relative overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-[0.3em] text-[#B89B5E] font-semibold block mb-3">
            Leitbild & Überzeugung
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl text-white font-light tracking-wide">
            Unsere Grundwerte
          </h2>
        </div>

        {/* 5 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {VALUES_DATA.map((wert, idx) => {
            return (
              <div
                key={wert.id}
                className="bg-[#1B1B1B] border border-[#B89B5E]/20 p-10 hover:border-[#B89B5E]/50 transition-colors duration-500 flex flex-col group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#B89B5E]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  <div className="inline-block border-b border-[#B89B5E]/30 pb-2 mb-8">
                    <span className="text-xs uppercase tracking-[0.25em] text-[#B89B5E] font-semibold">
                      {wert.tagline}
                    </span>
                  </div>

                  <h3 className="font-serif-luxury text-3xl text-white font-light mb-6">
                    {wert.title}
                  </h3>

                  <p className="text-sm text-gray-400 font-light leading-relaxed">
                    {wert.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
