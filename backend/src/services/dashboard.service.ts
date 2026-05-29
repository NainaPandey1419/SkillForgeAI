import { prisma } from '../config/prisma.js';

export const dashboardService = {
  async get(userId: string) {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
    sevenDaysAgo.setHours(0, 0, 0, 0);

    const [resumes, jobs, history, roadmaps, recentActivity] = await Promise.all([
      prisma.resume.count({ where: { userId, deletedAt: null } }),
      prisma.jobApplication.findMany({ where: { userId, deletedAt: null } }),
      prisma.aIHistory.count({ where: { userId, deletedAt: null } }),
      prisma.roadmap.count({ where: { userId, deletedAt: null } }),
      prisma.aIHistory.findMany({
        where: { userId, deletedAt: null, createdAt: { gte: sevenDaysAgo } },
        select: { createdAt: true }
      })
    ]);

    const statusCounts = jobs.reduce<Record<string, number>>((acc, job) => {
      acc[job.status] = (acc[job.status] ?? 0) + 1;
      return acc;
    }, {});

    return {
      stats: {
        resumes,
        applications: jobs.length,
        aiGenerations: history,
        roadmaps
      },
      pipeline: Object.entries(statusCounts).map(([status, count]) => ({ status, count })),
      weeklyActivity: Array.from({ length: 7 }).map((_, index) => {
        const day = new Date(sevenDaysAgo);
        day.setDate(sevenDaysAgo.getDate() + index);
        const key = day.toISOString().slice(0, 10);
        return {
          day: day.toLocaleDateString('en-US', { weekday: 'short' }),
          value: recentActivity.filter((item) => item.createdAt.toISOString().slice(0, 10) === key).length
        };
      })
    };
  }
};
