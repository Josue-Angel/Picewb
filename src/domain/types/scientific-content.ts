export type ContentStatus =
  | "draft"
  | "review"
  | "published"
  | "archived"
  | "deleted";

export interface BaseEntity {
  id: string;
  status: ContentStatus;
  createdAt: string;
  updatedAt: string;
  isDemo?: boolean;
}

export interface ResearchArea extends BaseEntity {
  slug: string;
  title: string;
  coreQuestion: string;
  summary: string;
  methodology: string;
  evidenceReference: string;
}

export interface ResearchProject extends BaseEntity {
  slug: string;
  title: string;
  areaSlug: string;
  shortSummary?: string;
  problemStatement: string;
  deviceProcessDescription: string;
  evidenceSummary: string;
  boundaryConditions: string[];
  publicationIds: string[];
  opticalDiagramSvg?: string;
  featuredInConference?: string;
  conferenceLocation?: string;
  accuracyMetric?: string;
  tagList?: string[];
  collaborators?: string[];
  bannerGradient?: string;
}

export interface PhotographyWork {
  id: string;
  title: string;
  caption: string;
  opticalConcept: string; // e.g. "Difracción y Profundidad de Campo", "Polarización Natural", "Dispersión Atmosférica"
  technicalExif: {
    lens?: string;
    focalLength?: string;
    aperture?: string;
    shutterSpeed?: string;
    iso?: string;
  };
  location?: string;
  visualTheme: "luz" | "optica" | "textura" | "nocturna" | "geometria";
  colorTone: string;
}


export interface AIPrecisionModel extends BaseEntity {
  slug: string;
  name: string;
  version: string;
  intendedUse: string;
  inputs: string[];
  outputs: string[];
  precisionMetrics: Record<string, string>;
  limitations: string[];
  datasetSource: string;
}

export interface Publication extends BaseEntity {
  id: string;
  year: number;
  title: string;
  authors: string[];
  journalOrVenue: string;
  doi?: string;
  externalUrl?: string;
  category:
    | "opto-mecatronica"
    | "opto-mechatronics"
    | "image-processing"
    | "medical-ai";
}

export interface Institution extends BaseEntity {
  id: string;
  name: string;
  role: string;
  startDate: string;
  endDate?: string;
  isCurrent: boolean;
  location: string;
}

export interface DoctorProfile {
  name: string;
  titles: string[];
  role: string;
  department: string;
  affiliation: string;
  sniLevel: string;
  location: string;
  email: string;
  biography: string[];
  philosophicalTenets: Array<{
    title: string;
    description: string;
  }>;
  keyMetrics: {
    yearsExperience: number;
    peerReviewedPublications: number;
    grantedPatents: number;
    directedTheses: number;
    hIndex: number;
    researchGrantsUSD: string;
  };
  specialties: string[];
}

export interface CareerMilestone {
  id: string;
  year: string;
  title: string;
  institution: string;
  type: "academic" | "award" | "patent" | "leadership" | "grant";
  description: string;
  highlights?: string[];
  badgeText?: string;
}

export interface FutureProject {
  id: string;
  slug: string;
  title: string;
  timeframe: string;
  category: "Opto-Mecatrónica" | "IA Médica" | "Óptica Cuántica" | "Dispositivos Clínicos";
  shortObjective: string;
  fullVision: string;
  expectedImpact: string;
  technologyStack: string[];
  clinicalPartner: string;
  readinessLevel: "Fase Conceptual" | "Diseño Preliminar" | "Prototipado en Laboratorio" | "Fase Pre-Clínica";
}

export interface EvidenceResult extends BaseEntity {
  id: string;
  title: string;
  claim: string;
  rawSignalLabel: string;
  reconstructedSignalLabel: string;
  metrics: string;
  sourcePublicationId?: string;
}

