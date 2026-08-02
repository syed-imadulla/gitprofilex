/* eslint-disable @typescript-eslint/no-explicit-any */
import { GithubRepo } from '@gitprofilex/shared';

export class RepositoryMapper {
  static toDomain(raw: any): GithubRepo {
    return {
      name: raw.name,
      stargazersCount: raw.stargazers.totalCount,
    } as GithubRepo;
  }
}
