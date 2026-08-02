import { test, expect } from '@playwright/test';

test.describe('Category 3: End-to-End Tests', () => {
  test.skip(!process.env.GITHUB_TOKEN, 'Skipping E2E tests because GITHUB_TOKEN is not set');

  test('playground loads and generates valid SVG from real API', async ({ page }) => {
    // Navigate to playground with torvalds as default
    await page.goto('/?username=torvalds');
    
    // Verify playground loaded
    await expect(page.getByRole('heading', { name: /GitProfileX Playground/i })).toBeVisible();

    // Verify SVG is rendered in the preview area
    // The preview uses an img tag with the API url
    const previewImage = page.locator('.flex-1.p-6 img');
    await expect(previewImage).toBeVisible({ timeout: 15000 });
    
    // Check if the URL of the image points to the real API
    const src = await previewImage.getAttribute('src');
    expect(src).toContain('/api/v1/stats?username=torvalds');
    
    // Change theme to dracula
    await page.getByLabel('Theme').selectOption('dracula');
    
    // The image src should update
    await expect(previewImage).toHaveAttribute('src', /theme=dracula/);
  });
});
