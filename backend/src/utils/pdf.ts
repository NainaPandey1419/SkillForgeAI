import fs from 'node:fs/promises';
import pdfParse from 'pdf-parse';

export const extractPdfText = async (path: string) => {
  const buffer = await fs.readFile(path);
  const result = await pdfParse(buffer);
  return result.text.replace(/\s+/g, ' ').trim();
};
