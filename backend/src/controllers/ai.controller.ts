import { prisma } from '../config/prisma.js';
import { aiService } from '../services/ai.service.js';
import { asyncHandler } from '../utils/async-handler.js';

export const aiController = {
  coverLetter: asyncHandler(async (req, res) => res.json(await aiService.coverLetter(req.user!.id, req.body.resumeText, req.body.role, req.body.company))),
  linkedinSummary: asyncHandler(async (req, res) => res.json(await aiService.linkedinSummary(req.user!.id, req.body.resumeText))),
  interview: asyncHandler(async (req, res) => res.json(await aiService.interview(req.user!.id, req.body.role, req.body.difficulty))),
  chat: asyncHandler(async (req, res) => res.json(await aiService.chat(req.user!.id, req.body.message))),
  skillGap: asyncHandler(async (req, res) => res.json(await aiService.skillGap(req.user!.id, req.body.resumeSkills, req.body.targetRole))),
  roadmap: asyncHandler(async (req, res) => res.json(await aiService.roadmap(req.user!.id, req.body.targetRole, req.body.currentSkills))),
  history: asyncHandler(async (req, res) => {
    const items = await prisma.aIHistory.findMany({ where: { userId: req.user!.id, deletedAt: null }, orderBy: { createdAt: 'desc' }, take: 50 });
    res.json(items);
  })
};
