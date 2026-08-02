import { describe, it, expect } from 'vitest';


/**
 * Validates that an implementation satisfies the GithubRepository contract.
 */
export function runGithubRepositoryContract(
  name: string,
  setup: () => Promise<any> | any
) {
  describe(`GithubRepository Contract: ${name}`, () => {
    it('should return a valid GithubUser from getUser()', async () => {
      const repo = await setup();
      
      // Should throw or handle, but if it returns it should match the contract
      try {
        const user = await repo.getUser('torvalds');
        expect(user).toBeDefined();
        expect(typeof user.login).toBe('string');
        if (user.name) expect(typeof user.name).toBe('string');
      } catch (error: any) {
        // If it throws, it should be an expected error if it's a mocked failure
        // We only assert the happy path format here if it succeeds
        if (error.message !== 'Mock failure') {
          throw error;
        }
      }
    });

    it('should return a valid array of GithubRepo from getRepositories()', async () => {
      const repo = await setup();
      
      try {
        const repos = await repo.getRepositories('torvalds');
        expect(Array.isArray(repos)).toBe(true);
        if (repos.length > 0) {
          const firstRepo = repos[0];
          expect(typeof firstRepo.name).toBe('string');
          expect(typeof firstRepo.stargazersCount).toBe('number');
          expect(typeof firstRepo.forksCount).toBe('number');
        }
      } catch (error: any) {
        if (error.message !== 'Mock failure') {
          throw error;
        }
      }
    });
  });
}
