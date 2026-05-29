import { prisma } from '../config/prisma.js';
import { asyncHandler } from '../utils/async-handler.js';

export const adminController = {
  analytics: asyncHandler(async (_req, res) => {
    const [users, resumes, aiEvents, jobs, acceptedJobs] = await Promise.all([
      prisma.user.count({ where: { deletedAt: null } }),
      prisma.resume.count({ where: { deletedAt: null } }),
      prisma.aIHistory.count({ where: { deletedAt: null } }),
      prisma.jobApplication.count({ where: { deletedAt: null } }),
      prisma.jobApplication.count({ where: { deletedAt: null, status: 'ACCEPTED' } })
    ]);
    res.json({ users, resumes, aiEvents, jobs, acceptedJobs, conversionRate: jobs ? Number(((acceptedJobs / jobs) * 100).toFixed(1)) : 0 });
  })
};
