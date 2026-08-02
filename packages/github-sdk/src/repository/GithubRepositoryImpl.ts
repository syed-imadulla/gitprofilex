import { GraphQLClient } from '../client/GraphQLClient';
import { RestClient } from '../client/RestClient';
import { UserMapper } from '../mappers/UserMapper';
import { GithubUser, GithubRepo } from '@gitprofilex/shared';
import { GithubRepository } from '../interfaces/GithubRepository';
import { UpstreamError } from '../errors';
import * as fs from 'fs';
import * as path from 'path';
import { inject, injectable } from 'tsyringe';

@injectable()
export class GithubRepositoryImpl implements GithubRepository {
  private getUserQuery = fs.readFileSync(
    path.join(__dirname, '../graphql/getUser.graphql'),
    'utf-8'
  );

  constructor(
    @inject(GraphQLClient) private gqlClient: GraphQLClient,
    @inject(RestClient) private restClient: RestClient
  ) {}

  async getUser(login: string): Promise<GithubUser> {
    const response = await this.gqlClient.query<{ data: { user: unknown } }>(
      this.getUserQuery,
      { login }
    );

    const user = response?.data?.user;

    if (!user) {
      // GQL returns HTTP 200 with data.user === null for non-existent users.
      // We surface this as a descriptive UpstreamError so the error middleware
      // can return a 404 rather than a 500.
      throw new UpstreamError(`GitHub user '${login}' not found`);
    }

    return UserMapper.toDomain(user);
  }

  async getRepositories(_login: string): Promise<GithubRepo[]> {
    if (process.env.FEATURE_REPOSITORIES_ENABLED === 'true') {
      // TODO(v0.2): Implement paginated repository fetch using REST or GQL.
      throw new Error('getRepositories is not yet implemented');
    }
    
    // Feature disabled, return empty array to prevent throwing
    return [];
  }
}
