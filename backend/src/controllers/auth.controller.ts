import { authService } from '../services/auth.service.js';
import { asyncHandler } from '../utils/async-handler.js';

export const authController = {
  register: asyncHandler(async (req, res) => res.status(201).json(await authService.register(req.body.name, req.body.email, req.body.password))),
  login: asyncHandler(async (req, res) => res.json(await authService.login(req.body.email, req.body.password))),
  refresh: asyncHandler(async (req, res) => res.json(await authService.refresh(req.body.refreshToken))),
  me: asyncHandler(async (req, res) => res.json(await authService.me(req.user!.id))),
  logout: asyncHandler(async (req, res) => {
    await authService.logout(req.user!.id);
    res.status(204).send();
  })
};
