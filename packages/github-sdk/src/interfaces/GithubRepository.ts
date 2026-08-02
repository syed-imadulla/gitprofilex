import { GithubUser, GithubRepo } from '@gitprofilex/shared';

/**
 * Repository interface for GitHub data access.
 * Satisfies the Dependency Inversion Principle — consumers depend on this
 * abstraction, not on GithubRepositoryImpl.
 */
export interface GithubRepository {
  getUser(login: string): Promise<GithubUser>;
  getRepositories(login: string): Promise<GithubRepo[]>;
}

export const GITHUB_REPOSITORY_TOKEN = Symbol('GithubRepository');
