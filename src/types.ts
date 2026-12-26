export type Lang = 'ru' | 'uz' | 'en';

export type ProjectCategory = 'all' | 'residential' | 'commercial' | 'industrial';

export interface ProjectItem {
  id: string;
  code: string;
  category: Exclude<ProjectCategory, 'all'>;
  title: string;
  location: string;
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

export interface IsoCertificate {
  code: string;
  year: string;
  title: string;
  scope: string;
  status: string;
}

export interface FaqItem {
  id: string;
  q: string;
  a: string;
}
