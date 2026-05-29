import OpenAI from 'openai';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { env } from '../config/env.js';
import { logger } from '../config/logger.js';
import { systemPrompt } from './prompts.js';
import { AppError } from '../utils/app-error.js';

const openai = env.OPENAI_API_KEY ? new OpenAI({ apiKey: env.OPENAI_API_KEY }) : null;
const gemini = env.GEMINI_API_KEY ? new GoogleGenerativeAI(env.GEMINI_API_KEY) : null;
console.log('Gemini Key Loaded:', !!env.GEMINI_API_KEY);

export const generateText = async (prompt: string) => {
  if (openai) {
    try {
      const response = await openai.responses.create({
        model: env.OPENAI_MODEL,
        input: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: prompt }
        ]
      });
      return response.output_text;
    } catch (error) {
      logger.warn('OpenAI request failed, trying fallback provider if configured', { error: String(error) });
    }
  }

  if (gemini) {
    try {
      const model = gemini.getGenerativeModel({ model: env.GEMINI_MODEL });
      const response = await model.generateContent(`${systemPrompt}\n\n${prompt}`);
      return response.response.text();
    } catch (error) {
      logger.error('Gemini request failed', { error: String(error) });
    }
  }

  throw new AppError(
    503,
    'AI provider is not configured or all configured providers failed. Set OPENAI_API_KEY or GEMINI_API_KEY on the backend.',
    'AI_PROVIDER_UNAVAILABLE'
  );
};

export const parseJsonResponse = <T>(text: string): T => {
  if (!text.trim()) {
    throw new AppError(502, 'AI provider returned an empty response', 'AI_EMPTY_RESPONSE');
  }
  const cleaned = text.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
  try {
    return JSON.parse(cleaned) as T;
  } catch {
    const match = cleaned.match(/\{[\s\S]*\}/);
    if (match) return JSON.parse(match[0]) as T;
    throw new AppError(502, 'AI provider returned malformed JSON', 'AI_INVALID_JSON');
  }
};
