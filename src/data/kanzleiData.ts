import { ServiceItem, CaseStudy, LocationItem, TeamMember, TimelinePhase, ValueSection } from '../types';

import imgAngelinaRoemisch from '../assets/img/team/Angelina-Roemisch.webp';
import imgBiancaKaiBecker from '../assets/img/team/B2-Bianca-Kai.webp';
import imgBiljanaLamesic from '../assets/img/team/Biljana.webp';
import imgJoyDieckmann from '../assets/img/team/Joy_Dieckmann.webp';
import imgRamonSchiefer from '../assets/img/team/Ramon_Schiefer-links.webp';
import imgNataschaDrasler from '../assets/img/team/WEB-Natscha-Drasler.webp';
import imgAndreaPillig from '../assets/img/team/WEB-Portrait-Andrea-Pillig.webp';
import imgAndreaSchweigert from '../assets/img/team/WEB-Portrait-Andrea-Schweigert.webp';
import imgAndreasSuetterlin from '../assets/img/team/WEB-Portrait-Andreas-Suetterlin.webp';
import imgBenjaminWeiler from '../assets/img/team/WEB-Portrait-Benjamin-Weiler.webp';
import imgConnorBayomi from '../assets/img/team/WEB-Portrait-Connor-Bayomi.webp';
import imgEduardBuscholl from '../assets/img/team/WEB-Portrait-Eduard-Buscholl.webp';
import imgFrankKnapstein from '../assets/img/team/WEB-Portrait-Frank-Knapstein.webp';
import imgGregorMandel from '../assets/img/team/WEB-Portrait-Gregor-Mandel.webp';
import imgIrinaHoffmann from '../assets/img/team/WEB-Portrait-Irina-Hoffmann.webp';
import imgJensBlaessinger from '../assets/img/team/WEB-Portrait-Jens-Blaessinger.webp';
import imgKarinBrueck from '../assets/img/team/WEB-Portrait-Karin-Brueck.webp';
import imgMelanieWeber from '../assets/img/team/WEB-Portrait-Melanie-Weber.webp';
import imgNicoleReiser from '../assets/img/team/WEB-Portrait-Nicole-Reiser.webp';
import imgRolfLehmann from '../assets/img/team/WEB-Portrait-Rolf-Lehmann.webp';
import imgSylviaThiele from '../assets/img/team/WEB-Portrait-Silvia-Thiele.webp';
import imgStefaniePflug from '../assets/img/team/WEB-Portrait-Stefanie-Pflug.webp';
import imgThomasReimann from '../assets/img/team/WEB-Portrait-Thomas-Reimann.webp';
import imgVanessaDudas from '../assets/img/team/WEB-Portrait-Vanessa-Dudas.webp';
import imgUemitNalbant from '../assets/img/team/WEB_Portrait_Uemit-Nalbant.webp';

import imgDeklaration from '../assets/img/kernkompetenzen/deklaration.webp';
import imgPersonal from '../assets/img/kernkompetenzen/personal.webp';
import imgRecht from '../assets/img/kernkompetenzen/recht.webp';
import imgSteuergestaltung from '../assets/img/kernkompetenzen/steuergestaltung.webp';
import imgUnternehmerEntwicklung from '../assets/img/kernkompetenzen/unternehmer_entwicklung.webp';
import imgVermoegensgestaltung from '../assets/img/kernkompetenzen/vermögensgestaltung.webp';
import imgVersorgungswerk from '../assets/img/kernkompetenzen/versorgungswerk.webp';
import imgVorsorge from '../assets/img/kernkompetenzen/vorsorge.webp';
import imgWirtschaftspruefung from '../assets/img/kernkompetenzen/wirtschaftsprüfung.webp';
import imgRisikomanagement from '../assets/img/kernkompetenzen/risikomanagement.webp';

import imgEisenach from '../assets/img/locations/eisenach.webp';
import imgGiessen from '../assets/img/locations/gießen.webp';
import imgKarlsruhe from '../assets/img/locations/karlsruhe.webp';
import imgLeverkusen from '../assets/img/locations/leverkusen.webp';

