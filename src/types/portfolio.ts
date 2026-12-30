export type ProjectDemo = {
  src: string;
  poster: string;
  alt: string;
  caption?: string;
};

export type ProjectComponentGroup = {
  title: string;
  items: string[];
};

export type ProjectFlow = {
  title: string;
  steps: string[];
};

export type ProjectApiEndpoint = {
  endpoint: string;
  purpose: string;
};

export type ProjectExtendedContent = {
  overview?: string;
  pipelineSummary?: string[];
  architectureDiagram?: string;
  componentGroups?: ProjectComponentGroup[];
  flows?: ProjectFlow[];
  apiSurface?: ProjectApiEndpoint[];
  deploymentNotes?: string[];
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  status: string;
  timeline: string;
  summary: string;
  problem: string;
  architecture: string;
  stack: string[];
  highlights: string[];
  nextSteps: string[];
  repoUrl?: string;
  liveUrl?: string;
  videoUrl?: string;
  demo?: ProjectDemo;
  extendedContent?: ProjectExtendedContent;
};

export type EducationEntry = {
  category: "Education" | "Experience";
  school: string;
  program: string;
  period: string;
  location?: string;
  details: string;
};

export type GuestbookEntry = {
  handle: string;
  note: string;
};

export type Timeline = {
  skill: string;
  learnedBy: string;
};

export type TimelineEntry = {
  period: string;
  title: string;
  context: string;
  timeline?: Timeline[];
};
