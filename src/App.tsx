import React, { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Vertrauensbereich } from './components/Vertrauensbereich';
import { Philosophie } from './components/Philosophie';
import { Kompetenzbereiche } from './components/Kompetenzbereiche';
import { WarumWir } from './components/WarumWir';
import { ExklusiveBeratung } from './components/ExklusiveBeratung';
import { Erfolgszahlen } from './components/Erfolgszahlen';
import { Standorte } from './components/Standorte';
import { Team } from './components/Team';
import { Werte } from './components/Werte';
import { KarriereSection } from './components/KarriereSection';
import { FooterCTA } from './components/FooterCTA';
import { StrategiegespraechModal } from './components/StrategiegespraechModal';
import { DetailModal } from './components/DetailModal';
import { LegalModal } from './components/LegalModal';
import { CookieConsent } from './components/CookieConsent';
import { ContactFAB } from './components/ContactFAB';
import { ServiceItem, TeamMember } from './types';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [consultationOpen, setConsultationOpen] = useState<boolean>(false);
  const [consultationLocation, setConsultationLocation] = useState<string>('Karlsruhe');
  const [detailItem, setDetailItem] = useState<ServiceItem | TeamMember | null>(null);
  const [legalModalType, setLegalModalType] = useState<'impressum' | 'datenschutz' | null>(null);

  // Scroll spy to update active section link in navigation
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'vertrauen', 'philosophie', 'leistungen', 'fallstudien', 'standorte', 'team', 'karriere', 'kontakt'];
      const scrollPosition = window.scrollY + 250;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenConsultation = (locationName?: string) => {
    if (locationName) {
      setConsultationLocation(locationName);
    }
    setConsultationOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F8F6F2] text-[#2E2E2E] font-sans-luxury selection:bg-[#B89B5E] selection:text-[#111111]">
      {/* Sticky Header Navigation */}
      <Navigation
        onOpenConsultation={() => handleOpenConsultation()}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      {/* Hero Section */}
      <Hero
        onOpenConsultation={() => handleOpenConsultation()}
        onNavigate={handleNavigate}
      />

      {/* Vertrauensbereich (Metrics & Seals) */}
      <Vertrauensbereich />

      {/* Kanzlei-Philosophie */}
      <Philosophie onOpenConsultation={() => handleOpenConsultation()} />

      {/* Grundwerte */}
      <Werte />

      {/* 10 Kompetenzbereiche */}
      <Kompetenzbereiche
        onSelectService={(service) => setDetailItem(service)}
        onOpenConsultation={() => handleOpenConsultation()}
      />

      {/* Warum Wir? (4 Key USPs) */}
      <WarumWir />

      {/* Exklusive Beratung & Partners */}
      <ExklusiveBeratung
        onSelectPartner={(partner) => setDetailItem(partner)}
        onOpenConsultation={() => handleOpenConsultation()}
      />

      {/* Erfolgszahlen Animated Counters */}
      <Erfolgszahlen />

      {/* Interaktive Kanzleistandorte */}
      <Standorte
        onOpenConsultationWithLocation={(loc) => handleOpenConsultation(loc)}
      />

      {/* Kanzlei Team Overview */}
      <Team
        onSelectMember={(member) => setDetailItem(member)}
        onOpenConsultation={() => handleOpenConsultation()}
      />

      {/* Karriere Section */}
      <KarriereSection onOpenConsultation={() => handleOpenConsultation()} />

      {/* Black Final CTA & Directory Footer */}
      <FooterCTA
        onOpenConsultation={() => handleOpenConsultation()}
        onOpenLegal={(type) => setLegalModalType(type)}
      />

      {/* Modals & Consent */}
      <StrategiegespraechModal
        isOpen={consultationOpen}
        onClose={() => setConsultationOpen(false)}
        preselectedLocation={consultationLocation}
      />

      <DetailModal
        item={detailItem}
        onClose={() => setDetailItem(null)}
        onOpenConsultation={() => handleOpenConsultation()}
      />

      <LegalModal
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
      />

      <CookieConsent />

      {/* Floating Action Button (FAB) */}
      <ContactFAB onOpenConsultation={() => handleOpenConsultation()} />
    </div>
  );
}
