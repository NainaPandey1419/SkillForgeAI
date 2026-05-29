import { Router } from 'express';
import { adminRoutes } from './admin.routes.js';
import { aiRoutes } from './ai.routes.js';
import { authRoutes } from './auth.routes.js';
import { dashboardRoutes } from './dashboard.routes.js';
import { jobRoutes } from './job.routes.js';
import { resumeRoutes } from './resume.routes.js';
import { userRoutes } from './user.routes.js';

export const apiRoutes = Router();

apiRoutes.use('/auth', authRoutes);
apiRoutes.use('/resumes', resumeRoutes);
apiRoutes.use('/ai', aiRoutes);
apiRoutes.use('/jobs', jobRoutes);
apiRoutes.use('/users', userRoutes);
apiRoutes.use('/dashboard', dashboardRoutes);
apiRoutes.use('/admin', adminRoutes);
