import { describe, it, expect } from 'vitest';
import { Renderer, Card } from '@gitprofilex/core';

/**
 * Validates that an implementation satisfies the Renderer contract.
 */
export function runRendererContract(
  name: string,
  setup: () => Promise<Renderer> | Renderer,
  mockCard: Card
) {
  describe(`Renderer Contract: ${name}`, () => {
    it('should implement the render() method', async () => {
      const renderer = await setup();
      expect(typeof renderer.render).toBe('function');
    });

    it('should return a string or Buffer when rendering a card', async () => {
      const renderer = await setup();
      const result = renderer.render(mockCard);
      
      const isString = typeof result === 'string';
      const isBuffer = Buffer.isBuffer(result);
      
      expect(isString || isBuffer).toBe(true);
    });
  });
}
