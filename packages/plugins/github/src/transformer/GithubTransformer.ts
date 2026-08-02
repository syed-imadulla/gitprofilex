import { injectable } from 'tsyringe';
import { AggregatedStats } from '../aggregator/GithubAggregator';
import { StatsCardData } from '../dto/StatsCardData';
import { ProfileCardData } from '../dto/ProfileCardData';

@injectable()
export class GithubTransformer {
  transformToStatsCard(stats: AggregatedStats): StatsCardData {
    // Simple rank calculation placeholder
    const score = stats.totalCommits + (stats.totalStars * 2) + (stats.totalPrs * 3);
    const rank = score > 1000 ? 'S' : score > 500 ? 'A+' : 'A';

    return {
      name: stats.user.name || stats.user.login,
      totalStars: stats.totalStars,
      totalCommits: stats.totalCommits,
      totalPrs: stats.totalPrs,
      totalIssues: stats.totalIssues,
      contributedTo: stats.contributedTo,
      rank
    };
  }

  transformToProfileCard(stats: AggregatedStats): ProfileCardData {
    return {
      username: stats.user.login,
      avatarUrl: stats.user.avatarUrl || '',
      bio: stats.user.bio || '',
      stats: this.transformToStatsCard(stats)
    };
  }
}
