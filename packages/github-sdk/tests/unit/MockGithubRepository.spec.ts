import { MockGithubRepository } from '../../src/repository/MockGithubRepository';
import { runGithubRepositoryContract } from '@gitprofilex/contracts';

// Run contract tests against the Mock implementation
runGithubRepositoryContract('MockGithubRepository', () => {
  return new MockGithubRepository();
});
