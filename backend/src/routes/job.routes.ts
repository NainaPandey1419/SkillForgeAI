import { Router } from 'express';
import { jobController } from '../controllers/job.controller.js';
import { requireAuth } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { createJobSchema, listJobsSchema, updateJobSchema } from '../validators/job.validator.js';

export const jobRoutes = Router();

jobRoutes.use(requireAuth);
jobRoutes.get('/', validate(listJobsSchema), jobController.list);
jobRoutes.post('/', validate(createJobSchema), jobController.create);
jobRoutes.patch('/:id', validate(updateJobSchema), jobController.update);
jobRoutes.delete('/:id', jobController.remove);
