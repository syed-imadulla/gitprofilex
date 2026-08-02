import { describe, it, expect } from 'vitest';
import { StatsCard } from '../../src/StatsCard';

describe('StatsCard', () => {
  it('should compose VirtualNodes successfully', () => {
    const card = new StatsCard({
      name: 'Test',
      totalStars: 10,
      totalCommits: 20,
      totalPrs: 5,
      totalIssues: 2,
      contributedTo: 1,
      rank: 'A'
    });
    
    const node = card.build();
    expect(node.type).toBe('svg'); // ElementNode creates virtual node with type = tag
    expect(node.children.length).toBeGreaterThan(0);
    
    const styleNode = node.children.find(c => c.type === 'style');
    expect(styleNode).toBeDefined();
  });
});
