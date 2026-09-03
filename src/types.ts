export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  categorySlug: 'ui-ux' | 'branding' | 'motion' | 'art-direction';
  year: string;
  role: string;
  client: string;
  image: string;
  secondaryImage?: string;
  tertiaryImage?: string;
  shortDescription: string;
  overview: string;
  problem: string;
  process: string;
  outcome: string;
  metrics: string[];
  tools: string[];
  layoutType: 'image-left' | 'image-right' | 'full-width' | 'asymmetric-split';
  disableClick?: boolean;
  link?: string;
  pdfUrl?: string;
}

export interface Service {
  number: string;
  title: string;
  description: string;
  tags: string[];
}

export interface EducationItem {
  id: string;
  number: string;
  type: 'degree' | 'certification' | 'specialization';
  degree: string;
  field: string;
  institution: string;
  location: string;
  period: string;
  grade?: string;
  description: string;
  highlights: string[];
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  number: string;
  role: string;
  company: string;
  type: string;
  location: string;
  period: string;
  current?: boolean;
  description: string;
  achievements: string[];
  skills: string[];
}

export interface Award {
  number: string;
  title: string;
  project: string;
  category: string;
  year: string;
}

export interface Article {
  id: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  content: string;
}

export interface ClientItem {
  name: string;
  industry: string;
  symbol: string;
}

export interface StatItem {
  value: string;
  label: string;
  sublabel: string;
}
