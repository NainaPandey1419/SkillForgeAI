import { Router } from 'express';
import { resumeController } from '../controllers/resume.controller.js';
import { requireAuth } from '../middleware/auth.middleware.js';
import { uploadResume } from '../middleware/upload.middleware.js';

export const resumeRoutes = Router();

resumeRoutes.use(requireAuth);
resumeRoutes.post('/upload', uploadResume.single('resume'), resumeController.upload);
resumeRoutes.get('/', resumeController.list);
resumeRoutes.get('/:id', resumeController.get);
resumeRoutes.post('/:id/analyze', resumeController.analyze);
