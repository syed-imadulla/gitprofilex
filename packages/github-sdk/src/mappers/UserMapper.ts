/* eslint-disable @typescript-eslint/no-explicit-any */
import { GithubUser } from '@gitprofilex/shared';

export class UserMapper {
  static toDomain(raw: any): GithubUser {
    return {
      login: raw.login,
      name: raw.name,
      avatarUrl: raw.avatarUrl,
      // mapping omitted for brevity
    } as GithubUser;
  }
}
