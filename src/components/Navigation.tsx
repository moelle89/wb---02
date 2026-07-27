import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Phone, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavigationProps {
  onOpenConsultation: () => void;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  onOpenConsultation,
  activeSection,
  onNavigate
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setMenuOpen(false);
  };

  const navStructure = {
    leistungen: [
      { label: 'Steuergestaltung', id: 'leistungen' },
      { label: 'Recht', id: 'leistungen' },
      { label: 'Vermögensgestaltung', id: 'leistungen' },
      { label: 'Versorgungswerk', id: 'leistungen' },
      { label: 'Vorsorge', id: 'leistungen' },
      { label: 'Wirtschaftsprüfung', id: 'leistungen' },
      { label: 'Deklaration', id: 'leistungen' },
      { label: 'Risikomanagement', id: 'leistungen' },
      { label: 'Personal', id: 'leistungen' },
      { label: 'Unternehmer Entwicklung', id: 'leistungen' },
    ],
    beratergruppe: [
      { label: 'Vision und Werte', id: 'philosophie' },
      { label: 'Kanzlei', id: 'philosophie' },
      { label: 'Team', id: 'team' },
      { label: 'Karriere', id: 'karriere' },
      { label: 'Stellenangebote', id: 'karriere' },
    ],
    partner: [
      { label: 'Die Köpfe hinter den Lösungen', id: 'team' }
    ]
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled || menuOpen
            ? 'bg-[#111111]/90 backdrop-blur-md border-b border-[#B89B5E]/20 py-4 shadow-2xl text-white'
            : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent py-6 text-white'
        }`}
      >
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12 flex items-center justify-between">
          {/* Brand Logo */}
          <button
            onClick={() => handleLinkClick('hero')}
            className="group text-left focus:outline-none flex flex-col cursor-pointer z-50 relative"
          >
            <span className="font-serif-luxury text-sm lg:text-lg tracking-[0.05em] font-bold bg-clip-text text-transparent bg-gradient-to-b from-gray-200 via-white to-gray-400 group-hover:from-white group-hover:to-gray-300 transition-all duration-300 drop-shadow-sm">
              Wirtschaftskanzlei
            </span>
            <span className="font-serif-luxury text-2xl lg:text-3xl tracking-[0.02em] font-black uppercase bg-clip-text text-transparent bg-gradient-to-b from-[#D4B36A] via-[#F2DCA5] to-[#A67C00] group-hover:from-[#E3C986] group-hover:to-[#B88A00] transition-all duration-300 -mt-1 drop-shadow-sm">
              BERATERGRUPPE
            </span>
          </button>

          {/* Right Side CTA and Hamburger */}
          <div className="flex items-center space-x-6 z-50 relative">
            <button
              onClick={onOpenConsultation}
              className="hidden sm:flex relative group overflow-hidden px-6 py-3 border border-[#B89B5E] text-[#B89B5E] hover:text-[#111111] transition-colors duration-500 font-medium text-xs tracking-[0.18em] uppercase cursor-pointer"
            >
              <span className="absolute inset-0 bg-[#B89B5E] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
              <span className="relative z-10 flex items-center gap-2">
                Strategiegespräch
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex items-center gap-2 text-white hover:text-[#B89B5E] focus:outline-none transition-colors cursor-pointer p-2"
              aria-label="Menu"
            >
              <span className="text-xs tracking-[0.15em] uppercase font-medium hidden sm:block">Menu</span>
              {menuOpen ? <X className="w-7 h-7 sm:w-6 sm:h-6" /> : <Menu className="w-7 h-7 sm:w-6 sm:h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Overlay Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 top-[73px] sm:top-[81px] bg-[#111111]/95 backdrop-blur-xl text-white z-40 flex flex-col pt-12 pb-24 px-6 lg:px-12 overflow-y-auto border-t border-[#B89B5E]/20"
          >
            <div className="max-w-[1600px] mx-auto w-full grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 mt-4">
              
              {/* Leistungen */}
              <div>
                <h3 className="font-serif-luxury text-2xl md:text-3xl text-[#B89B5E] mb-6 md:mb-8 border-b border-[#B89B5E]/20 pb-4">Leistungen</h3>
                <ul className="space-y-4">
                  {navStructure.leistungen.map((item, idx) => (
                    <li key={idx}>
                      <button 
                        onClick={() => handleLinkClick(item.id)}
                        className="text-gray-300 hover:text-white font-light text-base lg:text-lg tracking-wide transition-colors group flex items-center cursor-pointer text-left w-full"
                      >
                        <span className="group-hover:translate-x-2 transition-transform duration-300">{item.label}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Beratergruppe */}
              <div>
                <h3 className="font-serif-luxury text-2xl md:text-3xl text-[#B89B5E] mb-6 md:mb-8 border-b border-[#B89B5E]/20 pb-4">Beratergruppe</h3>
                <ul className="space-y-4">
                  {navStructure.beratergruppe.map((item, idx) => (
                    <li key={idx}>
                      <button 
                        onClick={() => handleLinkClick(item.id)}
                        className="text-gray-300 hover:text-white font-light text-base lg:text-lg tracking-wide transition-colors group flex items-center cursor-pointer text-left w-full"
                      >
                        <span className="group-hover:translate-x-2 transition-transform duration-300">{item.label}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Partner */}
              <div>
                <h3 className="font-serif-luxury text-2xl md:text-3xl text-[#B89B5E] mb-6 md:mb-8 border-b border-[#B89B5E]/20 pb-4">Partner</h3>
                <ul className="space-y-4 mb-16 md:mb-0">
                  {navStructure.partner.map((item, idx) => (
                    <li key={idx}>
                      <button 
                        onClick={() => handleLinkClick(item.id)}
                        className="text-gray-300 hover:text-white font-light text-base lg:text-lg tracking-wide transition-colors group flex items-center cursor-pointer text-left w-full"
                      >
                        <span className="group-hover:translate-x-2 transition-transform duration-300">{item.label}</span>
                      </button>
                    </li>
                  ))}
                </ul>
                
                {/* Contact Info */}
                <div className="mt-16 md:mt-24 pt-8 border-t border-gray-800 space-y-6">
                  <div className="space-y-4 text-sm text-gray-400">
                    <p className="text-[#B89B5E] text-xs uppercase tracking-widest font-semibold">Zentraler Erstkontakt</p>
                    <a href="tel:+49721931000" className="flex items-center gap-3 text-white hover:text-[#B89B5E] transition-colors"><Phone className="w-4 h-4 text-[#B89B5E]" /> +49 721 93100 0</a>
                    <a href="mailto:beratergruppe@leistungen.de" className="flex items-center gap-3 text-white hover:text-[#B89B5E] transition-colors"><Mail className="w-4 h-4 text-[#B89B5E]" /> beratergruppe@leistungen.de</a>
                  </div>
                  
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenConsultation();
                    }}
                    className="w-full sm:hidden py-4 bg-[#B89B5E] text-[#111111] font-semibold text-xs tracking-[0.2em] uppercase flex items-center justify-center gap-2 hover:bg-[#D4B36A] transition-colors"
                  >
                    Strategiegespräch
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
