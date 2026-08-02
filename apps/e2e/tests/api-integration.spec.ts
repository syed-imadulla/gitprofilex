import { test, expect } from '@playwright/test';

test.describe('Visual Regression - Stats Card', () => {
  test('default stats card renders correctly', async ({ page }) => {
    // Navigate directly to the API endpoint that returns SVG
    const response = await page.goto('/api/v1/stats?username=torvalds');
    expect(response?.status()).toBe(200);

    // Wait for the SVG to render on the page
    const svg = page.locator('svg');
    await svg.waitFor();

    // Verify visual snapshot
    await expect(svg).toHaveScreenshot('stats-card-default.png');
  });

  test('dracula theme stats card renders correctly', async ({ page }) => {
    const response = await page.goto('/api/v1/stats?username=torvalds&theme=dracula');
    expect(response?.status()).toBe(200);

    const svg = page.locator('svg');
    await svg.waitFor();

    await expect(svg).toHaveScreenshot('stats-card-dracula.png');
  });

  test('stats card without icons renders correctly', async ({ page }) => {
    const response = await page.goto('/api/v1/stats?username=torvalds&hide_icons=true');
    expect(response?.status()).toBe(200);

    const svg = page.locator('svg');
    await svg.waitFor();

    await expect(svg).toHaveScreenshot('stats-card-no-icons.png');
  });

  test('localized stats card (zh-CN) renders correctly', async ({ page }) => {
    const response = await page.goto('/api/v1/stats?username=torvalds&locale=zh-CN');
    expect(response?.status()).toBe(200);

    const svg = page.locator('svg');
    await svg.waitFor();

    await expect(svg).toHaveScreenshot('stats-card-zh-cn.png');
  });

  test('custom height stats card renders correctly', async ({ page }) => {
    const response = await page.goto('/api/v1/stats?username=torvalds&height=300');
    expect(response?.status()).toBe(200);

    const svg = page.locator('svg');
    await svg.waitFor();

    await expect(svg).toHaveScreenshot('stats-card-height-300.png');
  });
});
