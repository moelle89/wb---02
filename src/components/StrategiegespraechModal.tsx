import React, { useState } from 'react';
import { X, CheckCircle, ShieldCheck, Lock, ArrowRight } from 'lucide-react';
import { ConsultationRequest } from '../types';

interface StrategiegespraechModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedLocation?: string;
}

export const StrategiegespraechModal: React.FC<StrategiegespraechModalProps> = ({
  isOpen,
  onClose,
  preselectedLocation = 'Karlsruhe'
}) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<ConsultationRequest>({
    name: '',
    companyRole: '',
    contact: '',
    locationPreference: preselectedLocation,
    primaryTopic: 'Strategische Beratung & Nachfolge'
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-[#111111] text-white border border-[#B89B5E]/40 shadow-2xl overflow-hidden my-auto">
        
        {/* Header Bar */}
        <div className="p-6 sm:p-8 bg-[#1B1B1B] border-b border-[#B89B5E]/20 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 text-[#B89B5E] text-[10px] tracking-[0.25em] uppercase font-semibold mb-1">
              <ShieldCheck className="w-4 h-4 text-[#B89B5E]" />
              <span>Vertrauliche Erstkonsultation</span>
            </div>
            <h3 className="font-serif-luxury text-2xl sm:text-3xl font-light text-white">
              Strategiegespräch vereinbaren
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white transition-colors cursor-pointer"
            aria-label="Schließen"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8">
          {submitted ? (
            <div className="py-12 text-center space-y-6">
              <div className="w-16 h-16 bg-[#B89B5E]/20 border border-[#B89B5E] rounded-full flex items-center justify-center mx-auto text-[#B89B5E]">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h4 className="font-serif-luxury text-3xl text-white">
                Vielen Dank für Ihre Anfrage
              </h4>
              <p className="text-sm text-gray-300 max-w-md mx-auto font-light leading-relaxed">
                Ein Partner unserer Kanzlei wird Ihre Anfrage persönlich prüfen und sich innerhalb von 24 Stunden diskret mit Ihnen in Verbindung setzen.
              </p>
              <div className="pt-4">
                <button
                  onClick={handleReset}
                  className="px-8 py-3 bg-[#B89B5E] text-[#111111] font-semibold text-xs uppercase tracking-[0.2em] hover:bg-[#D4B36A] transition-colors cursor-pointer"
                >
                  Schließen
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <p className="text-xs text-gray-300 font-light leading-relaxed mb-4">
                Wählen Sie einen vertraulichen Austausch mit unseren Partnern. Bitte füllen Sie die vier Kernfelder aus.
              </p>

              {/* Field 1: Name */}
              <div>
                <label className="block text-xs uppercase tracking-widest text-[#B89B5E] mb-2 font-medium">
                  1. Ihr Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="z.B. Dr. Thomas Müller"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-[#1B1B1B] border border-[#DDD7CC]/20 focus:border-[#B89B5E] text-white text-sm focus:outline-none transition-colors"
                />
              </div>

              {/* Field 2: Unternehmen / Funktion */}
              <div>
                <label className="block text-xs uppercase tracking-widest text-[#B89B5E] mb-2 font-medium">
                  2. Unternehmen / Gesellschafter-Rolle *
                </label>
                <input
                  type="text"
                  required
                  placeholder="z.B. Geschäftsführender Gesellschafter, Müller GmbH"
                  value={formData.companyRole}
                  onChange={(e) => setFormData({ ...formData, companyRole: e.target.value })}
                  className="w-full px-4 py-3 bg-[#1B1B1B] border border-[#DDD7CC]/20 focus:border-[#B89B5E] text-white text-sm focus:outline-none transition-colors"
                />
              </div>

              {/* Field 3: Kontaktdaten (E-Mail oder Telefon) */}
              <div>
                <label className="block text-xs uppercase tracking-widest text-[#B89B5E] mb-2 font-medium">
                  3. Direkte Kontaktdaten (Telefon / E-Mail) *
                </label>
                <input
                  type="text"
                  required
                  placeholder="z.B. t.mueller@mueller-gruppe.de / +49 171 1234567"
                  value={formData.contact}
                  onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                  className="w-full px-4 py-3 bg-[#1B1B1B] border border-[#DDD7CC]/20 focus:border-[#B89B5E] text-white text-sm focus:outline-none transition-colors"
                />
              </div>

              {/* Field 4: Standort & Anliegen */}
              <div>
                <label className="block text-xs uppercase tracking-widest text-[#B89B5E] mb-2 font-medium">
                  4. Bevorzugter Standort & Anliegen *
                </label>
                <select
                  value={formData.locationPreference}
                  onChange={(e) => setFormData({ ...formData, locationPreference: e.target.value })}
                  className="w-full px-4 py-3 bg-[#1B1B1B] border border-[#DDD7CC]/20 focus:border-[#B89B5E] text-white text-sm focus:outline-none transition-colors"
                >
                  <option value="Karlsruhe">Karlsruhe (Hauptsitz)</option>
                  <option value="Gießen">Gießen (Hessen)</option>
                  <option value="Leverkusen">Leverkusen (NRW)</option>
                  <option value="Eisenach">Eisenach (Thüringen)</option>
                  <option value="Vertraulicher Video-Call">Vertraulicher Video-Call / Online</option>
                </select>
              </div>

              {/* Privacy notice */}
              <div className="flex items-center gap-2 text-[11px] text-gray-400 pt-2">
                <Lock className="w-3.5 h-3.5 text-[#B89B5E] shrink-0" />
                <span>Ihre Angaben werden unter strengster Berufsverschwiegenheit vertraulich behandelt.</span>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-4 bg-[#B89B5E] text-[#111111] hover:bg-[#D4B36A] font-semibold text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xl"
              >
                <span>Anfrage vertraulich übermitteln</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};
