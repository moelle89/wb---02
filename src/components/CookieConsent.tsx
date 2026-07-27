import React, { useState, useEffect } from 'react';
import { Shield, Check } from 'lucide-react';

export const CookieConsent: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('beratergruppe_cookie_consent');
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('beratergruppe_cookie_consent', 'accepted');
    setVisible(false);
  };

  const handleEssentialOnly = () => {
    localStorage.setItem('beratergruppe_cookie_consent', 'essential');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-6 left-6 right-6 md:left-auto md:right-6 md:max-w-md z-50 bg-[#111111] text-white border border-[#B89B5E]/40 p-6 shadow-2xl animate-fadeIn">
      <div className="flex items-start gap-3 mb-3">
        <Shield className="w-5 h-5 text-[#B89B5E] shrink-0 mt-0.5" />
        <div>
          <h4 className="font-serif-luxury text-lg text-white">Privatsphäre & Datensicherheit</h4>
          <p className="text-xs text-gray-300 font-light leading-relaxed mt-1">
            Wir nutzen Cookies, um Ihnen die bestmögliche Nutzung unserer Website zu ermöglichen. Es werden keine Personen- oder Nachverfolgungsdaten ohne Ihre ausdrückliche Zustimmung erfasst.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 pt-3 border-t border-[#B89B5E]/20">
        <button
          onClick={handleAccept}
          className="flex-1 py-2.5 bg-[#B89B5E] text-[#111111] font-semibold text-xs uppercase tracking-widest hover:bg-[#D4B36A] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Check className="w-3.5 h-3.5" />
          <span>Alle Akzeptieren</span>
        </button>
        <button
          onClick={handleEssentialOnly}
          className="px-4 py-2.5 border border-[#DDD7CC]/30 text-gray-300 hover:text-white text-xs uppercase tracking-widest transition-colors cursor-pointer"
        >
          Nur Essenziell
        </button>
      </div>
    </div>
  );
};
