import React from 'react';
import { ServiceItem, TeamMember } from '../types';
import { X, CheckCircle2, ArrowRight, Phone, Mail } from 'lucide-react';

interface DetailModalProps {
  item: ServiceItem | TeamMember | null;
  onClose: () => void;
  onOpenConsultation: () => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({
  item,
  onClose,
  onOpenConsultation
}) => {
  if (!item) return null;

  const isService = 'shortDesc' in item;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-[#111111] text-white border border-[#B89B5E]/40 shadow-2xl overflow-hidden my-8">
        
        {/* Header Image */}
        <div className="relative h-80 sm:h-[380px] md:h-[460px] overflow-hidden">
          <img
            src={item.imageUrl}
            alt={isService ? (item as ServiceItem).title : (item as TeamMember).name}
            className="w-full h-full object-cover object-top transform hover:scale-105 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/30 to-transparent" />
          
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-[#111111]/80 text-white hover:text-[#B89B5E] border border-[#B89B5E]/30 rounded-full transition-colors cursor-pointer"
            aria-label="Schließen"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-6 left-6 right-6">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#B89B5E] font-semibold block mb-1">
              {isService ? (item as ServiceItem).category : `Kanzleipartner · ${(item as TeamMember).location}`}
            </span>
            <h3 className="font-serif-luxury text-3xl sm:text-4xl text-white font-light">
              {isService ? (item as ServiceItem).title : (item as TeamMember).name}
            </h3>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-6">
          {isService ? (
            <>
              <p className="text-sm text-gray-300 font-light leading-relaxed">
                {(item as ServiceItem).fullDesc}
              </p>

              <div className="bg-[#1B1B1B] p-6 border-l-2 border-[#B89B5E] space-y-3">
                <span className="text-xs uppercase tracking-widest text-[#B89B5E] font-semibold block">
                  Kernleistungen & Nutzen
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(item as ServiceItem).keyBenefits.map((benefit, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-gray-200">
                      <CheckCircle2 className="w-4 h-4 text-[#B89B5E] shrink-0" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="space-y-1 border-b border-[#B89B5E]/20 pb-4">
                <p className="text-xs text-[#B89B5E] uppercase tracking-widest font-semibold">
                  {(item as TeamMember).role}
                </p>
                <div className="flex flex-wrap gap-4 text-xs text-gray-400 pt-2">
                  <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-[#B89B5E]" /> {(item as TeamMember).phone}</span>
                  <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-[#B89B5E]" /> {(item as TeamMember).email}</span>
                </div>
              </div>

              <div>
                <span className="text-xs uppercase tracking-widest text-[#B89B5E] font-semibold block mb-2">
                  Werdegang & Expertise
                </span>
                <p className="text-sm text-gray-300 font-light leading-relaxed">
                  {(item as TeamMember).bio}
                </p>
              </div>

              <div>
                <span className="text-xs uppercase tracking-widest text-[#B89B5E] font-semibold block mb-2">
                  Spezialisierungen
                </span>
                <div className="flex flex-wrap gap-2">
                  {(item as TeamMember).specialties.map((spec, i) => (
                    <span key={i} className="px-3 py-1 bg-[#1B1B1B] border border-[#B89B5E]/30 text-xs text-gray-200">
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Action Footer */}
          <div className="pt-6 border-t border-[#B89B5E]/20 flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => {
                onClose();
                onOpenConsultation();
              }}
              className="flex-1 py-4 bg-[#B89B5E] text-[#111111] hover:bg-[#D4B36A] font-semibold text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg"
            >
              <span>Strategiegespräch zu diesem Bereich vereinbaren</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="px-6 py-4 border border-[#DDD7CC]/20 text-gray-300 hover:text-white text-xs uppercase tracking-widest"
            >
              Schließen
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
