export type ProjectCategory = 'AI Automation' | 'Full Stack Development';

export interface ProjectCardItem {
  id: string;
  name: string;
  tagline?: string;
  category: string;
  description?: string;
  image: string;
  projectUrl: string;
  buttonLabel?: string;
  techStack?: string[];
}

export interface ArchitectureNode {
  id: string;
  label: string;
  role: string;
  layer: 'client' | 'orchestration' | 'data' | 'external';
}

export interface ProjectMockupTab {
  id: string;
  label: string;
  caption: string;
  variant:
    | 'wamsend-flow'
    | 'wamsend-campaigns'
    | 'clinicq-queue'
    | 'clinicq-console'
    | 'crm-pipeline'
    | 'crm-agent'
    | 'ops-dashboard'
    | 'ops-auth';
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  category: ProjectCategory;
  shortOverview: string;
  problemSolved: string;
  contribution: string;
  techStack: string[];
  keyFeatures: {
    title: string;
    description: string;
  }[];
  architectureSummary: string;
  architectureNodes: ArchitectureNode[];
  mockupTabs: ProjectMockupTab[];
  liveUrl?: string;
  githubUrl?: string;
  accentColor: 'titanium' | 'champagne';
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  accent: 'titanium' | 'champagne';
  items: {
    name: string;
    role: string;
    connectedTo: string[];
  }[];
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  deliverables: string[];
  visualType:
    | 'automation'
    | 'webapp'
    | 'saas'
    | 'api'
    | 'crm'
    | 'chatbot';
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  output: string;
}
