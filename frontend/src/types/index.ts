export type Mode = "recruiter" | "client";

export type IconKey =
  | "code"
  | "server"
  | "database"
  | "git"
  | "layers"
  | "sparkles"
  | "smartphone";

export interface ImageAsset {
  src: string;
  width: number;
  height: number;
  blurDataURL: string;
}

export interface ArchitectureNode {
  id: string;
  kind: "client" | "interface" | "application" | "data" | "note";
  kicker: string;
  label: string;
  detail: string;
  tags: string[];
}

export interface ProjectStack {
  frontend: string[];
  backend: string[];
  database: string[];
  integrations: string[];
}

export interface Project {
  slug: string;
  order: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  scope: string[];
  tags: string[];
  stack: ProjectStack;
  role: string;
  status: string;
  signals: string[];
  image: ImageAsset;
  accent: string;
  links: {
    live: string | null;
    repo: string | null;
    extra: Array<{ label: string; url: string }>;
  };
  evidenceNote: string;
  architecture: ArchitectureNode[];
}

export interface ProjectInventoryItem {
  slug: string;
  title: string;
  note: string;
  status: "Needs verification" | "Possible alias";
}

export interface SkillGroup {
  id: string;
  label: string;
  description: string;
  icon: IconKey;
  items: string[];
}

export interface ExperienceEntry {
  period: string;
  role: string;
  org: string;
  summary: string;
  highlights: string[];
  note: string;
}

export interface NavItem {
  label: string;
  href: string;
}
