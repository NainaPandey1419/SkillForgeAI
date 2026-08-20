import express from 'express';
import morgan from 'morgan';
import fs from 'node:fs';
import { env } from './config/env.js';
import { applySecurity } from './middleware/security.middleware.js';
import { errorHandler, notFound } from './middleware/error.middleware.js';
import { apiRoutes } from './routes/index.js';

fs.mkdirSync(env.UPLOAD_DIR, { recursive: true });

export const app = express();

applySecurity(app);
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan(env.NODE_ENV === 'production' ? 'combined' : 'dev'));
app.use('/uploads', express.static(env.UPLOAD_DIR));

app.get('/health', (_req, res) => res.json({ status: 'ok', service: 'skillforge-api' }));
app.use('/api/v1', apiRoutes);
app.use(notFound);
app.use(errorHandler);
