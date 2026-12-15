export type Lang = 'ru' | 'uz' | 'en';

export type ProjectCategory = 'all' | 'residential' | 'commercial' | 'industrial';

export interface ProjectItem {
  id: string;
  code: string;
  category: Exclude<ProjectCategory, 'all'>;
  title: string;
  location: string;
  status: string;
  statusTone: 'orange' | 'navy' | 'emerald' | 'slate';
  year: string;
  floorsBuilt: number;
  floorsTotal: number;
  area: string;
  contractType: string;
  concreteSpec: string;
  image: string;
  summary: string;
  specs: { label: string; value: string }[];
  stages: { name: string; pct: number }[];
}

export interface ServiceCardItem {
  id: string;
  num: string;
  title: string;
  shortDesc: string;
  scope: string[];
  metricLabel: string;
  metricValue: string;
  image: string;
}

export interface PillarTabItem {
  id: string;
  num: string;
  tabLabel: string;
  headline: string;
  description: string;
  bullets: string[];
  metric: string;
  metricLabel: string;
}

export interface FeatureItem {
  id: string;
  num: string;
  title: string;
  desc: string;
}

export interface FaqItem {
  id: string;
  q: string;
  a: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  exp: string;
  bio: string;
  image: string;
}
