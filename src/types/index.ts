import type { LucideIcon } from 'lucide-react';

export type ProjectCategory = 'software' | 'ml' | 'hardware';

export interface Project {
  title: string;
  /** One-line pitch shown under the title of featured projects */
  tagline?: string;
  description: string;
  category: ProjectCategory;
  tags: string[];
  /** Screenshot. Projects without one get a generated cover with `icon`. */
  image?: ResponsiveImage;
  icon?: LucideIcon;
  /** What was built, as short points. Only shown for featured projects. */
  highlights?: string[];
  /** Source code repository */
  github?: string;
  /** Live deployment */
  demo?: string;
  impact?: string;
}

export interface SkillGroup {
  category: string;
  icon: LucideIcon;
  skills: string[];
}

export type ExperienceType = 'work' | 'education' | 'volunteer';

export interface Experience {
  title: string;
  organization: string;
  period: string;
  description: string[];
  type: ExperienceType;
}

export interface Language {
  name: string;
  /** CEFR level, e.g. "C1" */
  level: string;
  proficiency: string;
  /** Number of filled segments out of 6 (A1 → C2) */
  score: number;
}

export interface WorkingStyle {
  title: string;
  description: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: LucideIcon;
}

export interface NavItem {
  label: string;
  id: string;
}
