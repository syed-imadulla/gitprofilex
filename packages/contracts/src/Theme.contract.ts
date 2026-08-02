import { describe, it, expect } from 'vitest';
import { ThemePalette } from '@gitprofilex/theme-engine';

const HEX_COLOR_REGEX = /^#([0-9A-Fa-f]{3}){1,2}$/;
const RGB_COLOR_REGEX = /^rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+(?:\s*,\s*\d+(?:\.\d+)?)?\s*\)$/;

function isValidColor(color: string): boolean {
  return HEX_COLOR_REGEX.test(color) || RGB_COLOR_REGEX.test(color) || color.toLowerCase() === 'transparent';
}

/**
 * Validates that a ThemePalette object satisfies the theme contract.
 */
export function runThemeContract(name: string, theme: ThemePalette) {
  describe(`Theme Contract: ${name}`, () => {
    it('should have all required color properties', () => {
      expect(theme).toHaveProperty('bgColor');
      expect(theme).toHaveProperty('titleColor');
      expect(theme).toHaveProperty('textColor');
      expect(theme).toHaveProperty('iconColor');
      expect(theme).toHaveProperty('borderColor');
    });

    it('should use valid hex or rgb/rgba color values for all properties', () => {
      expect(isValidColor(theme.bgColor)).toBe(true);
      expect(isValidColor(theme.titleColor)).toBe(true);
      expect(isValidColor(theme.textColor)).toBe(true);
      expect(isValidColor(theme.iconColor)).toBe(true);
      expect(isValidColor(theme.borderColor)).toBe(true);
    });
  });
}
