import bcrypt from 'bcryptjs';
import { prisma } from '../config/prisma.js';
import { AppError } from '../utils/app-error.js';
import { createTokenPair, verifyRefreshToken } from '../utils/tokens.js';

const publicUser = (user: {
  id: string;
  name: string;
  email: string;
  role: string;
  avatarUrl: string | null;
  headline: string | null;
  location: string | null;
  phone: string | null;
  websiteUrl: string | null;
  linkedinUrl: string | null;
  githubUrl: string | null;
  portfolioUrl: string | null;
  bio: string | null;
  targetRole: string | null;
  yearsExperience: number | null;
  openToWork: boolean;
}) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
  avatarUrl: user.avatarUrl,
  headline: user.headline,
  location: user.location,
  phone: user.phone,
  websiteUrl: user.websiteUrl,
  linkedinUrl: user.linkedinUrl,
  githubUrl: user.githubUrl,
  portfolioUrl: user.portfolioUrl,
  bio: user.bio,
  targetRole: user.targetRole,
  yearsExperience: user.yearsExperience,
  openToWork: user.openToWork
});

export const authService = {
  async register(name: string, email: string, password: string) {
    const existing = await prisma.user.findFirst({ where: { email, deletedAt: null } });
    if (existing) throw new AppError(409, 'Email is already registered', 'EMAIL_EXISTS');
    const passwordHash = await bcrypt.hash(password, 12);
    const user = await prisma.user.create({ data: { name, email, passwordHash } });
    const tokens = createTokenPair({ sub: user.id, email: user.email, role: user.role });
    await prisma.user.update({ where: { id: user.id }, data: { refreshTokenHash: await bcrypt.hash(tokens.refreshToken, 12) } });
    return { user: publicUser(user), ...tokens };
  },

  async login(email: string, password: string) {
  const user = await prisma.user.findFirst({
    where: { email, deletedAt: null }
  });

  if (!user) {
    throw new AppError(401, "Invalid email or password", "INVALID_CREDENTIALS");
  }

  const match = await bcrypt.compare(password, user.passwordHash);

  if (!match) {
    throw new AppError(401, "Invalid email or password", "INVALID_CREDENTIALS");
  }

  const tokens = createTokenPair({
    sub: user.id,
    email: user.email,
    role: user.role
  });

  await prisma.user.update({
    where: { id: user.id },
    data: {
      refreshTokenHash: await bcrypt.hash(tokens.refreshToken, 12)
    }
  });

  return { user: publicUser(user), ...tokens };
},

  async refresh(refreshToken: string) {
    const payload = verifyRefreshToken(refreshToken);
    const user = await prisma.user.findFirst({ where: { id: payload.sub, deletedAt: null } });
    if (!user?.refreshTokenHash || !(await bcrypt.compare(refreshToken, user.refreshTokenHash))) {
      throw new AppError(401, 'Refresh token is invalid', 'INVALID_REFRESH_TOKEN');
    }
    const tokens = createTokenPair({ sub: user.id, email: user.email, role: user.role });
    await prisma.user.update({ where: { id: user.id }, data: { refreshTokenHash: await bcrypt.hash(tokens.refreshToken, 12) } });
    return { user: publicUser(user), ...tokens };
  },

  async me(userId: string) {
    const user = await prisma.user.findUniqueOrThrow({ where: { id: userId } });
    return publicUser(user);
  },

  async logout(userId: string) {
    await prisma.user.update({ where: { id: userId }, data: { refreshTokenHash: null } });
  }
};
