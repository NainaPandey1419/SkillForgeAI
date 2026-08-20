import { Router } from 'express';
import { authController } from '../controllers/auth.controller.js';
import { requireAuth } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { googleAuthSchema, loginSchema, refreshSchema, registerSchema, requestPasswordOtpSchema, resetPasswordSchema, updatePasswordSchema } from '../validators/auth.validator.js';

export const authRoutes = Router();

authRoutes.post('/register', validate(registerSchema), authController.register);
authRoutes.post('/login', validate(loginSchema), authController.login);
authRoutes.post('/google', validate(googleAuthSchema), authController.google);
authRoutes.post('/password/otp', validate(requestPasswordOtpSchema), authController.requestPasswordOtp);
authRoutes.post('/password/reset', validate(resetPasswordSchema), authController.resetPassword);
authRoutes.post('/refresh', validate(refreshSchema), authController.refresh);
authRoutes.get('/me', requireAuth, authController.me);
authRoutes.patch('/password', requireAuth, validate(updatePasswordSchema), authController.updatePassword);
authRoutes.post('/logout', requireAuth, authController.logout);
