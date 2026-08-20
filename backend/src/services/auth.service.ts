import bcrypt from 'bcryptjs';
import crypto from 'node:crypto';
import { prisma } from '../config/prisma.js';
import { env } from '../config/env.js';
import { AppError } from '../utils/app-error.js';
import { createTokenPair, verifyRefreshToken } from '../utils/tokens.js';

const passwordResetOtps = new Map<string, { otpHash: string; expiresAt: number }>();

const issueTokens = async (user: Parameters<typeof publicUser>[0]) => {
  const tokens = createTokenPair({ sub: user.id, email: user.email, role: user.role });
  await prisma.user.update({ where: { id: user.id }, data: { refreshTokenHash: await bcrypt.hash(tokens.refreshToken, 12) } });
  return { user: publicUser(user), ...tokens };
};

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
    return issueTokens(user);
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

  return issueTokens(user);
},

  async googleAuth(idToken: string) {
    if (!env.GOOGLE_CLIENT_ID) throw new AppError(501, 'Google sign-in is not configured', 'GOOGLE_AUTH_NOT_CONFIGURED');
    const response = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(idToken)}`);
    if (!response.ok) throw new AppError(401, 'Google token is invalid', 'INVALID_GOOGLE_TOKEN');
    const profile = (await response.json()) as { aud?: string; sub?: string; email?: string; name?: string; picture?: string; email_verified?: string };
    if (profile.aud !== env.GOOGLE_CLIENT_ID || !profile.email || !profile.sub || profile.email_verified !== 'true') {
      throw new AppError(401, 'Google account could not be verified', 'INVALID_GOOGLE_TOKEN');
    }
    const existing = await prisma.user.findFirst({ where: { email: profile.email, deletedAt: null } });
    const user = existing
      ? await prisma.user.update({ where: { id: existing.id }, data: { googleId: profile.sub, avatarUrl: existing.avatarUrl ?? profile.picture ?? null } })
      : await prisma.user.create({
          data: {
            name: profile.name ?? profile.email.split('@')[0],
            email: profile.email,
            googleId: profile.sub,
            avatarUrl: profile.picture ?? null,
            passwordHash: await bcrypt.hash(crypto.randomUUID(), 12)
          }
        });
    return issueTokens(user);
  },

  async requestPasswordOtp(email: string) {
    const user = await prisma.user.findFirst({ where: { email, deletedAt: null } });
    const otp = String(crypto.randomInt(100000, 1000000));
    if (user) {
      passwordResetOtps.set(email.toLowerCase(), { otpHash: await bcrypt.hash(otp, 12), expiresAt: Date.now() + 10 * 60 * 1000 });
    }
    return {
      message: 'If the email exists, a reset OTP has been sent.',
      ...(env.NODE_ENV !== 'production' && user ? { devOtp: otp } : {})
    };
  },

  async resetPassword(email: string, otp: string, password: string) {
    const key = email.toLowerCase();
    const record = passwordResetOtps.get(key);
    if (!record || record.expiresAt < Date.now() || !(await bcrypt.compare(otp, record.otpHash))) {
      throw new AppError(400, 'OTP is invalid or expired', 'INVALID_OTP');
    }
    const user = await prisma.user.findFirst({ where: { email, deletedAt: null } });
    if (!user) throw new AppError(404, 'User not found', 'USER_NOT_FOUND');
    passwordResetOtps.delete(key);
    await prisma.user.update({ where: { id: user.id }, data: { passwordHash: await bcrypt.hash(password, 12), refreshTokenHash: null } });
    return { message: 'Password has been reset. Please sign in again.' };
  },

  async updatePassword(userId: string, currentPassword: string, newPassword: string) {
    const user = await prisma.user.findUniqueOrThrow({ where: { id: userId } });
    if (!(await bcrypt.compare(currentPassword, user.passwordHash))) {
      throw new AppError(401, 'Current password is incorrect', 'INVALID_CURRENT_PASSWORD');
    }
    await prisma.user.update({ where: { id: userId }, data: { passwordHash: await bcrypt.hash(newPassword, 12), refreshTokenHash: null } });
    return { message: 'Password updated. Please sign in again.' };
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
