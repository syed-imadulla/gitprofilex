import { Provider } from '@gitprofilex/core';
import { GithubUser } from '@gitprofilex/shared';

export class GithubProvider implements Provider<GithubUser> {
  async fetchData(params: any): Promise<GithubUser> {
    // TODO: Implement Github data fetching via Github SDK
    return {} as GithubUser;
  }
}
