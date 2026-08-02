import { test, expect } from '@playwright/test';

test.describe('Stats Card Visual Regression', () => {
  test('default theme renders correctly', async ({ page }) => {
    // Navigate directly to the API endpoint that returns the SVG
    await page.goto('http://localhost:3000/api/v1/stats?username=torvalds&theme=default');
    
    // Wait for the SVG to load
    await expect(page.locator('svg')).toBeVisible();

    // The SVG contains external font requests (Google Fonts) and animations.
    // To ensure stable screenshots, we can wait a bit or disable animations in Playwright.
    await page.waitForTimeout(1000); 

    // Take screenshot and compare with baseline
    await expect(page).toHaveScreenshot('stats-card-default.png', {
      maxDiffPixels: 100, // Allow small anti-aliasing differences
      fullPage: true,
    });
  });

  test('light theme renders correctly', async ({ page }) => {
    await page.goto('http://localhost:3000/api/v1/stats?username=torvalds&theme=light');
    await expect(page.locator('svg')).toBeVisible();
    await page.waitForTimeout(1000); 

    await expect(page).toHaveScreenshot('stats-card-light.png', {
      maxDiffPixels: 100,
      fullPage: true,
    });
  });
  
  test('playground preview renders correctly', async ({ page }) => {
    await page.goto('http://localhost:5173/');
    // Wait for the image preview to load
    const previewImage = page.locator('.preview-container img');
    await expect(previewImage).toBeVisible();
    
    // Wait for the SVG image to fully load
    await page.waitForTimeout(1000);

    // Verify the playground UI structure looks right
    await expect(page).toHaveScreenshot('playground-ui.png', {
      maxDiffPixels: 100,
      fullPage: true,
    });
  });
});
