import React, { useState } from 'react';
import { ArrowRight, Phone, Mail, MapPin, CheckCircle } from 'lucide-react';

interface FooterCTAProps {
  onOpenConsultation: () => void;
  onOpenLegal: (type: 'impressum' | 'datenschutz') => void;
}

export const FooterCTA: React.FC<FooterCTAProps> = ({ onOpenConsultation, onOpenLegal }) => {
  const [quickSent, setQuickSent] = useState(false);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setQuickSent(true);
  };

  return (
    <footer id="kontakt" className="bg-[#111111] text-white border-t border-[#B89B5E]/30 relative overflow-hidden">
      
      {/* Top Black High-End Conversion Hero */}
      <div className="py-24 max-w-[1500px] mx-auto px-6 lg:px-12 border-b border-[#B89B5E]/20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Hero Statement */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs uppercase tracking-[0.3em] text-[#B89B5E] font-semibold block">
              Gemeinsam den nächsten Schritt gehen
            </span>

            <h2 className="font-serif-luxury text-4xl sm:text-6xl text-white font-light tracking-wide leading-tight">
              Lassen Sie uns gemeinsam <br />
              <span className="text-[#B89B5E] italic">Ihre Zukunft gestalten.</span>
            </h2>

            <p className="text-sm text-gray-300 font-light max-w-xl leading-relaxed">
              Ob komplexe Umstrukturierung, vorzusorgende Unternehmensnachfolge oder internationale Steueroptimierung: Wir begleiten Sie als verlässlicher Partner auf Augenhöhe.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-6">
              <button
                onClick={onOpenConsultation}
                className="px-8 py-4 bg-[#B89B5E] text-[#111111] hover:bg-[#D4B36A] font-semibold text-xs uppercase tracking-[0.2em] transition-all flex items-center gap-3 cursor-pointer shadow-2xl"
              >
                <span>Strategiegespräch vereinbaren</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-4 text-xs text-gray-400">
                <span className="flex items-center gap-1.5"><Phone className="w-4 h-4 text-[#B89B5E]" /> +49 721 93100 0</span>
                <span className="flex items-center gap-1.5"><Mail className="w-4 h-4 text-[#B89B5E]" /> beratergruppe@leistungen.de</span>
              </div>
            </div>
          </div>

          {/* Right Direct Callback Request Box */}
          <div className="lg:col-span-5 bg-[#1B1B1B] p-8 border border-[#B89B5E]/30 shadow-2xl">
            <h3 className="font-serif-luxury text-2xl text-white font-light mb-2">
              Direkten Rückruf anfordern
            </h3>
            <p className="text-xs text-gray-400 font-light mb-6">
              Hinterlassen Sie Ihre Kontaktdaten. Ein Ansprechpartner ruft Sie vertraulich zurück.
            </p>

            {quickSent ? (
              <div className="p-6 bg-[#111111] border border-[#B89B5E] text-center space-y-2">
                <CheckCircle className="w-6 h-6 text-[#B89B5E] mx-auto" />
                <p className="text-sm font-serif-luxury text-white">Rückrufwunsch eingegangen</p>
                <p className="text-xs text-gray-400">Wir melden uns umgehend bei Ihnen.</p>
              </div>
            ) : (
              <form onSubmit={handleQuickSubmit} className="space-y-4">
                <div>
                  <input
                    type="tel"
                    required
                    placeholder="Ihre Telefonnummer"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 bg-[#111111] border border-[#DDD7CC]/20 focus:border-[#B89B5E] text-white text-xs focus:outline-none"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    required
                    placeholder="Ihre E-Mail-Adresse"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 bg-[#111111] border border-[#DDD7CC]/20 focus:border-[#B89B5E] text-white text-xs focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#111111] hover:bg-[#B89B5E] text-[#B89B5E] hover:text-[#111111] border border-[#B89B5E] font-medium text-xs uppercase tracking-widest transition-all cursor-pointer"
                >
                  Rückruf anfragen
                </button>
              </form>
            )}
          </div>

        </div>
      </div>

      {/* Main Kanzlei Directory Footer Navigation */}
      <div className="py-16 max-w-[1500px] mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 text-xs text-gray-400">
        
        {/* Col 1: Kanzlei Brand */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex flex-col">
            <span className="font-serif-luxury text-sm tracking-[0.05em] font-bold bg-clip-text text-transparent bg-gradient-to-b from-gray-200 via-white to-gray-400 drop-shadow-sm">
              Wirtschaftskanzlei
            </span>
            <span className="font-serif-luxury text-2xl tracking-[0.02em] font-black uppercase bg-clip-text text-transparent bg-gradient-to-b from-[#D4B36A] via-[#F2DCA5] to-[#A67C00] -mt-1 drop-shadow-sm">
              BERATERGRUPPE
            </span>
          </div>
          <p className="text-xs text-gray-400 font-light leading-relaxed max-w-sm">
            Die interdisziplinäre Wirtschaftskanzlei für Unternehmer, Familienunternehmen und vermögende Privatpersonen. Exzellenz in Steuerberatung, Wirtschaftsprüfung und Rechtsberatung.
          </p>
          <div className="pt-2 text-gray-500 font-mono text-[11px]">
            © {new Date().getFullYear()} Wirtschaftskanzlei Beratergruppe. Alle Rechte vorbehalten.
          </div>
        </div>

        {/* Col 2: Standorte */}
        <div className="space-y-3">
          <span className="text-white uppercase tracking-[0.2em] font-semibold text-xs block mb-2">
            Standorte
          </span>
          <ul className="space-y-2">
            <li><span className="text-white font-medium">Karlsruhe (Hauptsitz)</span><br />Rüppurrer Straße 4</li>
            <li><span className="text-white font-medium">Gießen</span><br />Ernst-Leitz-Straße 1</li>
            <li><span className="text-white font-medium">Leverkusen</span><br />Königsberger Platz 30</li>
            <li><span className="text-white font-medium">Eisenach</span><br />Bahnhofstraße 19a</li>
          </ul>
        </div>

        {/* Col 3: Fachbereiche */}
        <div className="space-y-3">
          <span className="text-white uppercase tracking-[0.2em] font-semibold text-xs block mb-2">
            Fachbereiche
          </span>
          <ul className="space-y-2">
            <li>Strategische Steuerberatung</li>
            <li>Wirtschaftsprüfung</li>
            <li>Wirtschaftsrechtsberatung</li>
            <li>Private Wealth & Nachfolge</li>
            <li>Familienstiftungen</li>
            <li>M&A & Restrukturierung</li>
          </ul>
        </div>

        {/* Col 4: Rechtliches */}
        <div className="space-y-3">
          <span className="text-white uppercase tracking-[0.2em] font-semibold text-xs block mb-2">
            Rechtliches & Governance
          </span>
          <ul className="space-y-2">
            <li>
              <button onClick={() => onOpenLegal('impressum')} className="hover:text-[#B89B5E] transition-colors">
                Impressum
              </button>
            </li>
            <li>
              <button onClick={() => onOpenLegal('datenschutz')} className="hover:text-[#B89B5E] transition-colors">
                Datenschutzhinweise
              </button>
            </li>
            <li>
              <span className="hover:text-[#B89B5E] cursor-pointer">
                Cookie-Einstellungen
              </span>
            </li>
            <li>
              <span className="hover:text-[#B89B5E] cursor-pointer">
                Berufsrechtliche Hinweise
              </span>
            </li>
            <li>
              <span className="hover:text-[#B89B5E] cursor-pointer">
                ISO 9001 Zertifizierung
              </span>
            </li>
          </ul>
        </div>

      </div>

    </footer>
  );
};
