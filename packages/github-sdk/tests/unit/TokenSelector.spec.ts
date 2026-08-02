import { describe, it, expect } from 'vitest';
import { TokenSelector } from '../../src/tokens/TokenSelector';

describe('TokenSelector', () => {
  it('should return tokens in round robin fashion', () => {
    const selector = new TokenSelector(['a', 'b']);
    expect(selector.next()).toBe('a');
    expect(selector.next()).toBe('b');
    expect(selector.next()).toBe('a');
  });
});
