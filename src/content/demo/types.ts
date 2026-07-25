export type DemoFigure = { number: string; title: string; caption: string };
export type Research = {
  slug: string;
  title: string;
  area: string;
  status: string;
  period: string;
  summary: string;
  problem?: string;
  objective?: string;
  methodology?: string[];
  results?: string[];
  limitations?: string;
  technologies?: string[];
  modelSlugs?: string[];
  publicationIds?: string[];
  institutions?: string[];
  figures?: DemoFigure[];
};
export type Model = {
  slug: string;
  title: string;
  purpose: string;
  version: string;
  input: string;
  output: string;
  limitations: string;
  researchSlug?: string;
};
export type Publication = {
  id: string;
  year: string;
  title: string;
  type: string;
  status: string;
  researchSlug?: string;
};
export type Institution = {
  name: string;
  relationship: string;
  period: string;
  note: string;
};