export const METRICS_DATA = [
  { value: '100+', label: 'Interdisziplinäre Experten', detail: 'Steuerberater, Wirtschaftsprüfer, Rechtsanwälte & Unternehmensberater' },
  { value: '40+', label: 'Jahre gewachsene Erfahrung', detail: 'Verlässliche Begleitung über Generationen hinweg' },
  { value: '4', label: 'Exzellenz-Standorte', detail: 'Karlsruhe · Gießen · Leverkusen · Eisenach' },
  { value: '10+', label: 'Spezialisierte Fachbereiche', detail: 'Nahtlose Betreuung aus einer Hand' },
];

export const SUCCESS_NUMBERS = [
  { value: 5000, suffix: '+', label: 'Betreute Unternehmer & Mandate' },
  { value: 100, suffix: '+', label: 'Hochqualifizierte Mitarbeiter' },
  { value: 40, suffix: '+', label: 'Jahre Exzellenz am Markt' },
  { value: 4, suffix: '', label: 'Strategische Kanzleistandorte' },
];

export const AWARDS_DATA = [
  { 
    name: 'FOCUS MONEY', 
    title: 'TOP-Steuerberater', 
    description: 'Mehrfach ausgezeichnet für höchste Beratungsqualität.' 
  },
  { 
    name: 'Handelsblatt', 
    title: 'Beste Steuerberater & Wirtschaftsprüfer', 
    description: 'Ermittelt unter tausenden Kanzleien bundesweit.' 
  },
  { 
    name: 'manager magazin', 
    title: 'Deutschlands beste Wirtschaftsprüfer', 
    description: 'Prämiert für mittelstandsorientierte Exzellenz.' 
  },
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'steuergestaltung',
    title: 'Steuergestaltung',
    category: '',
    shortDesc: 'Unternehmenswertsteigernde Strategien',
    fullDesc: 'Steuern in Vermögen wandeln',
    keyBenefits: ['Holding', 'Stiftung', 'Genossenschaft'],
    imageUrl: imgSteuergestaltung,
    iconName: 'Calculator'
  },
  {
    id: 'recht',
    title: 'Recht',
    category: '',
    shortDesc: 'Erprobt, verbrieft, beurkundet',
    fullDesc: 'Wer Steuern zahlt, hat auch das Recht Steuern zu sparen',
    keyBenefits: ['Gesellschaftsrecht', 'Umwandlungsrecht', 'Vertragsrecht'],
    imageUrl: imgRecht,
    iconName: 'Scale'
  },
  {
    id: 'vermoegensgestaltung',
    title: 'Vermögensgestaltung',
    category: '',
    shortDesc: 'Rendite, Rendite, Rendite',
    fullDesc: 'Reden ist Silber — mit uns reden ist Gold',
    keyBenefits: ['Sachverständige', 'Finanzplaner', 'Honorarmakler'],
    imageUrl: imgVermoegensgestaltung,
    iconName: 'TrendingUp'
  },
  {
    id: 'versorgungswerk',
    title: 'Versorgungswerk',
    category: '',
    shortDesc: 'Mitarbeiter binden — Altersarmut verhindern',
    fullDesc: 'Deine Bank im Unternehmen',
    keyBenefits: ['Für Unternehmer', 'Für Mitarbeiter'],
    imageUrl: imgVersorgungswerk,
    iconName: 'Building'
  },
  {
    id: 'vorsorge',
    title: 'Vorsorge',
    category: '',
    shortDesc: 'Heute für Morgen sorgen',
    fullDesc: 'Die Kanzlei hilft — Vorbeugen musst Du',
    keyBenefits: ['Erbe', 'Vollmacht', 'Gesundheit', 'Sicherheit'],
    imageUrl: imgVorsorge,
    iconName: 'Shield'
  },
  {
    id: 'deklaration',
    title: 'Deklaration',
    category: '',
    shortDesc: 'Keine Buchung ohne Beleg',
    fullDesc: 'Digital, zukunftsorientiert und persönlich',
    keyBenefits: ['Buchhaltung', 'Jahresabschluss', 'Lohnbuchhaltung', 'Nettolohnoptimierung'],
    imageUrl: imgDeklaration,
    iconName: 'FileCheck'
  },
  {
    id: 'wirtschaftspruefung',
    title: 'Wirtschaftsprüfung',
    category: '',
    shortDesc: 'Wir können mehr als Mittelstand',
    fullDesc: 'Sicher ist sicher',
    keyBenefits: ['Unternehmensbewertung', 'Gutachten', 'Prüfungswesen', 'Risikomanagement'],
    imageUrl: imgWirtschaftspruefung,
    iconName: 'FileCheck'
  },
  {
    id: 'risikomanagement',
    title: 'Risikomanagement',
    category: '',
    shortDesc: 'Risiken überblicken bedeutet Chancen erkennen',
    fullDesc: 'StaRUG lässt grüßen',
    keyBenefits: ['Risikoanalyse', 'Lösungen', 'StaRUG'],
    imageUrl: imgRisikomanagement,
    iconName: 'Shield'
  },
  {
    id: 'personal',
    title: 'Personal',
    category: '',
    shortDesc: 'Keinen neuen Mitarbeiter hast Du schon',
    fullDesc: 'Wir sind Du',
    keyBenefits: ['Recruting', 'HR Exclusive'],
    imageUrl: imgPersonal,
    iconName: 'Users'
  },
  {
    id: 'unternehmer-entwicklung',
    title: 'Unternehmer Entwicklung',
    category: '',
    shortDesc: 'Wirtschaft mit Herz',
    fullDesc: 'Jeder Gute kann noch besser werden',
    keyBenefits: ['Coaching', 'Training', 'Unternehmer', 'Führungskräfte'],
    imageUrl: imgUnternehmerEntwicklung,
    iconName: 'Briefcase'
  }
];

