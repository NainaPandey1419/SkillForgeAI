import { AppError } from '../utils/app-error.js';
import { asyncHandler } from '../utils/async-handler.js';
import { resumeService } from '../services/resume.service.js';

export const resumeController = {
  upload: asyncHandler(async (req, res) => {
    if (!req.file) throw new AppError(400, 'Resume PDF is required', 'FILE_REQUIRED');
    res.status(201).json(await resumeService.upload(req.user!.id, req.file));
  }),
  list: asyncHandler(async (req, res) => res.json(await resumeService.list(req.user!.id))),
  get: asyncHandler(async (req, res) => res.json(await resumeService.get(req.user!.id, String(req.params.id)))),
  analyze: asyncHandler(async (req, res) => res.status(201).json(await resumeService.analyze(req.user!.id, String(req.params.id))))
};
