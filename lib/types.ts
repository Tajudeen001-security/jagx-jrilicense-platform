export type BuildCategory =
  | "robot"
  | "vehicle"
  | "structure"
  | "electronics"
  | "mechanical"
  | "custom";

export type BuildStatus =
  | "concept"
  | "design"
  | "sourcing"
  | "assembly"
  | "testing"
  | "done";

export type PartStatus = "needed" | "ordered" | "received";

export type Severity = "low" | "medium" | "high";

export interface Constraints {
  budget: number;
  currency: string;
  tools: string;
  skill: string;
  power: string;
  environment: string;
  deadline: string;
}

export interface BomItem {
  id: string;
  name: string;
  spec: string;
  qty: number;
  unitPrice: number;
  supplier: string;
  partNumber: string;
  category: string;
  status: PartStatus;
  notes: string;
}

export interface BuildStep {
  id: string;
  title: string;
  detail: string;
  tools: string[];
  durationMin: number;
  safety: string;
  done: boolean;
}

export interface BuildDoc {
  id: string;
  title: string;
  body: string;
  updatedAt: string;
}

export interface Risk {
  id: string;
  hazard: string;
  severity: Severity;
  mitigation: string;
}

export interface Build {
  id: string;
  name: string;
  category: BuildCategory;
  summary: string;
  status: BuildStatus;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  constraints: Constraints;
  bom: BomItem[];
  steps: BuildStep[];
  docs: BuildDoc[];
  risks: Risk[];
}

export interface LibraryPart {
  id: string;
  name: string;
  category: string;
  spec: string;
  typicalPrice: number;
  unit: string;
  notes: string;
  verify: string;
}

export const CATEGORY_LABEL: Record<BuildCategory, string> = {
  robot: "Robotics",
  vehicle: "Vehicle",
  structure: "Structure / Frame",
  electronics: "Electronics",
  mechanical: "Mechanical",
  custom: "Unbuilt / R&D",
};

export const STATUS_LABEL: Record<BuildStatus, string> = {
  concept: "Concept",
  design: "Design",
  sourcing: "Sourcing",
  assembly: "Assembly",
  testing: "Testing",
  done: "Complete",
};
