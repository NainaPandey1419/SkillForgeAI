import { Router } from 'express';
import { aiController } from '../controllers/ai.controller.js';
import { requireAuth } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { chatSchema, coverLetterSchema, interviewSchema, linkedinSchema, roadmapSchema, skillGapSchema } from '../validators/ai.validator.js';

export const aiRoutes = Router();

aiRoutes.use(requireAuth);
aiRoutes.post('/cover-letter', validate(coverLetterSchema), aiController.coverLetter);
aiRoutes.post('/linkedin-summary', validate(linkedinSchema), aiController.linkedinSummary);
aiRoutes.post('/interview', validate(interviewSchema), aiController.interview);
aiRoutes.post('/chat', validate(chatSchema), aiController.chat);
aiRoutes.post('/skill-gap', validate(skillGapSchema), aiController.skillGap);
aiRoutes.post('/roadmap', validate(roadmapSchema), aiController.roadmap);
aiRoutes.get('/history', aiController.history);
