import React, { useState } from 'react';
import { LOCATIONS_DATA } from '../data/kanzleiData';
import { LocationItem } from '../types';
import { MapPin, Phone, Mail, User, ExternalLink, ArrowRight } from 'lucide-react';

interface StandorteProps {
  onOpenConsultationWithLocation?: (city: string) => void;
}

export const Standorte: React.FC<StandorteProps> = ({ onOpenConsultationWithLocation }) => {
  const [selectedLocation, setSelectedLocation] = useState<LocationItem>(LOCATIONS_DATA[0]);

  return (
    <section id="standorte" className="py-28 bg-[#111111] text-white border-b border-[#B89B5E]/30 relative">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-12">
        
        {/* Header Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-[#B89B5E] font-semibold block mb-2">
              Präsenz vor Ort & Bundesweit
            </span>
            <h2 className="font-serif-luxury text-3xl sm:text-5xl text-white font-light tracking-wide">
              Unsere Standorte
            </h2>
          </div>
          <p className="text-xs text-gray-400 max-w-md font-light leading-relaxed mt-2 md:mt-0">
            Vier strategische Kanzleistandorte für persönliche Termine im gesamten Bundesgebiet sowie vertrauliche Video-Konsultationen.
          </p>
        </div>

        {/* Location Tabs Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {LOCATIONS_DATA.map((loc) => {
            const isSelected = loc.id === selectedLocation.id;
            return (
              <button
                key={loc.id}
                onClick={() => setSelectedLocation(loc)}
                className={`p-5 text-left transition-all duration-300 border cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#B89B5E] text-[#111111] border-[#B89B5E] shadow-xl'
                    : 'bg-[#1B1B1B] text-gray-300 border-[#DDD7CC]/10 hover:border-[#B89B5E]/50 hover:text-white'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest mb-1 font-semibold">
                    <MapPin className={`w-3.5 h-3.5 ${isSelected ? 'text-[#111111]' : 'text-[#B89B5E]'}`} />
                    <span>{loc.state}</span>
                  </div>
                  <h3 className="font-serif-luxury text-2xl font-light">
                    {loc.city}
                  </h3>
                </div>
                <span className={`text-[10px] tracking-wider uppercase mt-4 block font-medium ${isSelected ? 'text-[#111111]/80' : 'text-gray-400'}`}>
                  Details ansehen →
                </span>
              </button>
            );
          })}
        </div>

        {/* Location Detailed Showcase View */}
        <div className="bg-[#1B1B1B] border border-[#B89B5E]/30 p-8 lg:p-12 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Image & Map Placeholder */}
            <div className="lg:col-span-6 relative">
              <div className="relative overflow-hidden border border-[#B89B5E]/30 shadow-xl group">
                <img
                  src={selectedLocation.imageUrl}
                  alt={`Wirtschaftskanzlei Beratergruppe ${selectedLocation.city}`}
                  className="w-full h-[380px] lg:h-[460px] object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent" />

                <div className="absolute bottom-6 left-6 right-6 p-4 bg-[#111111]/95 backdrop-blur-md border-l-2 border-[#B89B5E]">
                  <span className="text-[10px] text-[#B89B5E] tracking-widest uppercase font-semibold block">
                    Kanzleigebäude {selectedLocation.city}
                  </span>
                  <p className="text-xs text-gray-300 font-light mt-1">
                    Repräsentative Räumlichkeiten für vertrauliche Gesellschaftergespräche.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Information & Contact Column */}
            <div className="lg:col-span-6 space-y-6">
              
              <div>
                <span className="text-xs uppercase tracking-[0.25em] text-[#B89B5E] font-semibold block mb-1">
                  Standort {selectedLocation.state}
                </span>
                <h3 className="font-serif-luxury text-4xl text-white font-light mb-3">
                  Wirtschaftskanzlei {selectedLocation.city}
                </h3>
                <p className="text-sm text-gray-300 font-light leading-relaxed">
                  {selectedLocation.description}
                </p>
              </div>

              {/* Contact Card */}
              <div className="bg-[#111111] p-6 border border-[#B89B5E]/20 space-y-4">
                
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#B89B5E] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-[#B89B5E] font-semibold block">Adresse</span>
                    <p className="text-sm text-white">{selectedLocation.address}</p>
                    <p className="text-xs text-gray-400">{selectedLocation.zipCity}</p>
                  </div>
                </div>

                {selectedLocation.managingPartner && (
                  <div className="flex items-start gap-3">
                    <User className="w-5 h-5 text-[#B89B5E] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-[#B89B5E] font-semibold block">Standortleitung / Partner</span>
                      <p className="text-sm text-white">{selectedLocation.managingPartner}</p>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#B89B5E]/10">
                  <a
                    href={`tel:${selectedLocation.phone.replace(/[^0-9+]/g, '')}`}
                    className="flex items-center gap-2 text-xs text-gray-300 hover:text-[#B89B5E] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#B89B5E]" />
                    <span>{selectedLocation.phone}</span>
                  </a>
                  <a
                    href={`mailto:${selectedLocation.email}`}
                    className="flex items-center gap-2 text-xs text-gray-300 hover:text-[#B89B5E] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#B89B5E]" />
                    <span>{selectedLocation.email}</span>
                  </a>
                </div>

              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <button
                  onClick={() => onOpenConsultationWithLocation?.(selectedLocation.city)}
                  className="flex-1 py-4 bg-[#B89B5E] text-[#111111] hover:bg-[#D4B36A] font-semibold text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                >
                  <span>Termin in {selectedLocation.city} vereinbaren</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(`Wirtschaftskanzlei Beratergruppe ${selectedLocation.address} ${selectedLocation.zipCity}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-4 border border-[#DDD7CC]/20 hover:border-[#B89B5E] text-white hover:text-[#B89B5E] text-xs uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
                >
                  <span>Anfahrt & Route</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#B89B5E]" />
                </a>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
