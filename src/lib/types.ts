export type PromptCategory =
  | "Behavioral"
  | "Technical"
  | "Help Desk / Support"
  | "Networking"
  | "System Admin";

export interface InterviewPrompt {
  id: string;
  category: PromptCategory;
  title: string;
  prompt: string;
  tool: "ChatGPT" | "Claude" | "Either";
}

export interface JobBoard {
  id: string;
  name: string;
  url: string;
  description: string;
  bestFor: string;
}

export interface LabVideo {
  id: string;
  title: string;
  description: string;
  embedUrl: string;
  topic: string;
}

export type LessonTrack =
  | "Foundations"
  | "IT Support"
  | "Networking"
  | "Cloud & Security"
  | "Hidden Gems";

export interface LessonSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface Lesson {
  slug: string;
  title: string;
  summary: string;
  track: LessonTrack;
  readingMinutes: number;
  pathSlugs?: string[];
  sections: LessonSection[];
  takeaways: string[];
  checklist: string[];
}

export type CertificationTrack =
  | "IT Support"
  | "Networking"
  | "Security"
  | "Cloud";

export interface StudyResource {
  name: string;
  url: string;
  note: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  track: CertificationTrack;
  bestFor: string;
  examCost: string;
  studyTime: string;
  difficulty: string;
  startingOrder: string;
  summary: string;
  resources: StudyResource[];
}
