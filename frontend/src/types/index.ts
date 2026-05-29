export type Role = 'USER' | 'ADMIN';

export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatarUrl?: string | null;
  headline?: string | null;
  location?: string | null;
  phone?: string | null;
  websiteUrl?: string | null;
  linkedinUrl?: string | null;
  githubUrl?: string | null;
  portfolioUrl?: string | null;
  bio?: string | null;
  targetRole?: string | null;
  yearsExperience?: number | null;
  openToWork?: boolean;
};

export type AuthResponse = {
  user: User;
  accessToken: string;
  refreshToken: string;
};

export type ResumeAnalysis = {
  id: string;
  atsScore: number;
  missingKeywords: string[];
  weakSections: string[];
  suggestions: string[];
  improvedProjectDescriptions: string[];
  improvedSummary: string;
};

export type Resume = {
  id: string;
  title: string;
  fileName: string;
  extractedText?: string;
  status: 'UPLOADED' | 'ANALYZED' | 'ARCHIVED';
  createdAt: string;
  analyses?: ResumeAnalysis[];
};

export type JobApplication = {
  id: string;
  company: string;
  role: string;
  location?: string;
  salaryRange?: string;
  source?: string;
  status: 'SAVED' | 'APPLIED' | 'INTERVIEWING' | 'OFFER' | 'REJECTED' | 'ACCEPTED';
  notes?: string;
  createdAt: string;
};

export type AIHistory = {
  id: string;
  type: 'RESUME_ANALYSIS' | 'COVER_LETTER' | 'LINKEDIN_SUMMARY' | 'INTERVIEW' | 'CHAT' | 'SKILL_GAP' | 'ROADMAP';
  prompt: string;
  response: unknown;
  metadata?: unknown;
  createdAt: string;
};

export type InterviewQuestion = {
  question: string;
  idealSignals?: string[];
  difficulty?: string;
};

export type InterviewSet = {
  technical?: InterviewQuestion[];
  hr?: InterviewQuestion[];
  behavioral?: InterviewQuestion[];
};

export type RoadmapResult = {
  timeline?: string;
  topics?: string[];
  projects?: string[];
  resources?: string[];
  missingSkills?: string[];
  recommendations?: string[];
  priorityOrder?: string[];
};
