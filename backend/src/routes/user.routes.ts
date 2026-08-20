import { Router } from 'express';
import { z } from 'zod';
import { userController } from '../controllers/user.controller.js';
import { requireAuth } from '../middleware/auth.middleware.js';
import { uploadAvatar } from '../middleware/upload.middleware.js';
import { validate } from '../middleware/validate.middleware.js';

export const userRoutes = Router();

const emptyToNull = (value: unknown) => (value === '' ? null : value);
const optionalText = (max: number) => z.preprocess(emptyToNull, z.string().max(max).nullable().optional());
const optionalUrl = z.preprocess(emptyToNull, z.string().url().nullable().optional());

const updateProfileSchema = z.object({
  body: z.object({
    name: z.string().min(2).optional(),
    headline: optionalText(160),
    location: optionalText(120),
    avatarUrl: optionalUrl,
    phone: optionalText(40),
    websiteUrl: optionalUrl,
    linkedinUrl: optionalUrl,
    githubUrl: optionalUrl,
    portfolioUrl: optionalUrl,
    bio: optionalText(1200),
    targetRole: optionalText(120),
    yearsExperience: z.coerce.number().int().min(0).max(60).optional().nullable(),
    openToWork: z.boolean().optional()
  })
});

userRoutes.use(requireAuth);
userRoutes.get('/profile', userController.profile);
userRoutes.patch('/profile', validate(updateProfileSchema), userController.updateProfile);
userRoutes.post('/profile/avatar', uploadAvatar.single('avatar'), userController.uploadAvatar);
