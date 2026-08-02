export interface StatsThemeOptions {
  bgColor?: string;
  titleColor?: string;
  textColor?: string;
  iconColor?: string;
  borderColor?: string;
}
// Maps theme options to CSS variables
export function applyTheme(options: StatsThemeOptions): string {
  return `
    :root {
      --bg-color: ${options.bgColor || '#151515'};
      --title-color: ${options.titleColor || '#2f80ed'};
      --text-color: ${options.textColor || '#fff'};
      --icon-color: ${options.iconColor || '#4c71f2'};
      --border-color: ${options.borderColor || '#e4e2e2'};
    }
  `;
}
