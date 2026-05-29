import { z } from 'zod';

export const coverLetterSchema = z.object({
  body: z.object({
    resumeText: z.string().min(20),
    role: z.string().min(2),
    company: z.string().min(2)
  })
});

export const linkedinSchema = z.object({ body: z.object({ resumeText: z.string().min(20) }) });
export const chatSchema = z.object({ body: z.object({ message: z.string().min(2) }) });
export const interviewSchema = z.object({ body: z.object({ role: z.string().min(2), difficulty: z.string().default('medium') }) });
export const skillGapSchema = z.object({ body: z.object({ resumeSkills: z.array(z.string()).min(1), targetRole: z.string().min(2) }) });
export const roadmapSchema = z.object({ body: z.object({ currentSkills: z.array(z.string()).min(1), targetRole: z.string().min(2) }) });
