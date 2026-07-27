import React, { useState } from 'react';
import { Briefcase, ArrowRight, CheckCircle2, Building2 } from 'lucide-react';

interface KarriereSectionProps {
  onOpenConsultation: () => void;
}

export const KarriereSection: React.FC<KarriereSectionProps> = ({ onOpenConsultation }) => {
  const [applied, setApplied] = useState(false);

  const jobs = [
    {
      title: 'Steuerberater / Partner Designate (m/w/d)',
      location: 'Karlsruhe / Gießen',
      desc: 'Eigenverantwortliche Betreuung anspruchsvoller Mandate des gehobenen Mittelstandes, Gestaltung von Holdingstrukturen und Begleitung von Betriebsprüfungen.'
    },
    {
      title: 'Wirtschaftsprüfer / Prüfungsleiter (m/w/d)',
      location: 'Leverkusen / Eisenach',
      desc: 'Durchführung gesetzlicher Jahresabschlussprüfungen, M&A Due Diligence Gutachten und Restrukturierungsmandate.'
    },
    {
      title: 'Rechtsanwalt für Gesellschaftsrecht & M&A (m/w/d)',
      location: 'Karlsruhe / Leverkusen',
      desc: 'Beratung bei Unternehmenskäufen, Nachfolgegestaltungen, Stiftungsgründungen und Gesellschafterstreitigkeiten.'
    },
    {
      title: 'Tax Tech Manager / Digital Process Lead (m/w/d)',
      location: 'Standortübergreifend / Remote',
      desc: 'Aufbau automatisierter Tax-Compliance-Schnittstellen und digitaler Finanz-Dashboards für Mandanten.'
    }
  ];

  return (
    <section id="karriere" className="py-28 bg-[#111111] text-white border-b border-[#B89B5E]/30 relative overflow-hidden">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-12">
        
        {/* Header Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-[#B89B5E] font-semibold block mb-2">
              Perspektiven für Beraterpersönlichkeiten
            </span>
            <h2 className="font-serif-luxury text-3xl sm:text-5xl text-white font-light tracking-wide">
              Karriere in der Beratergruppe
            </h2>
          </div>
          <p className="text-xs text-gray-400 max-w-md font-light leading-relaxed mt-2 md:mt-0">
            Wir bieten Raum für fachliche Exzellenz, unternehmerischen Freiraum und echte Partnerschaftsperspektiven.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="p-6 bg-[#1B1B1B] border border-[#B89B5E]/20 space-y-2">
            <CheckCircle2 className="w-5 h-5 text-[#B89B5E]" />
            <h3 className="font-serif-luxury text-xl text-white">Echte Partnerschaft</h3>
            <p className="text-xs text-gray-400 font-light">Klar strukturierter Weg zur Kanzleipartnerschaft ohne verkrustete Hierarchien.</p>
          </div>
          <div className="p-6 bg-[#1B1B1B] border border-[#B89B5E]/20 space-y-2">
            <Building2 className="w-5 h-5 text-[#B89B5E]" />
            <h3 className="font-serif-luxury text-xl text-white">Interdisziplinäres Arbeiten</h3>
            <p className="text-xs text-gray-400 font-light">Direkter Schulterschluss mit Wirtschaftsprüfern, Anwälten und Strategen.</p>
          </div>
          <div className="p-6 bg-[#1B1B1B] border border-[#B89B5E]/20 space-y-2">
            <Briefcase className="w-5 h-5 text-[#B89B5E]" />
            <h3 className="font-serif-luxury text-xl text-white">Hochkarätige Mandate</h3>
            <p className="text-xs text-gray-400 font-light">Verantwortung für marktführende Mittelständler, Family Offices und M&A-Deals.</p>
          </div>
        </div>

        {/* Open Positions List */}
        <div className="space-y-4 mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-[#B89B5E] font-semibold">Aktuelle Schlüsselpositionen</p>

          {jobs.map((job, idx) => (
            <div
              key={idx}
              className="p-6 bg-[#1B1B1B] border border-[#DDD7CC]/10 hover:border-[#B89B5E] transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#B89B5E] font-mono block mb-1">
                  {job.location}
                </span>
                <h4 className="font-serif-luxury text-2xl text-white mb-2">
                  {job.title}
                </h4>
                <p className="text-xs text-gray-300 font-light max-w-3xl">
                  {job.desc}
                </p>
              </div>

              <button
                onClick={() => setApplied(true)}
                className="px-6 py-3 bg-[#111111] hover:bg-[#B89B5E] text-[#B89B5E] hover:text-[#111111] border border-[#B89B5E] text-xs uppercase tracking-widest transition-colors shrink-0 flex items-center gap-2 cursor-pointer"
              >
                <span>Vertraulich bewerben</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        {applied && (
          <div className="p-6 bg-[#1B1B1B] border border-[#B89B5E] text-center space-y-2 mb-8">
            <p className="font-serif-luxury text-xl text-[#B89B5E]">Bewerbungsanfrage vorgemerkt</p>
            <p className="text-xs text-gray-300">
              Bitte senden Sie Ihre vertraulichen Unterlagen direkt an unseren Managing Partner unter <a href="mailto:karriere@beratergruppe.de" className="underline text-[#B89B5E]">karriere@beratergruppe.de</a>.
            </p>
          </div>
        )}

        <div className="text-center pt-4">
          <p className="text-xs text-gray-400 mb-4">Möchten Sie sich vorab unverbindlich mit einem Partner austauschen?</p>
          <button
            onClick={onOpenConsultation}
            className="px-8 py-3.5 bg-[#B89B5E] text-[#111111] hover:bg-[#D4B36A] font-semibold text-xs uppercase tracking-[0.2em] transition-all cursor-pointer"
          >
            Diskretes Kennenlernen vereinbaren
          </button>
        </div>

      </div>
    </section>
  );
};
