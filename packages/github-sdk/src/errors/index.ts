export class GithubSdkError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'GithubSdkError';
  }
}

export class RateLimitError extends GithubSdkError {
  constructor(public resetTime: number, message = 'Rate limit exceeded') {
    super(message);
    this.name = 'RateLimitError';
  }
}

export class AuthError extends GithubSdkError {
  constructor(message = 'Authentication failed') {
    super(message);
    this.name = 'AuthError';
  }
}

export class UpstreamError extends GithubSdkError {
  constructor(message = 'Upstream GitHub API error') {
    super(message);
    this.name = 'UpstreamError';
  }
}

export class CircuitBreakerOpenError extends GithubSdkError {
  constructor(message = 'Circuit breaker is open') {
    super(message);
    this.name = 'CircuitBreakerOpenError';
  }
}

export class TimeoutError extends GithubSdkError {
  constructor(message = 'Request timed out') {
    super(message);
    this.name = 'TimeoutError';
  }
}
