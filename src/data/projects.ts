export interface Project {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  category: string;
  sector: string;
  status: string;
  year: string;
  shortDesc: string;
  description: string;
  techStack: string[];
  technologies: string[];
  metrics?: Array<{ value: string; label: string }>;
  liveUrl?: string;
  githubUrl?: string;
  caseStudySlug?: string;
}

export const projectCategories: string[] = [];

export const projects: Project[] = [];

export function getAllProjects(): Project[] {
  return [];
}
