import { z } from 'zod';

export const GithubStatsQuerySchema = z.object({
  username: z
    .string()
    .min(1, 'Username is required')
    .max(39, 'GitHub usernames cannot exceed 39 characters')
    .regex(/^[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?$/, 'Invalid GitHub username format'),
  hide: z.string().optional().transform(val => val ? val.split(',') : []),
  show_icons: z.string().optional().transform(val => val === 'true'),
  count_private: z.string().optional().transform(val => val === 'true'),
  theme: z.string().optional().default('default')
});

export type GithubStatsQuery = z.infer<typeof GithubStatsQuerySchema>;
