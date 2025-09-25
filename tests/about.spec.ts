import { test, expect } from '@playwright/test';
import { AboutPage } from '../pages/AboutPage';

test.describe('About Page Tests', () => {
  let aboutPage: AboutPage;

  test.beforeEach(async ({ page }) => {
    aboutPage = new AboutPage(page);
    await aboutPage.goto();
    await page.waitForLoadState('networkidle');
  });

  test('should display about page correctly', async ({ page }) => {
    await test.step('Verify page title and URL', async () => {
      await expect(page).toHaveURL(/about/i);
      await aboutPage.verifyPageTitle();
    });

    await test.step('Verify company description is present', async () => {
      await aboutPage.verifyCompanyDescription();
    });
  });

  test('should display mission, vision, and values sections', async ({ page }) => {
    await test.step('Verify mission section', async () => {
      await aboutPage.verifyMissionSection();
    });

    await test.step('Verify vision section', async () => {
      await aboutPage.verifyVisionSection();
    });

    await test.step('Verify values section', async () => {
      await aboutPage.verifyValuesSection();
    });
  });

  test('should display team section', async ({ page }) => {
    await test.step('Verify team section is visible', async () => {
      await aboutPage.verifyTeamSection();
    });

    await test.step('Verify team members are displayed', async () => {
      await aboutPage.verifyTeamMembers();
    });
  });

  test('should have proper SEO elements', async ({ page }) => {
    await test.step('Verify page title contains "about"', async () => {
      await expect(page).toHaveTitle(/about/i);
    });

    await test.step('Verify meta description exists', async () => {
      const metaDescription = page.locator('meta[name="description"]');
      await expect(metaDescription).toHaveCount(1);
    });
  });

  test('should verify complete page content', async ({ page }) => {
    await test.step('Run comprehensive content verification', async () => {
      await aboutPage.verifyPageContent();
    });
  });
});