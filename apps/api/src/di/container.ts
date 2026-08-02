import 'reflect-metadata';
import { container } from 'tsyringe';
import {
  GithubRepositoryImpl,
  MockGithubRepository,
  GITHUB_REPOSITORY_TOKEN,
  GraphQLClient,
  RestClient,
  RequestPipeline,
  AuthenticationMiddleware,
  RetryMiddleware,
  RateLimitMiddleware,
  CircuitBreakerMiddleware,
  TimeoutMiddleware,
} from '@gitprofilex/github-sdk';
import type { TokenPool } from '@gitprofilex/github-sdk';
import { GithubAggregator, GithubTransformer } from '@gitprofilex/plugin-github';
import { GenerateStatsCardUseCase } from '@gitprofilex/application';

// ─── Minimal in-process token pool ───────────────────────────────────────────
// A proper token pool with rotation lives in TokenPoolManager (v0.2 TECH_DEBT).
// This implementation reads a single GITHUB_TOKEN from the environment.
const tokens = process.env.MOCK_GITHUB === 'true'
  ? ['mock_token_bypass']
  : process.env.GITHUB_TOKEN
    ? process.env.GITHUB_TOKEN.split(',').map((t) => t.trim()).filter(Boolean)
    : [];

const simpleTokenPool: TokenPool = {
  async getToken(): Promise<string> {
    if (tokens.length === 0) {
      throw new Error(
        'GITHUB_TOKEN environment variable is not set. ' +
          'Set it to a valid GitHub personal access token.'
      );
    }
    // Round-robin across multiple tokens if provided
    const token = tokens.shift()!;
    tokens.push(token);
    return token;
  },
  reportExhaustion(_token: string, _resetTime: number): void {
    // No-op in single-token mode; full rotation is in TokenPoolManager (v0.2)
  },
};

// ─── Request pipeline ─────────────────────────────────────────────────────────
const pipeline = new RequestPipeline();
pipeline.use(new TimeoutMiddleware(15000));
pipeline.use(new AuthenticationMiddleware(simpleTokenPool));
pipeline.use(new CircuitBreakerMiddleware());
pipeline.use(new RateLimitMiddleware());
pipeline.use(new RetryMiddleware(3));

// ─── Container registrations ──────────────────────────────────────────────────
container.registerInstance(RequestPipeline, pipeline);

// Singletons — tsyringe resolves constructor deps automatically
container.registerSingleton(GraphQLClient, GraphQLClient);
container.registerSingleton(RestClient, RestClient);

// Repository bound to its interface token (Dependency Inversion Principle)
if (process.env.MOCK_GITHUB === 'true') {
  container.register(GITHUB_REPOSITORY_TOKEN, { useClass: MockGithubRepository });
} else {
  container.register(GITHUB_REPOSITORY_TOKEN, { useClass: GithubRepositoryImpl });
}

// Plugin & Application layers
container.registerSingleton(GithubAggregator, GithubAggregator);
container.registerSingleton(GithubTransformer, GithubTransformer);
container.registerSingleton(GenerateStatsCardUseCase, GenerateStatsCardUseCase);

export { container };
