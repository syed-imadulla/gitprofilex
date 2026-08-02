import { describe, it, expect } from 'vitest';
import { Plugin } from '@gitprofilex/core';

/**
 * Validates that an implementation satisfies the Plugin contract.
 */
export function runPluginContract(
  name: string,
  setup: () => Promise<Plugin> | Plugin
) {
  describe(`Plugin Contract: ${name}`, () => {
    it('should implement the Plugin interface with a valid name', async () => {
      const plugin = await setup();
      
      expect(plugin).toHaveProperty('name');
      expect(typeof plugin.name).toBe('string');
      expect(plugin.name.length).toBeGreaterThan(0);
    });
    
    // Future tests can be added here as the Plugin interface evolves
  });
}
