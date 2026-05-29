import { dashboardService } from '../services/dashboard.service.js';
import { asyncHandler } from '../utils/async-handler.js';

export const dashboardController = {
  get: asyncHandler(async (req, res) => res.json(await dashboardService.get(req.user!.id)))
};
