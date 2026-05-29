import { jobService } from '../services/job.service.js';
import { asyncHandler } from '../utils/async-handler.js';

export const jobController = {
  list: asyncHandler(async (req, res) => res.json(await jobService.list(req.user!.id, req.query as never))),
  create: asyncHandler(async (req, res) => res.status(201).json(await jobService.create(req.user!.id, req.body))),
  update: asyncHandler(async (req, res) => res.json(await jobService.update(req.user!.id, String(req.params.id), req.body))),
  remove: asyncHandler(async (req, res) => res.json(await jobService.remove(req.user!.id, String(req.params.id))))
};
