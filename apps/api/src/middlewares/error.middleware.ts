import { Request, Response, NextFunction } from 'express';
import { logger } from './logger.middleware';

export const notFoundMiddleware = (req: Request, res: Response, _next: NextFunction) => {
  res.status(404).json({ error: 'Not Found', path: req.originalUrl });
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unused-vars
export const errorMiddleware = (err: any, req: Request, res: Response, _next: NextFunction) => {
  logger.error({ err, reqId: req.id }, 'Unhandled error');

  if (err.name === 'ZodError') {
    return res.status(400).json({ error: 'Validation Error', details: err.errors });
  }

  if (err.name === 'RateLimitError') {
    return res.status(429).json({
      error: 'GitHub Rate Limit Exceeded',
      retryAfter: err.resetTime ? Math.ceil((err.resetTime - Date.now()) / 1_000) : undefined,
      reqId: req.id,
    });
  }

  if (err.name === 'AuthError') {
    return res.status(401).json({
      error: 'GitHub Authentication Failed. Check your GITHUB_TOKEN.',
      reqId: req.id,
    });
  }

  if (err.name === 'CircuitBreakerOpenError') {
    return res.status(503).json({ error: 'GitHub API Temporarily Unavailable', reqId: req.id });
  }

  // UpstreamError covers two cases:
  //   - user not found → 404
  //   - upstream API failure → 502
  if (err.name === 'UpstreamError') {
    const isUserNotFound = /not found/i.test(err.message ?? '');
    return res.status(isUserNotFound ? 404 : 502).json({
      error: isUserNotFound ? err.message : 'GitHub API Unavailable',
      reqId: req.id,
    });
  }

  // AppError subclasses carry a statusCode (e.g. 429 from shared RateLimitError)
  if (typeof err.statusCode === 'number') {
    return res.status(err.statusCode).json({ error: err.message, reqId: req.id });
  }

  res.status(err.status ?? 500).json({
    error: err.message ?? 'Internal Server Error',
    reqId: req.id,
  });
};
