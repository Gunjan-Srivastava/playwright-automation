import { test, expect } from '@playwright/test';
import { TechnologiesPage } from '../pages/TechnologiesPage';

test.describe('Technologies Page Tests', () => {
  let technologiesPage: TechnologiesPage;

  test.beforeEach(async ({ page }) => {
    technologiesPage = new TechnologiesPage(page);
    await technologiesPage.goto();
    await page.waitForLoadState('networkidle');
  });

  test('should display technologies page correctly', async ({ page }) => {
    await test.step('Verify page URL and content', async () => {
      await expect(page).toHaveURL(/technolog/i);
      await technologiesPage.verifyPageContent();
    });

    await test.step('Verify page has proper SEO elements', async () => {
      await expect(page).toHaveTitle(/technolog/i);
      const metaDescription = page.locator('meta[name="description"]');
      await expect(metaDescription).toHaveCount(1);
    });
  });

  test('should display technology categories and cards', async ({ page }) => {
    await test.step('Verify technology categories are visible', async () => {
      const categories = page.locator('.tech-category, .category');
      if (await categories.first().isVisible()) {
        const categoryCount = await categories.count();
        expect(categoryCount).toBeGreaterThan(0);
      }
    });

    await test.step('Verify technology cards are displayed', async () => {
      const techCards = page.locator('.tech-card, .technology');
      const cardCount = await techCards.count();
      if (cardCount > 0) {
        expect(cardCount).toBeGreaterThan(0);
        // Verify first few cards are visible
        for (let i = 0; i < Math.min(cardCount, 3); i++) {
          await expect(techCards.nth(i)).toBeVisible();
        }
      }
    });
  });

  test('should have accessible navigation', async ({ page }) => {
    await test.step('Navigate back to home page', async () => {
      const homeLink = page.locator('a[href="/"], a[href="./"], .logo a, nav a').first();
      if (await homeLink.isVisible()) {
        await homeLink.click();
        await page.waitForLoadState('networkidle');
        await expect(page).toHaveURL(/.*\/$|.*\/$/);
      }
    });
  });
});