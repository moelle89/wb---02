import React from 'react';
import { Network, Compass, UserCheck, Lightbulb } from 'lucide-react';

export const WarumWir: React.FC = () => {
  const cards = [
    {
      title: 'Interdisziplinär',
      subtitle: 'Alle Experten unter einem Dach',
      desc: 'Keine zeitintensiven Abstimmungen zwischen externen Anwälten, Prüfern und Steuerberatern. Unsere Spezialisten arbeiten Hand in Hand in aufeinander abgestimmten Teams.',
      icon: Network,
      bgNum: '01'
    },
    {
      title: 'Strategisch',
      subtitle: 'Langfristige Lösungen statt Flickwerk',
      desc: 'Wir fokussieren uns nicht nur auf das laufende Mandat, sondern entwickeln zukunftsfeste Gesamtarchitekturen, die Ihr Unternehmen und Vermögen über Jahrzehnte schützen.',
      icon: Compass,
      bgNum: '02'
    },
    {
      title: 'Persönlich',
      subtitle: 'Feste Ansprechpartner für Gesellschafter',
      desc: 'Bei uns sind Sie keine Anfragenummer. Ein erfahrener Partner führt Ihr Mandat dauerhaft, kennt Ihre familiären wie geschäftlichen Ziele und steht Ihnen jederzeit direkt zur Seite.',
      icon: UserCheck,
      bgNum: '03'
    },
    {
      title: 'Unternehmerisch',
      subtitle: 'Wir denken wie Unternehmer',
      desc: 'Als selbstständig geführte Wirtschaftskanzlei kennen wir das unternehmerische Wagnis aus eigener Erfahrung. Unsere Ratschläge sind pragmatisch, zielorientiert und umsetzbar.',
      icon: Lightbulb,
      bgNum: '04'
    },
  ];

  return (
    <section className="py-28 bg-[#F8F6F2] text-[#2E2E2E] border-b border-[#DDD7CC]">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-12">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-[0.3em] text-[#B89B5E] font-semibold block mb-3">
            Unser Alleinstellungsmerkmal
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl text-[#1B1B1B] font-light tracking-wide mb-6">
            Warum die Beratergruppe?
          </h2>
          <p className="text-sm text-gray-600 font-light leading-relaxed">
            Ihre Alternative zu anonymen Großkanzlei-Bürokraten und isoliert agierenden Einzelberatern.
          </p>
        </div>

        {/* 4 Premium Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {cards.map((card, idx) => {
            const IconComp = card.icon;
            return (
              <div
                key={idx}
                className="relative bg-white p-8 lg:p-10 border border-[#DDD7CC] hover:border-[#B89B5E] transition-all duration-500 shadow-sm hover:shadow-2xl flex flex-col justify-between group overflow-hidden"
              >
                {/* Background Large Number */}
                <div className="absolute -top-4 -right-4 font-serif-luxury text-8xl font-bold text-[#DDD7CC]/20 group-hover:text-[#B89B5E]/10 transition-colors pointer-events-none select-none">
                  {card.bgNum}
                </div>

                <div>
                  {/* Icon */}
                  <div className="w-12 h-12 bg-[#111111] text-[#B89B5E] flex items-center justify-center mb-8 border border-[#B89B5E]/30 group-hover:bg-[#B89B5E] group-hover:text-[#111111] transition-colors duration-500">
                    <IconComp className="w-6 h-6" />
                  </div>

                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#B89B5E] font-semibold block mb-2">
                    {card.title}
                  </span>

                  <h3 className="font-serif-luxury text-2xl text-[#1B1B1B] font-light mb-4 leading-snug">
                    {card.subtitle}
                  </h3>

                  <p className="text-xs text-gray-600 font-light leading-relaxed mb-6">
                    {card.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#DDD7CC]/50 flex items-center justify-between text-[11px] text-[#B89B5E] font-medium tracking-wider uppercase">
                  <span>Exzellenz-Standard</span>
                  <span className="w-2 h-2 rounded-full bg-[#B89B5E]" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
