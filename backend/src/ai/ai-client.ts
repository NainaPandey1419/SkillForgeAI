import axios from 'axios';
import { AppError } from '../utils/app-error.js';

const OLLAMA_URL = 'http://localhost:11434/api/generate';

export const generateText = async (prompt: string) => {
  try {
    console.log("SENDING TO OLLAMA...");
    const response = await axios.post(OLLAMA_URL, {
      model: 'qwen3:4b',
      prompt,
      stream: false,
      options: {
      num_predict: 150,
      temperature: 0.1
    }
  },
  {
    timeout: 60000
    });
    console.timeEnd("OLLAMA");
console.log("OLLAMA HTTP RESPONSE RECEIVED");
    return response.data.response;
  } catch (error) {
    throw new AppError(
      503,
      `Ollama request failed: ${String(error)}`,
      'AI_PROVIDER_UNAVAILABLE'
    );
  }
};

export const parseJsonResponse = <T>(text: string): T => {
  if (!text.trim()) {
    throw new AppError(502, 'AI provider returned an empty response', 'AI_EMPTY_RESPONSE');
  }

  const cleaned = text
    .replace(/^```json\s*/i, '')
    .replace(/```$/i, '')
    .trim();

  try {
    return JSON.parse(cleaned) as T;
  } catch {
    const match = cleaned.match(/\{[\s\S]*\}/);

    if (match) {
      return JSON.parse(match[0]) as T;
    }

    throw new AppError(
      502,
      'AI provider returned malformed JSON',
      'AI_INVALID_JSON'
    );
  }
};