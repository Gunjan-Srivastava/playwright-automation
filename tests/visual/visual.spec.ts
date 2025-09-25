import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { AboutPage } from '../../pages/AboutPage';
import { TechnologiesPage } from '../../pages/TechnologiesPage';
import { CareersPage } from '../../pages/CareersPage';

test.describe('Visual Regression Tests', () => {
  test('Homepage should match visual baseline', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto('/');
    await homePage.waitForPageLoad();

    // Take screenshot of full page
    await expect(page).toHaveScreenshot('homepage-full.png', { 
      fullPage: true,
      threshold: 0.2,
      maxDiffPixels: 1000
    });

    // Take screenshot of hero section specifically
    if (await homePage.heroSection.isVisible()) {
      await expect(homePage.heroSection).toHaveScreenshot('homepage-hero.png', {
        threshold: 0.2
      });
    }

    // Take screenshot of header
    await expect(homePage.header).toHaveScreenshot('homepage-header.png', {
      threshold: 0.2
    });

    // Take screenshot of footer
    if (await homePage.footer.isVisible()) {
      await expect(homePage.footer).toHaveScreenshot('homepage-footer.png', {
        threshold: 0.2
      });
    }
  });

  test('About page should match visual baseline', async ({ page }) => {
    const aboutPage = new AboutPage(page);
    await aboutPage.goto();
    await aboutPage.waitForPageLoad();

    await expect(page).toHaveScreenshot('about-full.png', { 
      fullPage: true,
      threshold: 0.2,
      maxDiffPixels: 1000
    });
  });

  test('Technologies page should match visual baseline', async ({ page }) => {
    const techPage = new TechnologiesPage(page);
    await techPage.goto();
    await techPage.waitForPageLoad();

    await expect(page).toHaveScreenshot('technologies-full.png', { 
      fullPage: true,
      threshold: 0.2,
      maxDiffPixels: 1000
    });
  });

  test('Careers page should match visual baseline', async ({ page }) => {
    const careersPage = new CareersPage(page);
    await careersPage.goto();
    await careersPage.waitForPageLoad();

    await expect(page).toHaveScreenshot('careers-full.png', { 
      fullPage: true,
      threshold: 0.2,
      maxDiffPixels: 1000
    });
  });

  test('Mobile homepage should match visual baseline', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    
    const homePage = new HomePage(page);
    await homePage.goto('/');
    await homePage.waitForPageLoad();

    await expect(page).toHaveScreenshot('homepage-mobile.png', { 
      fullPage: true,
      threshold: 0.2,
      maxDiffPixels: 1000
    });
  });

  test('Tablet homepage should match visual baseline', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    
    const homePage = new HomePage(page);
    await homePage.goto('/');
    await homePage.waitForPageLoad();

    await expect(page).toHaveScreenshot('homepage-tablet.png', { 
      fullPage: true,
      threshold: 0.2,
      maxDiffPixels: 1000
    });
  });

  test('Should handle hover states correctly', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto('/');
    await homePage.waitForPageLoad();

    // Test button hover states
    const buttons = page.locator('.rt-btn, .btn, button').first();
    if (await buttons.isVisible()) {
      await buttons.hover();
      await page.waitForTimeout(500); // Allow hover animation to complete
      
      await expect(buttons).toHaveScreenshot('button-hover.png', {
        threshold: 0.3 // More lenient for hover effects
      });
    }

    // Test link hover states
    const links = page.locator('a').first();
    if (await links.isVisible()) {
      await links.hover();
      await page.waitForTimeout(500);
      
      await expect(links).toHaveScreenshot('link-hover.png', {
        threshold: 0.3
      });
    }
  });

  test('Should handle different browser viewports consistently', async ({ page, browserName }) => {
    const homePage = new HomePage(page);
    await homePage.goto('/');
    await homePage.waitForPageLoad();

    const viewports = [
      { width: 1920, height: 1080, name: 'desktop-large' },
      { width: 1366, height: 768, name: 'desktop-medium' },
      { width: 1024, height: 768, name: 'desktop-small' }
    ];

    for (const viewport of viewports) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.waitForTimeout(500); // Allow for responsive changes
      
      await expect(page).toHaveScreenshot(`homepage-${viewport.name}-${browserName}.png`, { 
        fullPage: true,
        threshold: 0.2,
        maxDiffPixels: 1000
      });
    }
  });

  test('Should capture component-level screenshots', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto('/');
    await homePage.waitForPageLoad();

    // Service cards
    if (await homePage.serviceCards.first().isVisible()) {
      await expect(homePage.serviceCards.first()).toHaveScreenshot('service-card.png', {
        threshold: 0.2
      });
    }

    // Technology logos section
    if (await homePage.technologiesSection.isVisible()) {
      await expect(homePage.technologiesSection).toHaveScreenshot('technologies-section.png', {
        threshold: 0.2
      });
    }

    // CTA buttons
    if (await homePage.ctaButtons.first().isVisible()) {
      await expect(homePage.ctaButtons.first()).toHaveScreenshot('cta-button.png', {
        threshold: 0.2
      });
    }
  });

  test('Should test dark mode if available', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto('/');

    // Check if site has dark mode toggle
    const darkModeToggle = page.locator('[data-theme="dark"], .dark-mode-toggle, .theme-toggle');
    
    if (await darkModeToggle.isVisible()) {
      // Take screenshot in light mode first
      await expect(page).toHaveScreenshot('homepage-light-mode.png', { 
        fullPage: true,
        threshold: 0.2
      });

      // Switch to dark mode
      await darkModeToggle.click();
      await page.waitForTimeout(500); // Allow for theme transition
      
      // Take screenshot in dark mode
      await expect(page).toHaveScreenshot('homepage-dark-mode.png', { 
        fullPage: true,
        threshold: 0.2
      });
    }
  });

  test('Should test print styles', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto('/');
    await homePage.waitForPageLoad();

    // Emulate print media
    await page.emulateMedia({ media: 'print' });
    await page.waitForTimeout(500);

    await expect(page).toHaveScreenshot('homepage-print.png', { 
      fullPage: true,
      threshold: 0.3 // More lenient for print styles
    });

    // Reset to screen media
    await page.emulateMedia({ media: 'screen' });
  });

  test('Should test high contrast mode', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto('/');

    // Emulate high contrast
    await page.emulateMedia({ 
      reducedMotion: 'reduce',
      colorScheme: 'dark'
    });
    
    await page.waitForTimeout(500);

    await expect(page).toHaveScreenshot('homepage-high-contrast.png', { 
      fullPage: true,
      threshold: 0.3
    });
  });
});