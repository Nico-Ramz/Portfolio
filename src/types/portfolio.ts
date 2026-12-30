export type Language = 'es' | 'en';

export interface BilingualText {
  es: string;
  en: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: BilingualText;
  caption: BilingualText;
  kind: 'desktop' | 'mobile';
}

export interface ArchitectureNode {
  id: string;
  layer: BilingualText;
  title: string;
  details: BilingualText;
  accent?: 'teal' | 'sky' | 'slate';
}

export interface ProjectCaseStudy {
  id: 'geocontrol' | 'safemining-vr' | 'canisol-muebles';
  featured: boolean;
  title: string;
  subtitle: BilingualText;
  contextTag: BilingualText;
  year: string;
  summary: BilingualText;
  problem: BilingualText;
  solution: BilingualText;
  securityHighlights: BilingualText[];
  engineeringHighlights: BilingualText[];
  architectureFlow: ArchitectureNode[];
  screenshots: ProjectScreenshot[];
  stack: string[];
  repoUrl: string | null;
  isPrivateRepo?: boolean;
  metrics: {
    label: BilingualText;
    value: string;
  }[];
}

export interface CertificationItem {
  id: string;
  title: BilingualText;
  issuer: BilingualText;
  status: 'completed' | 'in_progress';
  statusLabel: BilingualText;
  period: string;
  focus: BilingualText;
  tags: string[];
}

export interface SkillCategory {
  id: string;
  title: BilingualText;
  items: string[];
}

export interface EducationItem {
  id: string;
  degree: BilingualText;
  institution: string;
  period: BilingualText;
  status: BilingualText;
  details: BilingualText;
  tags: string[];
}
