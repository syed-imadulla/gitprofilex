import { Middleware, NextFunction } from './RequestPipeline';
import { RequestContext } from '../context/RequestContext';
import { TokenPool } from '../tokens/TokenPool';
import { RateLimitError, CircuitBreakerOpenError, UpstreamError, TimeoutError } from '../errors';

export class AuthenticationMiddleware implements Middleware {
  constructor(private tokenPool: TokenPool) {}
  async handle(ctx: RequestContext, next: NextFunction): Promise<Response> {
    const token = await this.tokenPool.getToken();
    ctx.token = token;
    ctx.headers['Authorization'] = `Bearer ${token}`;
    return next(ctx);
  }
}

export class RetryMiddleware implements Middleware {
  constructor(private maxRetries: number = 3) {}
  async handle(ctx: RequestContext, next: NextFunction): Promise<Response> {
    for (let attempt = 1; attempt <= this.maxRetries; attempt++) {
      ctx.attempt = attempt;
      try {
        return await next(ctx);
      } catch (error) {
        if (attempt === this.maxRetries || error instanceof RateLimitError) throw error;
        const backoff = Math.pow(2, attempt) * 100;
        await new Promise(r => setTimeout(r, backoff));
      }
    }
    throw new UpstreamError('Max retries exceeded');
  }
}

export class RateLimitMiddleware implements Middleware {
  async handle(ctx: RequestContext, next: NextFunction): Promise<Response> {
    const res = await next(ctx);
    const remaining = res.headers.get('x-ratelimit-remaining');
    const reset = res.headers.get('x-ratelimit-reset');
    
    if (res.status === 403 && remaining === '0') {
      throw new RateLimitError(Number(reset) * 1000);
    }
    return res;
  }
}

export class CircuitBreakerMiddleware implements Middleware {
  private failures = 0;
  private state: 'CLOSED' | 'OPEN' | 'HALF_OPEN' = 'CLOSED';
  
  async handle(ctx: RequestContext, next: NextFunction): Promise<Response> {
    if (this.state === 'OPEN') throw new CircuitBreakerOpenError();
    try {
      const res = await next(ctx);
      if (!res.ok && res.status >= 500) throw new UpstreamError();
      this.failures = 0;
      this.state = 'CLOSED';
      return res;
    } catch (e) {
      if (e instanceof UpstreamError) this.failures++;
      if (this.failures >= 5) this.state = 'OPEN';
      throw e;
    }
  }
}

export class TimeoutMiddleware implements Middleware {
  constructor(private timeoutMs: number = 15000) {}
  
  async handle(ctx: RequestContext, next: NextFunction): Promise<Response> {
    const timeoutPromise = new Promise<never>((_, reject) => {
      setTimeout(() => reject(new TimeoutError(`Pipeline timed out after ${this.timeoutMs}ms`)), this.timeoutMs);
    });
    
    return Promise.race([
      next(ctx),
      timeoutPromise
    ]);
  }
}
