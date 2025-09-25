import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { AboutPage } from '../../pages/AboutPage';
import { TechnologiesPage } from '../../pages/TechnologiesPage';
import { CareersPage } from '../../pages/CareersPage';

test.describe('Site Navigation Usability Tests', () => {
  test('should navigate through all main pages successfully', async ({ page }) => {
    const homePage = new HomePage(page);
    const aboutPage = new AboutPage(page);
    const technologiesPage = new TechnologiesPage(page);
    const careersPage = new CareersPage(page);

    await test.step('Start from homepage', async () => {
      await homePage.goto('/');
      await expect(page).toHaveURL(/rubicotech\.in\/?$/);
      await homePage.verifyHeaderVisible();
    });

    await test.step('Navigate to About page', async () => {
      await homePage.navigateToAbout();
      await expect(page).toHaveURL(/about/);
      await aboutPage.verifyPageContent();
    });

    await test.step('Navigate to Technologies page from About', async () => {
      await aboutPage.navigateToTechnologies();
      await expect(page).toHaveURL(/technologies/);
      await technologiesPage.verifyPageContent();
    });

    await test.step('Navigate to Careers page from Technologies', async () => {
      await technologiesPage.navigateToCareers();
      await expect(page).toHaveURL(/careers/);
      await careersPage.verifyPageContent();
    });

    await test.step('Return to homepage from Careers', async () => {
      await careersPage.clickLogo();
      await expect(page).toHaveURL(/rubicotech\.in\/?$/);
      await homePage.verifyHeroSection();
    });
  });

  test('should maintain consistent header and footer across pages', async ({ page }) => {
    const pages = [
      { page: new HomePage(page), url: '/' },
      { page: new AboutPage(page), url: '/about-us/' },
      { page: new TechnologiesPage(page), url: '/technologies/' },
      { page: new CareersPage(page), url: '/careers/' }
    ];

    for (const { page: pageObj, url } of pages) {
      await test.step(`Check consistency on ${url}`, async () => {
        await pageObj.goto(url);
        await pageObj.verifyHeaderVisible();
        await pageObj.verifyLogoVisible();
        await pageObj.verifyNavigationVisible();
        await pageObj.verifyFooterVisible();
      });
    }
  });

  test('should have working breadcrumb navigation if present', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto('/');

    // Navigate to a sub-page
    await homePage.navigateToAbout();

    // Check for breadcrumbs
    const breadcrumbs = page.locator('.breadcrumb, .breadcrumbs, nav[aria-label="breadcrumb"]');
    if (await breadcrumbs.isVisible()) {
      await expect(breadcrumbs).toBeVisible();
      
      // Test breadcrumb links
      const breadcrumbLinks = breadcrumbs.locator('a');
      const linkCount = await breadcrumbLinks.count();
      
      if (linkCount > 0) {
        // Click the first breadcrumb (usually home)
        await breadcrumbLinks.first().click();
        await page.waitForLoadState('domcontentloaded');
      }
    }
  });

  test('should handle 404 errors gracefully', async ({ page }) => {
    // Try to navigate to a non-existent page
    const response = await page.goto('https://rubicotech.in/non-existent-page-test-123');
    
    if (response?.status() === 404) {
      // Check if there's a proper 404 page
      const body = await page.textContent('body');
      expect(body?.toLowerCase()).toMatch(/404|not found|page.*found/i);
      
      // Should still have navigation back to main site
      const homePage = new HomePage(page);
      if (await homePage.logo.isVisible()) {
        await homePage.clickLogo();
        await expect(page).toHaveURL(/rubicotech\.in\/?$/);
      }
    }
  });

  test('should maintain navigation state during page interactions', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto('/');

    // Get initial navigation state
    const initialNavigation = await homePage.navigation.innerHTML();

    // Perform some page interactions
    await homePage.performScrollTest();
    
    // Check that navigation hasn't changed
    const finalNavigation = await homePage.navigation.innerHTML();
    expect(finalNavigation).toBe(initialNavigation);
  });

  test('should have accessible skip links', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto('/');

    // Tab to the first element (usually skip link)
    await page.keyboard.press('Tab');
    
    const focusedElement = page.locator(':focus');
    if (await focusedElement.isVisible()) {
      const text = await focusedElement.textContent();
      if (text?.toLowerCase().includes('skip')) {
        // Test the skip link functionality
        await focusedElement.press('Enter');
        await page.waitForTimeout(500);
        
        // Should focus on main content
        const newFocus = page.locator(':focus');
        await expect(newFocus).toBeVisible();
      }
    }
  });

  test('should handle external links appropriately', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto('/');

    // Find external links (links that don't point to rubicotech.in)
    const externalLinks = page.locator('a[href^="http"]:not([href*="rubicotech.in"])');
    const linkCount = await externalLinks.count();

    for (let i = 0; i < Math.min(linkCount, 3); i++) {
      const link = externalLinks.nth(i);
      if (await link.isVisible()) {
        const target = await link.getAttribute('target');
        const rel = await link.getAttribute('rel');
        
        // External links should open in new tab/window
        expect(target).toBe('_blank');
        
        // Should have proper rel attribute for security
        expect(rel).toContain('noopener');
      }
    }
  });

  test('should support keyboard navigation', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto('/');

    // Test Tab navigation through interactive elements
    const interactiveElements = [];
    let currentElement;
    
    for (let i = 0; i < 10; i++) {
      await page.keyboard.press('Tab');
      currentElement = page.locator(':focus');
      
      if (await currentElement.isVisible()) {
        const tagName = await currentElement.evaluate(el => el.tagName.toLowerCase());
        const role = await currentElement.getAttribute('role');
        
        // Should be a focusable element
        expect(['a', 'button', 'input', 'textarea', 'select']).toContainEqual(tagName);
        interactiveElements.push({ tagName, role });
      }
    }

    // Should have found some interactive elements
    expect(interactiveElements.length).toBeGreaterThan(0);
  });

  test('should handle back/forward browser navigation correctly', async ({ page }) => {
    const homePage = new HomePage(page);
    const aboutPage = new AboutPage(page);

    // Start navigation chain
    await homePage.goto('/');
    const homeUrl = page.url();

    await homePage.navigateToAbout();
    const aboutUrl = page.url();

    await aboutPage.navigateToTechnologies();
    const techUrl = page.url();

    // Test browser back navigation
    await page.goBack();
    await homePage.waitForPageLoad();
    expect(page.url()).toBe(aboutUrl);

    await page.goBack();
    await homePage.waitForPageLoad();
    expect(page.url()).toBe(homeUrl);

    // Test browser forward navigation
    await page.goForward();
    await homePage.waitForPageLoad();
    expect(page.url()).toBe(aboutUrl);

    await page.goForward();
    await homePage.waitForPageLoad();
    expect(page.url()).toBe(techUrl);
  });
});

test.describe('Responsive Navigation Tests', () => {
  const viewports = [
    { name: 'Mobile', width: 375, height: 667 },
    { name: 'Tablet', width: 768, height: 1024 },
    { name: 'Desktop', width: 1920, height: 1080 }
  ];

  for (const viewport of viewports) {
    test(`should work correctly on ${viewport.name} (${viewport.width}x${viewport.height})`, async ({ page }) => {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      
      const homePage = new HomePage(page);
      await homePage.goto('/');

      await test.step(`Verify header on ${viewport.name}`, async () => {
        await homePage.verifyHeaderVisible();
        await homePage.verifyLogoVisible();
      });

      if (viewport.width < 768) {
        await test.step('Test mobile menu functionality', async () => {
          // Try to open mobile menu
          await homePage.toggleMobileMenu();
          await page.waitForTimeout(300);

          // Test navigation through mobile menu
          if (await homePage.aboutLink.isVisible()) {
            await homePage.navigateToAbout();
            await expect(page).toHaveURL(/about/);
          }
        });
      } else {
        await test.step('Test desktop navigation', async () => {
          await homePage.verifyNavigationVisible();
          await homePage.navigateToAbout();
          await expect(page).toHaveURL(/about/);
        });
      }
    });
  }
});