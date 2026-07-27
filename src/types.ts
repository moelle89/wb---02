export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  shortDesc: string;
  fullDesc: string;
  keyBenefits: string[];
  imageUrl: string;
  iconName: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  industry: string;
  challenge: string;
  strategy: string;
  result: string;
  quote?: string;
  metrics?: { label: string; value: string }[];
  imageUrl: string;
}

export interface LocationItem {
  id: string;
  city: string;
  state: string;
  address: string;
  zipCity: string;
  phone: string;
  email: string;
  managingPartner?: string;
  description: string;
  imageUrl: string;
  geo: { lat: number; lng: number };
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  category: 'partner' | 'management' | 'team';
  group?: 'firewall' | 'expertise';
  location: string;
  specialties: string[];
  bio: string;
  imageUrl: string;
  email?: string;
  phone?: string;
}

export interface TimelinePhase {
  id: string;
  stepNumber: number;
  title: string;
  subTitle: string;
  description: string;
  keyActions: string[];
  quote: string;
  imageUrl: string;
}

export interface ValueSection {
  id: string;
  title: string;
  tagline: string;
  description: string;
  imageUrl: string;
}

export interface ConsultationRequest {
  name: string;
  companyRole: string;
  contact: string; // phone or email
  locationPreference: string;
  primaryTopic: string;
  message?: string;
}
