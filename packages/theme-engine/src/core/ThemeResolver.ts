import { ThemePalette } from '../interfaces/Theme';
import { dracula } from '../themes/dracula';
import { githubDark } from '../themes/github-dark';

const THEMES: Record<string, ThemePalette> = {
  dracula,
  'github-dark': githubDark,
};

const DEFAULT_THEME: ThemePalette = {
  bgColor: '#151515',
  titleColor: '#2f80ed',
  textColor: '#ffffff',
  iconColor: '#4c71f2',
  borderColor: '#e4e2e2',
};

/**
 * Resolves a theme name to a ThemePalette.
 * Unknown theme names fall back to the default palette.
 */
export class ThemeResolver {
  static resolve(name?: string): ThemePalette {
    if (!name) return DEFAULT_THEME;
    return THEMES[name.toLowerCase()] ?? DEFAULT_THEME;
  }

  static list(): string[] {
    return Object.keys(THEMES);
  }
}
