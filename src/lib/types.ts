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
