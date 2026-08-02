import { inject, injectable } from 'tsyringe';
import { GITHUB_REPOSITORY_TOKEN } from '@gitprofilex/github-sdk';
import type { GithubRepository } from '@gitprofilex/github-sdk';
import { GithubUser, GithubRepo } from '@gitprofilex/shared';
import { Provider } from '@gitprofilex/core';

@injectable()
export class GithubProvider implements Provider<GithubUser> {
  constructor(
    @inject(GITHUB_REPOSITORY_TOKEN) private githubRepo: GithubRepository
  ) {}

  async fetchData(username: string): Promise<GithubUser> {
    return this.githubRepo.getUser(username);
  }

  async fetchRepositories(username: string): Promise<GithubRepo[]> {
    return this.githubRepo.getRepositories(username);
  }
}
