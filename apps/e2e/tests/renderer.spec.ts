import { test, expect } from '@playwright/test';
import { StatsCard } from '@gitprofilex/card-stats';
import { XmlWriter } from '@gitprofilex/svg-engine';
import { ThemeResolver } from '@gitprofilex/theme-engine';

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
    const card = new StatsCard({
      name: 'torvalds',
      ...mockData,
      theme: ThemeResolver.resolve('default')
    });
    
    const svgString = new XmlWriter().write(card.build());
    await page.setContent(svgString);
    
    // Check pixel-perfect visual output without HTTP
    const svg = page.locator('svg');
    await svg.waitFor();
    await expect(svg).toHaveScreenshot('stats-card-renderer-default.png');
  });

  test('dracula theme stats card renders correctly', async ({ page }) => {
    const card = new StatsCard({
      name: 'torvalds',
      ...mockData,
      theme: ThemeResolver.resolve('dracula')
    });
    
    const svgString = new XmlWriter().write(card.build());
    await page.setContent(svgString);
    
    const svg = page.locator('svg');
    await svg.waitFor();
    await expect(svg).toHaveScreenshot('stats-card-renderer-dracula.png');
  });
  
  test('stats card without icons renders correctly', async ({ page }) => {
    const card = new StatsCard({
      name: 'torvalds',
      ...mockData,
      hideIcons: true,
      theme: ThemeResolver.resolve('default')
    });
    
    const svgString = new XmlWriter().write(card.build());
    await page.setContent(svgString);
    
    const svg = page.locator('svg');
    await svg.waitFor();
    await expect(svg).toHaveScreenshot('stats-card-renderer-no-icons.png');
  });
  
  test('localized stats card (zh-CN) renders correctly', async ({ page }) => {
    const card = new StatsCard({
      name: 'torvalds',
      ...mockData,
      locale: 'zh-CN',
      theme: ThemeResolver.resolve('default')
    });
    
    const svgString = new XmlWriter().write(card.build());
    await page.setContent(svgString);
    
    const svg = page.locator('svg');
    await svg.waitFor();
    await expect(svg).toHaveScreenshot('stats-card-renderer-zh-cn.png');
  });
  
  test('custom height stats card renders correctly', async ({ page }) => {
    const card = new StatsCard({
      name: 'torvalds',
      ...mockData,
      height: 300,
      theme: ThemeResolver.resolve('default')
    });
    
    const svgString = new XmlWriter().write(card.build());
    await page.setContent(svgString);
    
    const svg = page.locator('svg');
    await svg.waitFor();
    await expect(svg).toHaveScreenshot('stats-card-renderer-height-300.png');
  });
});
