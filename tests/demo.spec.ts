import { test, expect } from '@playwright/test';

test.describe('Demo Tests', () => {
  test('should load a webpage', async ({ page }) => {
    await page.goto('https://rubicotech.in');
    await expect(page).toHaveTitle(/.*Rubico.*/i);
  });

  test('should check page is loaded', async ({ page }) => {
    await page.goto('https://rubicotech.in');
    await expect(page.locator('body')).toBeVisible();
  });
});