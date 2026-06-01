import { AIHistoryType } from '@prisma/client';
import { prisma } from '../config/prisma.js';
import { generateText, parseJsonResponse } from '../ai/ai-client.js';
import {
  coverLetterPrompt,
  interviewPrompt,
  linkedinPrompt,
  resumeAnalysisPrompt,
  roadmapPrompt,
  skillGapPrompt
} from '../ai/prompts.js';

export type ResumeAnalysisPayload = {
  atsScore: number;
  missingKeywords: string[];
  weakSections: string[];
  suggestions: string[];
  improvedProjectDescriptions: string[];
  improvedSummary: string;
};

type InterviewPayload = {
  technical: { question: string; idealSignals: string[]; difficulty: string }[];
  hr: { question: string; idealSignals: string[]; difficulty: string }[];
  behavioral: { question: string; idealSignals: string[]; difficulty: string }[];
};

type SkillGapPayload = {
  missingSkills: string[];
  recommendations: string[];
  priorityOrder: string[];
};

type RoadmapPayload = {
  timeline: string;
  topics: string[];
  projects: string[];
  resources: string[];
};

const saveHistory = (userId: string, type: AIHistoryType, prompt: string, response: unknown, metadata?: unknown) =>
  prisma.aIHistory.create({ data: { userId, type, prompt, response: response as object, metadata: metadata as object } });

export const aiService = {
  async analyzeResume(userId: string, resumeText: string) {
    const prompt = resumeAnalysisPrompt(resumeText);
    console.log('CALLING OLLAMA...');
    const text = await generateText(prompt);
    console.log('OLLAMA RESPONDED');
    const response = parseJsonResponse<ResumeAnalysisPayload>(text);
    await saveHistory(userId, 'RESUME_ANALYSIS', prompt, response);
    return response;
  },

  async coverLetter(userId: string, resume: string, role: string, company: string) {
    const prompt = coverLetterPrompt(resume, role, company);
    const text = await generateText(prompt);
    const response = { content: text };
    await saveHistory(userId, 'COVER_LETTER', prompt, response, { role, company });
    return response;
  },

  async linkedinSummary(userId: string, resume: string) {
    const prompt = linkedinPrompt(resume);
    const text = await generateText(prompt);
    const response = { content: text };
    await saveHistory(userId, 'LINKEDIN_SUMMARY', prompt, response);
    return response;
  },

  async interview(userId: string, role: string, difficulty: string) {
    const prompt = interviewPrompt(role, difficulty);
    const text = await generateText(prompt);
    const response = parseJsonResponse<InterviewPayload>(text);
    await prisma.interviewSession.create({ data: { userId, role, difficulty, questions: response as object } });
    await saveHistory(userId, 'INTERVIEW', prompt, response, { role, difficulty });
    return response;
  },

  async chat(userId: string, message: string) {
    const prompt = `Answer as a career copilot with practical next steps:\n${message}`;
    const content = await generateText(prompt);
    const response = { role: 'assistant', content };
    await saveHistory(userId, 'CHAT', prompt, response);
    return response;
  },

  async skillGap(userId: string, resumeSkills: string[], targetRole: string) {
    const prompt = skillGapPrompt(resumeSkills, targetRole);
    const text = await generateText(prompt);
    const response = parseJsonResponse<SkillGapPayload>(text);
    await prisma.skillGap.create({
      data: { userId, targetRole, resumeSkills, missingSkills: response.missingSkills, recommendations: response.recommendations, priorityOrder: response.priorityOrder }
    });
    await saveHistory(userId, 'SKILL_GAP', prompt, response, { targetRole });
    return response;
  },

  async roadmap(userId: string, targetRole: string, currentSkills: string[]) {
    const prompt = roadmapPrompt(targetRole, currentSkills);
    const text = await generateText(prompt);
    const response = parseJsonResponse<RoadmapPayload>(text);
    const roadmap = await prisma.roadmap.create({
      data: { userId, targetRole, currentSkills, timeline: response.timeline, topics: response.topics, projects: response.projects, resources: response.resources }
    });
    await saveHistory(userId, 'ROADMAP', prompt, response, { roadmapId: roadmap.id });
    return response;
  }
};
