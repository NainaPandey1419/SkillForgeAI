import type { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';
import { Prisma } from '@prisma/client';
import { AppError } from '../utils/app-error.js';
import { isProduction } from '../config/env.js';
import { logger } from '../config/logger.js';

export const notFound = (req: Request, _res: Response, next: NextFunction) => {
  next(new AppError(404, `Route ${req.originalUrl} not found`, 'NOT_FOUND'));
};

export const errorHandler = (error: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (error instanceof ZodError) {
    return res.status(422).json({ message: 'Validation failed', code: 'VALIDATION_ERROR', issues: error.flatten() });
  }

  if (error instanceof Prisma.PrismaClientKnownRequestError) {
  console.error(error);

  return res.status(409).json({
    message: error.message,
    code: error.code,
    meta: error.meta,
  });
}

  if (error instanceof AppError) {
    return res.status(error.statusCode).json({ message: error.message, code: error.code, details: error.details });
  }

  console.error(error);
logger.error('Unhandled error', { error });
  return res.status(500).json({
    message: 'Internal server error',
    code: 'INTERNAL_SERVER_ERROR',
    details: isProduction ? undefined : String(error)
  });
};
