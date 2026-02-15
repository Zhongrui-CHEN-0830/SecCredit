// Timeline milestone
export interface Milestone {
  version: string;
  date: string;
  title: string;
  description: string;
  current?: boolean;
}

// Tech stack card
export interface TechItem {
  name: string;
  category: "fl" | "ml" | "backend" | "frontend";
  description: string;
  icon?: string;
}

// Experiment data point
export interface ExperimentResult {
  label: string;
  federated: number;
  centralized: number;
}

// Research article frontmatter
export interface ArticleMeta {
  title: string;
  date: string;
  summary: string;
  tags: string[];
  slug: string;
}
