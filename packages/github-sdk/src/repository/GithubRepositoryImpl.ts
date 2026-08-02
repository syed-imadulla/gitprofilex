import { GraphQLClient } from '../client/GraphQLClient';
import { RestClient } from '../client/RestClient';
import { UserMapper } from '../mappers/UserMapper';
import { RepositoryMapper } from '../mappers/RepositoryMapper';
import { GithubUser, GithubRepo } from '@gitprofilex/shared';
import * as fs from 'fs';
import * as path from 'path';

export class GithubRepositoryImpl {
  private getUserQuery = fs.readFileSync(path.join(__dirname, '../graphql/getUser.graphql'), 'utf-8');

  constructor(
    private gqlClient: GraphQLClient,
    private restClient: RestClient
  ) {}

  async getUser(login: string): Promise<GithubUser> {
    const data = await this.gqlClient.query<any>(this.getUserQuery, { login });
    return UserMapper.toDomain(data.data.user);
  }

  async getRepositories(login: string): Promise<GithubRepo[]> {
    // Implement utilizing REST or GQL paginated
    return [];
  }
}
