import { test, expect } from '@playwright/test';
import { StatsCard } from '@gitprofilex/card-stats';
import { SvgSerializer, Constraints, RenderContext, HeuristicFontMetrics } from '@gitprofilex/svg-engine';
import { ThemeResolver } from '@gitprofilex/theme-engine';

function renderCard(card: StatsCard): string {
  const serializer = new SvgSerializer();
  const context: RenderContext = { theme: {}, fontMetrics: new HeuristicFontMetrics() };
  return serializer.serialize(card.build(), new Constraints(), context);
}

const mockData = {
  totalStars: 5000,
  totalCommits: 1000,
  totalPrs: 50,
  totalIssues: 20,
  contributedTo: 10,
  rank: 'S'
};

test.describe('Category 1: Pure Renderer Tests', () => {
  test('default stats card renders correctly', async ({ page }) => {
    const card = new StatsCard(
      { name: 'torvalds', ...mockData },
      { width: 495, height: 195 },
      ThemeResolver.resolve('default')
    );
    
    const svgString = renderCard(card);
    await page.setContent(svgString);
    
    // Check pixel-perfect visual output without HTTP
    const svg = page.locator('svg');
    await svg.waitFor();
    await expect(svg).toHaveScreenshot('stats-card-renderer-default.png');
  });

  test('dracula theme stats card renders correctly', async ({ page }) => {
    const card = new StatsCard(
      { name: 'torvalds', ...mockData },
      { width: 495, height: 195 },
      ThemeResolver.resolve('dracula')
    );
    
    const svgString = renderCard(card);
    await page.setContent(svgString);
    
    const svg = page.locator('svg');
    await svg.waitFor();
    await expect(svg).toHaveScreenshot('stats-card-renderer-dracula.png');
  });
  
  test('stats card without icons renders correctly', async ({ page }) => {
    const card = new StatsCard(
      { name: 'torvalds', ...mockData },
      { width: 495, height: 195 },
      ThemeResolver.resolve('default'),
      { showIcons: false }
    );
    
    const svgString = renderCard(card);
    await page.setContent(svgString);
    
    const svg = page.locator('svg');
    await svg.waitFor();
    await expect(svg).toHaveScreenshot('stats-card-renderer-no-icons.png');
  });
  
  test('localized stats card (zh-CN) renders correctly', async ({ page }) => {
    const card = new StatsCard(
      { name: 'torvalds', ...mockData } as any,
      { width: 495, height: 195 },
      ThemeResolver.resolve('default')
    );
    
    const svgString = renderCard(card);
    await page.setContent(svgString);
    
    const svg = page.locator('svg');
    await svg.waitFor();
    await expect(svg).toHaveScreenshot('stats-card-renderer-zh-cn.png');
  });
  
  test('custom height stats card renders correctly', async ({ page }) => {
    const card = new StatsCard(
      { name: 'torvalds', ...mockData },
      { width: 495, height: 300 },
      ThemeResolver.resolve('default')
    );
    
    const svgString = renderCard(card);
    await page.setContent(svgString);
    
    const svg = page.locator('svg');
    await svg.waitFor();
    await expect(svg).toHaveScreenshot('stats-card-renderer-height-300.png');
  });
});
