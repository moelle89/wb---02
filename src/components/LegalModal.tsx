import React from 'react';
import { X, ShieldCheck } from 'lucide-react';

interface LegalModalProps {
  type: 'impressum' | 'datenschutz' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  if (!type) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-[#111111] text-white border border-[#B89B5E]/40 shadow-2xl my-8 overflow-hidden">
        
        {/* Header */}
        <div className="p-6 bg-[#1B1B1B] border-b border-[#B89B5E]/20 flex items-center justify-between">
          <div className="flex items-center gap-2 text-[#B89B5E] text-xs uppercase tracking-widest font-semibold">
            <ShieldCheck className="w-4 h-4" />
            <span>{type === 'impressum' ? 'Rechtliche Pflichtangaben' : 'Datenschutzhinweise (DSGVO)'}</span>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white transition-colors cursor-pointer"
            aria-label="Schließen"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-6 text-xs text-gray-300 font-light leading-relaxed max-h-[70vh] overflow-y-auto">
          {type === 'impressum' ? (
            <>
              <h3 className="font-serif-luxury text-2xl text-white">Impressum</h3>
              
              <div>
                <strong className="text-white block text-sm mb-1">Angaben gemäß § 5 DDG (Digital-Dienste-Gesetz):</strong>
                <p>Wirtschaftskanzlei Beratergruppe Steuerberater · Wirtschaftsprüfer · Rechtsanwälte PartGmbB</p>
                <p>Rüppurrer Straße 4, 76137 Karlsruhe</p>
              </div>

              <div>
                <strong className="text-white block text-sm mb-1">Vertretungsberechtigte Partner:</strong>
                <p>Frank Knapstein, StB / RA</p>
                <p>Marcus Steiner, WP / StB</p>
                <p>Dr. Elena Lindner, RAin</p>
                <p>Christian Hoffmann, StB</p>
              </div>

              <div>
                <strong className="text-white block text-sm mb-1">Kontakt:</strong>
                <p>Telefon: +49 721 93100-0</p>
                <p>E-Mail: beratergruppe@leistungen.de</p>
              </div>

              <div>
                <strong className="text-white block text-sm mb-1">Registereintrag:</strong>
                <p>Partnerschaftsregister: PR 700123, Amtsgericht Mannheim</p>
                <p>Umsatzsteuer-ID gemäß §27 a Umsatzsteuergesetz: DE 143 567 890</p>
              </div>

              <div>
                <strong className="text-white block text-sm mb-1">Aufsichtsbehörden:</strong>
                <p>Steuerberaterkammer Nordbaden, Körperschaft des öffentlichen Rechts</p>
                <p>Wirtschaftsprüferkammer Berlin, Körperschaft des öffentlichen Rechts</p>
                <p>Rechtsanwaltskammer Karlsruhe, Körperschaft des öffentlichen Rechts</p>
              </div>
            </>
          ) : (
            <>
              <h3 className="font-serif-luxury text-2xl text-white">Datenschutzerklärung (DSGVO)</h3>

              <div>
                <strong className="text-white block text-sm mb-1">1. Verantwortlicher für die Datenverarbeitung:</strong>
                <p>Wirtschaftskanzlei Beratergruppe PartGmbB, Rüppurrer Straße 4, 76137 Karlsruhe. E-Mail: datenschutz@beratergruppe.de.</p>
              </div>

              <div>
                <strong className="text-white block text-sm mb-1">2. Erhebung und Speicherung personenbezogener Daten:</strong>
                <p>Wenn Sie unsere Website besuchen oder ein Strategiegespräch anfragen, erheben wir ausschließlich diejenigen Daten, die zur Erfüllung unserer gesetzlichen und vertraglichen Pflichten erforderlich sind (Art. 6 Abs. 1 lit. b DSGVO).</p>
              </div>

              <div>
                <strong className="text-white block text-sm mb-1">3. Verschwiegenheit & Vertraulichkeit:</strong>
                <p>Sämtliche Eingaben über unsere Anfragenformulare unterliegen der gesetzlichen Berufsverschwiegenheit für Steuerberater, Wirtschaftsprüfer und Rechtsanwälte (§ 57 StBerG, § 43 WPO, § 43a BRAO).</p>
              </div>

              <div>
                <strong className="text-white block text-sm mb-1">4. Ihre Rechte:</strong>
                <p>Sie haben jederzeit das Recht auf Auskunft, Berichtigung, Löschung oder Einschränkung der Verarbeitung Ihrer gespeicherten personenbezogenen Daten gemäß Art. 15-21 DSGVO.</p>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#1B1B1B] border-t border-[#B89B5E]/20 text-right">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-[#B89B5E] text-[#111111] font-semibold text-xs uppercase tracking-widest cursor-pointer"
          >
            Schließen
          </button>
        </div>

      </div>
    </div>
  );
};
