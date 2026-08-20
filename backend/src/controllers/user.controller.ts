import { prisma } from '../config/prisma.js';
import { asyncHandler } from '../utils/async-handler.js';

export const userController = {
  profile: asyncHandler(async (req, res) => {
    const user = await prisma.user.findUniqueOrThrow({
      where: { id: req.user!.id },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        avatarUrl: true,
        headline: true,
        location: true,
        phone: true,
        websiteUrl: true,
        linkedinUrl: true,
        githubUrl: true,
        portfolioUrl: true,
        bio: true,
        targetRole: true,
        yearsExperience: true,
        openToWork: true
      }
    });
    res.json(user);
  }),
  updateProfile: asyncHandler(async (req, res) => {
    const user = await prisma.user.update({
      where: { id: req.user!.id },
      data: {
        name: req.body.name,
        headline: req.body.headline,
        location: req.body.location,
        avatarUrl: req.body.avatarUrl,
        phone: req.body.phone,
        websiteUrl: req.body.websiteUrl,
        linkedinUrl: req.body.linkedinUrl,
        githubUrl: req.body.githubUrl,
        portfolioUrl: req.body.portfolioUrl,
        bio: req.body.bio,
        targetRole: req.body.targetRole,
        yearsExperience: req.body.yearsExperience,
        openToWork: req.body.openToWork
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        avatarUrl: true,
        headline: true,
        location: true,
        phone: true,
        websiteUrl: true,
        linkedinUrl: true,
        githubUrl: true,
        portfolioUrl: true,
        bio: true,
        targetRole: true,
        yearsExperience: true,
        openToWork: true
      }
    });
    res.json(user);
  }),
  uploadAvatar: asyncHandler(async (req, res) => {
    const file = req.file;
    if (!file) return res.status(400).json({ message: 'Profile photo is required' });
    const avatarUrl = `${req.protocol}://${req.get('host')}/${file.path.replace(/\\/g, '/')}`;
    const user = await prisma.user.update({
      where: { id: req.user!.id },
      data: { avatarUrl },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        avatarUrl: true,
        headline: true,
        location: true,
        phone: true,
        websiteUrl: true,
        linkedinUrl: true,
        githubUrl: true,
        portfolioUrl: true,
        bio: true,
        targetRole: true,
        yearsExperience: true,
        openToWork: true
      }
    });
    res.json(user);
  })
};
