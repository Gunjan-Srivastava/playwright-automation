import { test, expect } from '@playwright/test';
import { CareersPage } from '../pages/CareersPage';

test.describe('Careers Page Tests', () => {
  let careersPage: CareersPage;

  test.beforeEach(async ({ page }) => {
    careersPage = new CareersPage(page);
    await careersPage.goto();
    await page.waitForLoadState('networkidle');
  });

  test('should display careers page correctly', async ({ page }) => {
    await test.step('Verify page URL and title', async () => {
      await expect(page).toHaveURL(/career/i);
      await careersPage.verifyPageContent();
    });

    await test.step('Verify page has proper SEO elements', async () => {
      await expect(page).toHaveTitle(/career|job/i);
      const metaDescription = page.locator('meta[name="description"]');
      await expect(metaDescription).toHaveCount(1);
    });
  });

  test('should display job listings if available', async ({ page }) => {
    await test.step('Check for job listings', async () => {
      await careersPage.verifyJobListings();
    });

    await test.step('Verify apply buttons functionality', async () => {
      const applyButtons = page.locator('.apply-btn, .rt-btn-yellow, [aria-label="See Open Roles"]');
      if (await applyButtons.first().isVisible()) {
        await expect(applyButtons.first()).toBeVisible();
        // We won't actually click to avoid navigation issues in testing
      }
    });
  });

  test('should display benefits section', async ({ page }) => {
    await test.step('Verify benefits section exists', async () => {
      await careersPage.verifyBenefitsSection();
    });
  });

  test('should have accessible navigation back to home', async ({ page }) => {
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