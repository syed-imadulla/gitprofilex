import { Request, Response, NextFunction } from 'express';
import { container } from '../di/container';
import { GithubStatsQuerySchema } from '@gitprofilex/plugin-github';
import { GenerateStatsCardUseCase } from '@gitprofilex/application';
import { LRUCache } from 'lru-cache';

/**
 * In-memory LRU SVG cache.
 *
 * max: 500 entries  — prevents unbounded memory growth (was previously a plain Map).
 * ttl: 2h in ms    — SVGs are stale after 2 hours.
 *
 * CACHE STAMPEDE PREVENTION:
 * We cache the Promise, not the resolved string. Concurrent requests for the
 * same key will await the same Promise instead of spawning N parallel GitHub
 * API calls (Thundering Herd problem).
 */
const svgCache = new LRUCache<string, Promise<string>>({
  max: 500,
  ttl: 2 * 60 * 60 * 1_000, // 2 hours in ms
  allowStale: false,
});

export class StatsController {
  static async getStats(req: Request, res: Response, next: NextFunction) {
    try {
      // 1. Validate query params
      const query = GithubStatsQuerySchema.parse(req.query);
      const cacheKey = JSON.stringify(query);

      // 2. Return cached promise (hit) or start new generation (miss)
      let svgPromise = svgCache.get(cacheKey);

      if (!svgPromise) {
        // Cache miss — start the use-case and store the Promise immediately.
        // Any concurrent request arriving before this resolves will get the
        // same Promise from cache instead of triggering a duplicate API call.
        const useCase = container.resolve(GenerateStatsCardUseCase);

        svgPromise = useCase.execute({
          username: query.username,
          countPrivate: query.count_private,
          showIcons: query.show_icons,
          theme: query.theme,
        });

        svgCache.set(cacheKey, svgPromise);

        // If the use-case rejects, remove the failed Promise from cache so
        // subsequent requests can retry instead of permanently failing.
        svgPromise = svgPromise.catch((err: unknown) => {
          svgCache.delete(cacheKey);
          return Promise.reject(err);
        });

        // Update the cache with the error-handling wrapper
        svgCache.set(cacheKey, svgPromise);
      }

      const svg = await svgPromise;

      // 3. Return SVG with appropriate caching headers
      res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
      res.setHeader(
        'Cache-Control',
        'public, max-age=7200, s-maxage=7200, stale-while-revalidate=86400'
      );
      res.status(200).send(svg);
    } catch (error) {
      next(error);
    }
  }
}
