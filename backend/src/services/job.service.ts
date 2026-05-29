import type { JobStatus, Prisma } from '@prisma/client';
import { prisma } from '../config/prisma.js';

export const jobService = {
  async list(userId: string, query: { search?: string; status?: JobStatus; page: number; limit: number }) {
    const where: Prisma.JobApplicationWhereInput = {
      userId,
      deletedAt: null,
      status: query.status,
      OR: query.search
        ? [{ company: { contains: query.search } }, { role: { contains: query.search } }, { notes: { contains: query.search } }]
        : undefined
    };
    const skip = (query.page - 1) * query.limit;
    const [items, total] = await Promise.all([
      prisma.jobApplication.findMany({ where, skip, take: query.limit, orderBy: { updatedAt: 'desc' } }),
      prisma.jobApplication.count({ where })
    ]);
    return { items, total, page: query.page, pages: Math.ceil(total / query.limit) };
  },

  create(userId: string, data: Prisma.JobApplicationUncheckedCreateInput) {
    return prisma.jobApplication.create({ data: { ...data, userId } });
  },

  update(userId: string, id: string, data: Prisma.JobApplicationUpdateInput) {
    return prisma.jobApplication.update({ where: { id, userId }, data });
  },

  remove(userId: string, id: string) {
    return prisma.jobApplication.update({ where: { id, userId }, data: { deletedAt: new Date() } });
  }
};
