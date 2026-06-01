import fs from 'node:fs/promises';
import { prisma } from '../config/prisma.js';
import { cloudinary, isCloudinaryConfigured } from '../config/cloudinary.js';
import { extractPdfText } from '../utils/pdf.js';
import { aiService } from './ai.service.js';

export const resumeService = {
  async upload(userId: string, file: Express.Multer.File) {
    const extractedText = await extractPdfText(file.path);
    let fileUrl = file.path;
    let publicId: string | undefined;

    if (isCloudinaryConfigured) {
      const uploaded = await cloudinary.uploader.upload(file.path, { folder: 'skillforge/resumes', resource_type: 'raw' });
      fileUrl = uploaded.secure_url;
      publicId = uploaded.public_id;
      await fs.unlink(file.path).catch(() => undefined);
    }

    return prisma.resume.create({
      data: {
        userId,
        title: file.originalname.replace(/\.pdf$/i, ''),
        fileName: file.originalname,
        fileUrl,
        publicId,
        mimeType: file.mimetype,
        size: file.size,
        extractedText
      }
    });
  },

  list(userId: string) {
    return prisma.resume.findMany({ where: { userId, deletedAt: null }, include: { analyses: { orderBy: { createdAt: 'desc' }, take: 1 } }, orderBy: { createdAt: 'desc' } });
  },

  get(userId: string, id: string) {
    return prisma.resume.findFirstOrThrow({ where: { id, userId, deletedAt: null }, include: { analyses: { orderBy: { createdAt: 'desc' } } } });
  },

  async analyze(userId: string, id: string) {
  console.log('STARTING RESUME ANALYSIS');

  const resume = await this.get(userId, id);

  console.log(
    'RESUME TEXT LENGTH:',
    resume.extractedText?.length
  );

  const result = await aiService.analyzeResume(
    userId,
    resume.extractedText ?? ''
  );

  console.log('AI ANALYSIS COMPLETE');
    const analysis = await prisma.resumeAnalysis.create({
      data: {
        resumeId: id,
        atsScore: result.atsScore,
        missingKeywords: result.missingKeywords,
        weakSections: result.weakSections,
        suggestions: result.suggestions,
        improvedProjectDescriptions: result.improvedProjectDescriptions,
        improvedSummary: result.improvedSummary,
        rawResponse: result
      }
    });
    await prisma.resume.update({ where: { id }, data: { status: 'ANALYZED' } });
    return analysis;
  }
};
