import { z } from 'zod';

const envSchema = z.object({
  PORT: z.string().optional(),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  // TODO: Add other env variables
});

// TODO: Parse and export env
export const env = { PORT: 3000 };
