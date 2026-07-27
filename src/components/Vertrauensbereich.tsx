import React from 'react';
import { METRICS_DATA, AWARDS_DATA } from '../data/kanzleiData';
import { Award, Shield, CheckCircle2 } from 'lucide-react';

export const Vertrauensbereich: React.FC = () => {
  return (
    <section id="vertrauen" className="py-24 bg-[#F8F6F2] text-[#2E2E2E] border-b border-[#DDD7CC]">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-12">
        
        {/* Key Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-20">
          {METRICS_DATA.map((metric, index) => (
            <div
              key={index}
              className="p-8 bg-white border border-[#DDD7CC] hover:border-[#B89B5E] transition-all duration-500 shadow-sm hover:shadow-xl group"
            >
              <div className="text-4xl lg:text-5xl font-serif-luxury font-normal text-[#1B1B1B] group-hover:text-[#B89B5E] transition-colors mb-3">
                {metric.value}
              </div>
              <div className="text-sm font-semibold tracking-wider text-[#1B1B1B] uppercase mb-2">
                {metric.label}
              </div>
              <div className="text-xs text-gray-600 leading-relaxed">
                {metric.detail}
              </div>
            </div>
          ))}
        </div>

        {/* Industry Recognition & Quality Seals */}
        <div className="bg-[#1B1B1B] text-white p-10 lg:p-14 border border-[#B89B5E]/30 relative overflow-hidden">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-gold-glow pointer-events-none rounded-full" />

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-10 border-b border-[#B89B5E]/20 pb-8">
            <div>
              <div className="inline-flex items-center gap-2 text-[#B89B5E] text-xs uppercase tracking-[0.25em] font-medium mb-2">
                <Award className="w-4 h-4" />
                <span>Exzellenz & Qualitätssiegel</span>
              </div>
              <h3 className="font-serif-luxury text-2xl lg:text-3xl text-white font-light">
                Ausgezeichnete Beratung. Zertifizierte Prozesse.
              </h3>
            </div>
            <p className="text-sm text-gray-400 max-w-lg font-light leading-relaxed">
              Unabhängige Ratings bestätigen regelmäßig die führende Position unserer Wirtschaftskanzlei in Steuerrecht, Wirtschaftsprüfung und Corporate Governance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {AWARDS_DATA.map((award, idx) => (
              <div
                key={idx}
                className="p-6 bg-[#111111] border border-[#B89B5E]/20 hover:border-[#B89B5E] transition-colors"
              >
                <h4 className="font-serif-luxury text-xl text-white mb-1">
                  {award.name}
                </h4>
                <span className="text-[10px] tracking-[0.2em] text-[#B89B5E] uppercase font-mono block mb-3">
                  {award.title}
                </span>
                <p className="text-xs text-gray-400 font-light">
                  {award.description}
                </p>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
