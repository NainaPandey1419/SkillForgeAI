import { Router } from 'express';
import { UserRole } from '@prisma/client';
import { adminController } from '../controllers/admin.controller.js';
import { requireAuth, requireRole } from '../middleware/auth.middleware.js';

export const adminRoutes = Router();

adminRoutes.get('/analytics', requireAuth, requireRole(UserRole.ADMIN), adminController.analytics);
