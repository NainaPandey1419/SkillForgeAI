import { JobStatus } from '@prisma/client';
import { z } from 'zod';

export const listJobsSchema = z.object({
  query: z.object({
    search: z.string().optional(),
    status: z.nativeEnum(JobStatus).optional(),
    page: z.coerce.number().int().positive().default(1),
    limit: z.coerce.number().int().min(1).max(50).default(12)
  })
});

export const createJobSchema = z.object({
  body: z.object({
    company: z.string().min(1),
    role: z.string().min(1),
    location: z.string().optional(),
    salaryRange: z.string().optional(),
    source: z.string().optional(),
    status: z.nativeEnum(JobStatus).default('SAVED'),
    notes: z.string().optional(),
    appliedAt: z.coerce.date().optional(),
    followUpAt: z.coerce.date().optional()
  })
});

export const updateJobSchema = createJobSchema.deepPartial().extend({
  params: z.object({ id: z.string().min(1) })
});
