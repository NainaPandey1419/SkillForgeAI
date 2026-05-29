export const systemPrompt =
  'You are SkillForge AI, a senior career strategist and recruiter. Return concise, practical, valid JSON only when JSON is requested.';

export const resumeAnalysisPrompt = (resumeText: string) => `
Analyze this resume for ATS performance. Return JSON with:
atsScore number 0-100, missingKeywords string[], weakSections string[], suggestions string[],
improvedProjectDescriptions string[], improvedSummary string.

Resume:
${resumeText.slice(0, 18000)}
`;

export const coverLetterPrompt = (resume: string, role: string, company: string) => `
Write a polished, specific cover letter for ${role} at ${company}. Use this resume context:
${resume.slice(0, 12000)}
`;

export const linkedinPrompt = (resume: string) => `
Create a recruiter-friendly LinkedIn About summary from this resume. Keep it under 220 words:
${resume.slice(0, 12000)}
`;

export const interviewPrompt = (role: string, difficulty: string) => `
Generate JSON interview practice for a ${difficulty} ${role} interview with technical, hr, and behavioral arrays.
Each item should include question, idealSignals, and difficulty.
`;

export const skillGapPrompt = (resumeSkills: string[], targetRole: string) => `
Compare these skills against ${targetRole}: ${resumeSkills.join(', ')}.
Return JSON with missingSkills, recommendations, priorityOrder.
`;

export const roadmapPrompt = (targetRole: string, currentSkills: string[]) => `
Create JSON learning roadmap for becoming a ${targetRole}. Current skills: ${currentSkills.join(', ')}.
Return timeline, topics, projects, resources.
`;
