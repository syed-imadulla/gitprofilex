import { RequestPipeline } from '../middleware/RequestPipeline';
import { RequestContext } from '../context/RequestContext';
import { RateLimitError, AuthError, UpstreamError, TimeoutError } from '../errors';
import { randomUUID } from 'crypto';
import { injectable, inject } from 'tsyringe';

@injectable()
export class GraphQLClient {
  constructor(@inject(RequestPipeline) private pipeline: RequestPipeline) {}

  async query<T>(queryStr: string, variables?: Record<string, unknown>): Promise<T> {
    const context: RequestContext = {
      id: randomUUID(),
      url: 'https://api.github.com/graphql',
      method: 'POST',
      // Authorization header is injected by AuthenticationMiddleware in the pipeline.
      // Do NOT read process.env here — that bypasses token pool rotation.
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: queryStr, variables }),
      startTime: Date.now(),
      attempt: 1,
    };

    const finalHandler = async (ctx: RequestContext): Promise<Response> => {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 10_000);
      try {
        const res = await fetch(ctx.url, {
          method: ctx.method,
          headers: ctx.headers,
          body: ctx.body,
          signal: controller.signal as any,
        });
        return res;
      } catch (err: any) {
        if (err.name === 'AbortError') {
          throw new TimeoutError(`GraphQL API request timed out after 10000ms`);
        }
        throw err;
      } finally {
        clearTimeout(timeout);
      }
    };

    const response = await this.pipeline.execute(context, finalHandler);

    if (!response.ok) {
      // Parse the body once so we can surface a descriptive error — not a generic 500.
      let bodyMessage: string | undefined;
      try {
        const body = await response.json() as Record<string, unknown>;
        bodyMessage = typeof body.message === 'string' ? body.message : undefined;
      } catch {
        // ignore parse failures; we still need to throw a typed error
      }

      if (response.status === 429 || response.status === 403) {
        const resetAt = response.headers.get('x-ratelimit-reset');
        throw new RateLimitError(
          resetAt ? Number(resetAt) * 1000 : Date.now() + 60_000,
          `GitHub rate limit hit (HTTP ${response.status})`
        );
      }

      if (response.status === 401) {
        throw new AuthError(`GitHub authentication failed: ${bodyMessage ?? 'invalid token'}`);
      }

      throw new UpstreamError(
        `GitHub GraphQL API error ${response.status}: ${bodyMessage ?? response.statusText}`
      );
    }

    const data = await response.json();
    return data as T;
  }
}
