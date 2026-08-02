import { bench, describe } from 'vitest';
import { StatsCard } from '../../src/StatsCard';

describe('StatsCard Performance', () => {
  const card = new StatsCard({
    name: 'Test', totalStars: 10, totalCommits: 20,
    totalPrs: 5, totalIssues: 2, contributedTo: 1, rank: 'A'
  });

  bench('build VirtualNode tree', () => {
    card.build();
  });
});
