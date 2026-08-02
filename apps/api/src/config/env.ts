import { z } from 'zod';

const envSchema = z.object({
  PORT: z.string().optional().default('3000'),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  GITHUB_TOKENS: z.string().optional(),
});

export const env = envSchema.parse(process.env);
