import { GithubUser, GithubRepo } from '@gitprofilex/shared';
import { GithubRepository } from '../interfaces/GithubRepository';

export class MockGithubRepository implements GithubRepository {
  async getUser(login: string): Promise<GithubUser> {
    return {
      login,
      name: 'Linus Torvalds',
      avatarUrl: 'https://avatars.githubusercontent.com/u/1024025?v=4',
      bio: 'Creator of Linux',
    };
  }

  async getRepositories(login: string): Promise<GithubRepo[]> {
    if (process.env.FEATURE_REPOSITORIES_ENABLED === 'true') {
      // Mock data for repositories if the feature flag is enabled
      return [
        {
          name: 'linux',
          stargazersCount: 5000,
          forksCount: 1000,
        },
        {
          name: 'git',
          stargazersCount: 2000,
          forksCount: 500,
        }
      ];
    }
    
    // Feature disabled, return empty array
    return [];
  }
}
