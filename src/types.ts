export type Language = 'en' | 'tr';

export type Theme = 'light' | 'dark';

export interface LocalizedText {
  en: string;
  tr: string;
}

export type ProjectLinkKind = 'github' | 'huggingface' | 'live' | 'npm' | 'paper';

export interface ProjectLink {
  label: LocalizedText;
  url: string;
  kind: ProjectLinkKind;
}

export interface Project {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  tags: string[];
  links: ProjectLink[];
  /** Optional quiet status label when a project is research or work-in-progress. */
  status?: LocalizedText;
}

export type SocialKind = 'github' | 'huggingface' | 'linkedin' | 'x' | 'medium';

export interface SocialLink {
  id: SocialKind;
  label: string;
  url: string;
  handle: string;
}

export interface TechCategory {
  id: string;
  title: LocalizedText;
  items: string[];
}