export const TIMELINE_PHASES: TimelinePhase[] = [
  {
    id: 'gruenden',
    stepNumber: 1,
    title: 'Unternehmen gründen',
    subTitle: 'Fundament für langfristiges Wachstum',
    description: 'Wahl der optimalen Rechtsform, Absicherung des Gesellschafters und Errichtung der operativen und steuerlichen Architektur.',
    keyActions: ['Rechtsformwahl (GmbH, KG, Holding)', 'Gestaltung der Gesellschafterverträge', 'Steuerliche Ersterfassung & Finanzplanung'],
    quote: 'Die Struktur des ersten Tages entscheidet über die Skalierbarkeit des zehnten Jahres.',
    imageUrl: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'wachsen',
    stepNumber: 2,
    title: 'Wachsen & Skalieren',
    subTitle: 'Expansionspfade absichern',
    description: 'Steuerung internationaler Aktivitäten, Zukäufe (M&A) und Einführung professioneller Controlling- & Governance-Prozesse.',
    keyActions: ['M&A Due Diligence & Transaktionsberatung', 'Einführung integrierter Liquiditäts-Dashboards', 'Steueroptimierte Standortexpansion'],
    quote: 'Kontrollierte Expansion erfordert eiserne finanzielle und rechtliche Leitplanken.',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'steuern-optimieren',
    stepNumber: 3,
    title: 'Steuern optimieren',
    subTitle: 'Ertragsstärke im Konzern sichern',
    description: 'Nutzung aller rechtlichen Gestaltungsmöglichkeiten im Holdingverbund zur Minimierung der laufenden Steuerbelastung.',
    keyActions: ['Errichtung einer Mutter-Holding', 'Steueroptimierte Ausschüttungsmodelle', 'Gewinn- & Verlustverrechnung im Verbund'],
    quote: 'Gezielte Steuergestaltung reinvestiert Kapital dort, wo es Werte schafft: in Ihrem Unternehmen.',
    imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'vermoegen-aufbauen',
    stepNumber: 4,
    title: 'Vermögen aufbauen',
    subTitle: 'Unternehmenswert & Privatvermögen',
    description: 'Trennung von Risikosphären und Überführung liquider Mittel in geschütztes Familien- und Immobilienvermögen.',
    keyActions: ['Vermögensverwaltende Immobiliengesellschaften', 'Family Office Strukturierung', 'Asset Protection Strategien'],
    quote: 'Echter Wohlstand entsteht, wenn Betriebs- und Privatvermögen perfekt harmonieren.',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'mitarbeiter-entwickeln',
    stepNumber: 5,
    title: 'Mitarbeiter entwickeln',
    subTitle: 'Schlüsselträger langfristig binden',
    description: 'Schaffung von Attraktivität durch moderne Mitarbeiterbeteiligungen, Vorstandsverträge und HR-Compliance.',
    keyActions: ['Mitarbeiterbeteiligungen (ESOP / VSOP)', 'Anstellungsverträge mit Geschäftsführer-Haftungsschutz', 'Betriebliche Altersversorgung'],
    quote: 'Unternehmerische Exzellenz überträgt sich erst durch partizipative Führung.',
    imageUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'nachfolge-planen',
    stepNumber: 6,
    title: 'Nachfolge planen',
    subTitle: 'Das Lebenswerk geordnet übergeben',
    description: 'Vorausschauende Vorbereitung der Übergabe an die nächste Generation oder Verkauf an strategische Käufer.',
    keyActions: ['Bewertung nach IDW S 1', 'Schenkungssteuerlich optimierte Stufenübertragung', 'Notfallkoffer für Inhaber'],
    quote: 'Wer seine Nachfolge rechtzeitig gestaltet, verschenkt weder Substanz noch Seelenfrieden.',
    imageUrl: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'vermoegen-sichern',
    stepNumber: 7,
    title: 'Vermögen sichern',
    subTitle: 'Generationenübergreifender Erhalt',
    description: 'Schutz des Vermögens vor staatlichen Zugriffen, Scheidungen und Erbe-Auseinandersetzungen durch Familienstiftungen.',
    keyActions: ['Errichtung von Familienstiftungen', 'Testamentsvollstreckung & Erbverträge', 'Dauerhafte Stiftungsaufsicht'],
    quote: 'Ein gesichertes Vermögen ist das Fundament für die Unabhängigkeit der kommenden Generationen.',
    imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80'
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'holding-restrukturierung',
    title: 'Holding-Restrukturierung eines technologischen Mittelständlers',
    industry: 'Maschinenbau & Tech (120 Mio. € Umsatz)',
    challenge: 'Das Unternehmen wuchs rasant, verfügte aber über eine veraltete Einheitsgesellschaft. Hohes Haftungsrisiko für den Inhaber und eine effektive Steuerquote von über 31%.',
    strategy: 'Ausgliederung des operativen Geschäfts in Tochtergesellschaften und Errichtung einer familiären Holding. Überführung der Betriebsimmobilien in eine vermögensverwaltende Einheit.',
    result: 'Absenkung der eff. Steuerquote auf Ausschüttungen auf unter 1.5% in der Holding, vollständiger Haftungsschutz des Stammkapitals und geschaffene M&A-Fähigkeit.',
    quote: 'Durch die neue Holdingstruktur konnten wir in einer Krise 15 Millionen Euro geschützt reinvestieren.',
    metrics: [
      { label: 'Steuerersparnis p.a.', value: '1.2 Mio. €' },
      { label: 'Haftungsrisiko', value: '-90%' }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'generationenwechsel-familienstiftung',
    title: 'Generationsübergreifende Nachfolge mit Familienstiftung',
    industry: 'Großhandel & Logistik (3. Generation)',
    challenge: 'Vier Erben mit unterschiedlichen Lebensentwürfen bedrohten durch drohende Abfindungsansprüche den Fortbestand des Traditionsunternehmens.',
    strategy: 'Konzeption und Errichtung einer maßgeschneiderten Familienstiftung. Übertragung der Kommanditanteile unter Vorbehalt des Nießbrauchs für den Senior-Partner.',
    result: 'Dauerhafter Erhalt des Unternehmensverbundes, Vermeidung von Erbschaftsteuerlasten in Höhe von 8.4 Mio. € und geregelte Governance für alle Familienmitglieder.',
    quote: 'Die Beratergruppe hat das Überleben unseres Familienbetriebs für die nächsten 50 Jahre garantiert.',
    metrics: [
      { label: 'Erbschaftsteuer gespart', value: '8.4 Mio. €' },
      { label: 'Familienfrieden', value: '100% gesichert' }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'ma-transaktion-software',
    title: 'Begleitung des Verkaufs einer B2B-Softwaregruppe an US-Strategen',
    industry: 'Software & Cloud Solutions',
    challenge: 'Der Inhaber beabsichtigte den Teilverkauf (70%) an einen internationalen Konzern. Komplexes US-Steuerrecht und anspruchsvolle Garantieanforderungen.',
    strategy: 'Ganzheitliche M&A-Begleitung aus Legal, Tax & Financial Due Diligence aus einer Hand. Verhandlung der Gesellschaftervereinbarung für den verbleibenden 30%-Anteil.',
    result: 'Erfolgreicher Deal-Abschluss zum 14-fachen EBITDA-Multiple mit steueroptimierter Reinvestition über die Holding.',
    quote: 'Die interdisziplinäre Schlagkraft der Kanzlei war im Verhandlungstisch mit den New Yorker Anwälten der entscheidende Vorteil.',
    metrics: [
      { label: 'Transaktionsvolumen', value: '65 Mio. €' },
      { label: 'Deal-Dauer', value: '5 Monate' }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=80'
  }
];

export const LOCATIONS_DATA: LocationItem[] = [
  {
    id: 'karlsruhe',
    city: 'Karlsruhe',
    state: 'Baden-Württemberg',
    address: 'Rüppurrer Straße 4',
    zipCity: '76137 Karlsruhe',
    phone: '+49 721 93100-0',
    email: 'beratergruppe@leistungen.de',
    description: 'Der Standort entstand 1982 als Steuerberatung und bietet heute umfassende Dienstleistungen in Steuerberatung, Unternehmensentwicklung und Rechtsberatung. Gemeinsam unterstützen sie Kunden über klassische Fachgrenzen hinweg und legen Wert auf eine starke, wertebasierte Zusammenarbeit.',
    imageUrl: imgKarlsruhe,
    geo: { lat: 49.0069, lng: 8.4037 }
  },
  {
    id: 'giessen',
    city: 'Gießen',
    state: 'Hessen',
    address: 'Ernst-Leitz-Straße 1',
    zipCity: '35394 Gießen',
    phone: '+49 641 76006-0',
    email: 'beratergruppe@leistungen.de',
    description: 'Die Kanzlei in Gießen, seit 1950 fest etabliert, hat sich über die Jahrzehnte als verlässlicher Partner in Steuer- und Rechtsberatung weiterentwickelt. Seit dem Umzug 2016 in ein modernes, umweltfreundliches Gebäude im Gießener Gewerbegebiet am Schiffenberger Tal legt das Team besonderen Wert auf persönliche und ganzheitliche Beratung. Hier geht’s zum virtuellen Rundgang.',
    imageUrl: imgGiessen,
    geo: { lat: 50.5841, lng: 8.6784 }
  },
  {
    id: 'leverkusen',
    city: 'Leverkusen',
    state: 'Nordrhein-Westfalen',
    address: 'Königsberger Platz 30',
    zipCity: '51371 Leverkusen',
    phone: '+49 721 93100-857',
    email: 'beratergruppe@leistungen.de',
    description: 'Der Standort Leverkusen steht für individuelle Begleitung in Vermögensfragen und persönliche Ansprechpartner vor Ort. Mandanten in Leverkusen und Umgebung profitieren von einer vertrauensvollen, lösungsorientierten Betreuung mit Blick auf langfristige Perspektiven. Steuerberatungsleistungen werden am Standort Leverkusen nicht erbracht.',
    imageUrl: imgLeverkusen,
    geo: { lat: 51.0333, lng: 6.9833 }
  },
  {
    id: 'eisenach',
    city: 'Eisenach',
    state: 'Thüringen',
    address: 'Bahnhofstraße 19a',
    zipCity: '99817 Eisenach',
    phone: '+49 721 93100-0',
    email: 'beratergruppe@leistungen.de',
    description: 'Der Standort Eisenach zeichnet sich durch seine regionale Verbundenheit und die persönliche Betreuung vor Ort aus. Durch die enge Verwurzelung von Ilse Pforr und ihrem Team bleibt Eisenach für Mandanten in der Region ein wichtiger Anlaufpunkt. Steuerberatungsleistungen werden an diesem Standort jedoch nicht erbracht.',
    imageUrl: imgEisenach,
    geo: { lat: 50.9748, lng: 10.3228 }
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  // Firewall
  { id: 'joy-dieckmann', name: 'Joy Dieckmann', role: 'Assistenz Partner\nGeschäftsverantwortung\nFrank', category: 'management', group: 'firewall', location: 'Karlsruhe', specialties: [], bio: '', imageUrl: imgJoyDieckmann, phone: '0160 4868946' },
  { id: 'natascha-drasler', name: 'Natascha Drasler', role: 'Assistenz Partner\nGeschäftsverantwortung\nAndreas', category: 'management', group: 'firewall', location: 'Karlsruhe', specialties: [], bio: '', imageUrl: imgNataschaDrasler, phone: '0160 96471912' },
  { id: 'biljana-lamesic', name: 'Biljana Lamesic', role: 'Assistenz Partner\nGeschäftsverantwortung\nStefanie', category: 'management', group: 'firewall', location: 'Karlsruhe', specialties: [], bio: '', imageUrl: imgBiljanaLamesic, phone: '0721 93100833' },
  { id: 'karin-brueck', name: 'Karin Brück', role: 'Assistenz Partner\nWB Recht\nThomas', category: 'management', group: 'firewall', location: 'Gießen', specialties: [], bio: '', imageUrl: imgKarinBrueck, phone: '0641 76006642' },
  { id: 'andrea-pillig', name: 'Andrea Pillig', role: 'Assistenz Partner\nWB Steuergestaltung\nRolf / Eduard', category: 'management', group: 'firewall', location: 'Gießen', specialties: [], bio: '', imageUrl: imgAndreaPillig, phone: '0641 76006692 / 0151 72660113' },
  
  // Expertise
  { id: 'frank-knapstein', name: 'Frank Knapstein', role: 'Partner\nGeschäftsverantwortung\nCoach', category: 'partner', group: 'expertise', location: '', specialties: [], bio: '', imageUrl: imgFrankKnapstein },
  { id: 'andreas-suetterlin', name: 'Andreas Sütterlin', role: 'Partner\nGeschäftsverantwortung\nSteuerberater\nWirtschaftsingenieur', category: 'partner', group: 'expertise', location: '', specialties: [], bio: '', imageUrl: imgAndreasSuetterlin },
  { id: 'stefanie-pflug', name: 'Stefanie Pflug', role: 'Partnerin\nGeschäftsverantwortung\nSteuerberaterin\nBetriebswirtin', category: 'partner', group: 'expertise', location: '', specialties: [], bio: '', imageUrl: imgStefaniePflug },
  { id: 'thomas-reimann', name: 'Thomas Reimann', role: 'Partner\nSteuerberater\nRechtsanwalt', category: 'partner', group: 'expertise', location: '', specialties: [], bio: '', imageUrl: imgThomasReimann },
  { id: 'rolf-lehmann', name: 'Rolf Lehmann', role: 'Partner\nSteuerberater\nSteuergestalter', category: 'partner', group: 'expertise', location: '', specialties: [], bio: '', imageUrl: imgRolfLehmann },
  { id: 'eduard-buscholl', name: 'Eduard Buscholl', role: 'Partner\nSteuerberater\nStiftungsexperte', category: 'partner', group: 'expertise', location: '', specialties: [], bio: '', imageUrl: imgEduardBuscholl },
  { id: 'bianca-kai-becker', name: 'Bianca & Kai Becker', role: 'Marketing', category: 'team', group: 'expertise', location: '', specialties: [], bio: '', imageUrl: imgBiancaKaiBecker },
  { id: 'nicole-reiser', name: 'Nicole Reiser', role: 'Steuerberaterin\nSteuergestalterin', category: 'team', group: 'expertise', location: '', specialties: [], bio: '', imageUrl: imgNicoleReiser },
  { id: 'vanessa-dudas', name: 'Vanessa Dudas', role: 'Wirtschaftsjuristin\nGesellschaftsrechtlerin', category: 'team', group: 'expertise', location: '', specialties: [], bio: '', imageUrl: imgVanessaDudas },
  { id: 'benjamin-weiler', name: 'Benjamin Weiler', role: 'Partner\nWB Personal', category: 'partner', group: 'expertise', location: '', specialties: [], bio: '', imageUrl: imgBenjaminWeiler },
  { id: 'ramon-schiefer', name: 'Ramon Schiefer', role: 'Partner\nWB Vermögen\nHonorarmakler\nSachverständiger', category: 'partner', group: 'expertise', location: '', specialties: [], bio: '', imageUrl: imgRamonSchiefer },
  { id: 'connor-bayomi', name: 'Connor Bayomi', role: 'Partner\nWB Vermögen\nHonorarmakler\nFinanzplaner', category: 'partner', group: 'expertise', location: '', specialties: [], bio: '', imageUrl: imgConnorBayomi },
  { id: 'irina-hoffmann', name: 'Irina Hoffmann', role: 'Leiterin Finanzbuchhaltung\nBachelor of Science', category: 'team', group: 'expertise', location: '', specialties: [], bio: '', imageUrl: imgIrinaHoffmann },
  { id: 'sylvia-thiele', name: 'Sylvia Thiele', role: 'Steuerberaterin\nSteuergestalterin', category: 'team', group: 'expertise', location: '', specialties: [], bio: '', imageUrl: imgSylviaThiele },
  { id: 'jens-blaessinger', name: 'Jens Blässinger', role: 'Partner\nWB Wirtschaftsprüfung\nSteuerberater\nWirtschaftsprüfer', category: 'partner', group: 'expertise', location: '', specialties: [], bio: '', imageUrl: imgJensBlaessinger },
  { id: 'gregor-mandel', name: 'Gregor Mandel', role: 'Vertrieb\nFeelgood Manager', category: 'team', group: 'expertise', location: '', specialties: [], bio: '', imageUrl: imgGregorMandel },
  { id: 'angelina-roemisch', name: 'Angelina Römisch', role: 'Versicherungen', category: 'team', group: 'expertise', location: '', specialties: [], bio: '', imageUrl: imgAngelinaRoemisch },
  { id: 'uemit-nalbant', name: 'Ümit Nalbant', role: 'Risikomanager\nChancen Entdecker\nWirtschaftsprüfungsassistent', category: 'team', group: 'expertise', location: '', specialties: [], bio: '', imageUrl: imgUemitNalbant },
  { id: 'melanie-weber', name: 'Melanie Weber', role: 'Leiterin Einkommenssteuer\nSteuerfachwirtin', category: 'team', group: 'expertise', location: '', specialties: [], bio: '', imageUrl: imgMelanieWeber },
  { id: 'andrea-schweigert', name: 'Andrea Schweigert', role: 'Marketing\nPersonal\nPädagogin', category: 'team', group: 'expertise', location: '', specialties: [], bio: '', imageUrl: imgAndreaSchweigert }
];

export const VALUES_DATA: ValueSection[] = [
  {
    id: 'partnerschaft',
    title: 'Partnerschaft',
    tagline: '01 / Werte',
    description: 'Wir leben Wertschätzung in Beziehungen mit Verbundenheit. Unsere Gemeinschaft basiert auf Menschlichkeit, Liebe, Respekt, Akzeptanz und Loyalität.',
    imageUrl: ''
  },
  {
    id: 'persoenlichkeit',
    title: 'Persönlichkeit',
    tagline: '02 / Werte',
    description: 'Wir schätzen Charakterstärke, Authentizität und Eigenverantwortung. Persönliches Wachstum steht bei uns an oberster Stelle.',
    imageUrl: ''
  },
  {
    id: 'entwicklung',
    title: 'Entwicklung',
    tagline: '03 / Werte',
    description: 'Wir fördern lebenslanges Lernen und fordern Bereitschaft zu stetigem Wachstum für Unternehmer und Mitarbeiter.',
    imageUrl: ''
  },
  {
    id: 'freiheit',
    title: 'Freiheit',
    tagline: '04 / Werte',
    description: 'Selbstbestimmung ist unser Schlüssel zu Unabhängigkeit. Wir schaffen finanzielle Sicherheit und sorgen für dauerhaftes Einkommen.',
    imageUrl: ''
  },
  {
    id: 'begeisterung',
    title: 'Begeisterung',
    tagline: '05 / Werte',
    description: 'Wir leben Freude am Sein und handeln mit Freude am Tun. Identifikation lässt uns mit Leidenschaft agieren.',
    imageUrl: ''
  }
];
