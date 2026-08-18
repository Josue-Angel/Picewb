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
  problemStatement: string;
  deviceProcessDescription: string;
  evidenceSummary: string;
  boundaryConditions: string[];
  publicationIds: string[];
  opticalDiagramSvg?: string;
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

export interface EvidenceResult extends BaseEntity {
  id: string;
  title: string;
  claim: string;
  rawSignalLabel: string;
  reconstructedSignalLabel: string;
  metrics: string;
  sourcePublicationId?: string;
}
