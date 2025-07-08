import { test, expect, Page } from '@playwright/test';
import { step, description, tag, severity, epic, feature, story, parameter, attachment } from 'allure-js-commons';
import { HomePage } from '../pages/HomePage';

test.describe('Home Page Tests', () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }: { page: Page }) => {
    homePage = new HomePage(page);
    await homePage.navigate();
  });

  test('should load the home page successfully', async () => {
    await description('Verify that the home page loads successfully with a valid title');
    await tag("multiple-tags");
    await severity('critical');
    await epic('Web Application');
    await feature('Home Page');
    await story('Page Loading');
    
    await step('Get page title', async () => {
      const title = await homePage.getPageTitle();
      expect(title).toBeTruthy();
      expect(title.length).toBeGreaterThan(0);
    });
  });

  test('should display main content', async () => {
    const mainContent = await homePage.getMainContentText();
    expect(mainContent).toBeTruthy();
  });

  test('should have navigation menu', async () => {
    const isNavigationVisible = await homePage.isNavigationVisible();
    expect(isNavigationVisible).toBeTruthy();
  });

  test('should take screenshot of homepage', async () => {
    await homePage.takeScreenshot('homepage-test');
    // Screenshot saved to screenshots/homepage-test.png
  });

  test('should handle page load within reasonable time', async ({ page }: { page: Page }) => {
    const startTime = Date.now();
    await homePage.navigate();
    const loadTime = Date.now() - startTime;
    
    expect(loadTime).toBeLessThan(10000); // Should load within 10 seconds
  });

  test('should have valid page title', async () => {
    const title = await homePage.getPageTitle();
    expect(title).not.toBe('');
    expect(title).toContain('Freedom'); // Assuming the site has "Freedom" in title
  });

  test('should be responsive on mobile', async ({ page }: { page: Page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    await homePage.navigate();
    
    const isNavigationVisible = await homePage.isNavigationVisible();
    expect(isNavigationVisible).toBeTruthy();
  });
});
