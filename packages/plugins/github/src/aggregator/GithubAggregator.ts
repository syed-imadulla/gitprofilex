import { inject, injectable } from 'tsyringe';
import { GithubProvider } from '../provider/GithubProvider';
import { GithubUser } from '@gitprofilex/shared';

export interface AggregatedStats {
  user: GithubUser;
  totalStars: number;
  totalForks: number;
  totalCommits: number;
  totalIssues: number;
  totalPrs: number;
  contributedTo: number;
}

@injectable()
export class GithubAggregator {
  constructor(
    @inject(GithubProvider) private provider: GithubProvider
  ) {}

  async aggregateStats(username: string, _countPrivate: boolean = false): Promise<AggregatedStats> {
    const [user, repos] = await Promise.all([
      this.provider.fetchData(username),
      this.provider.fetchRepositories(username)
    ]);

    let totalStars = 0;
    let totalForks = 0;

    for (const repo of repos) {
      totalStars += repo.stargazersCount || 0;
      totalForks += repo.forksCount || 0;
    }

    // TODO: Aggregate PRs, Issues, and Commits utilizing multiple provider calls
    return {
      user,
      totalStars,
      totalForks,
      totalCommits: 0, // Placeholder
      totalIssues: 0, // Placeholder
      totalPrs: 0, // Placeholder
      contributedTo: 0 // Placeholder
    };
  }
}
