export type Accent = 'a1' | 'a2' | 'a3' | 'a4';

export interface Project {
  title: string;
  company: string;
  period?: string;
  /** One-line summary shown on the collapsed card. */
  summary: string;
  /** Detail bullets revealed when the card is expanded. */
  bullets?: string[];
  /** Filter categories this project belongs to. */
  tags: string[];
  link?: string;
  accent: Accent;
  featured?: boolean;
}

export interface Role {
  title: string;
  company: string;
  period: string;
  location?: string;
  accent: Accent;
  points: string[];
}

export interface SkillGroup {
  title: string;
  accent: Accent;
  items: string[];
}

export interface About {
  name: string;
  title: string;
  tagline: string;
  location: string;
  blurb: string;
}

export interface Contact {
  email: string;
  linkedin: string;
  github: string;
}

export interface AboutStat {
  label: string;
  value: string;
  detail: string;
}

export interface NotFound {
  kicker: string;
  headline: string;
  subtext: string;
  ctaLabel: string;
}
