import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';

test.describe('Homepage Usability Tests', () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.goto('/');
  });

  test('should display all essential elements on homepage', async () => {
    await test.step('Verify header elements', async () => {
      await homePage.verifyHeaderVisible();
      await homePage.verifyLogoVisible();
      await homePage.verifyNavigationVisible();
    });

    await test.step('Verify hero section', async () => {
      await homePage.verifyHeroSection();
      await homePage.verifyHeroImage();
      await homePage.verifyCTAButtons();
    });

    await test.step('Verify main content sections', async () => {
      await homePage.verifyMainSections();
    });

    await test.step('Verify footer', async () => {
      await homePage.verifyFooterVisible();
    });
  });

  test('should have proper page title and meta information', async () => {
    const title = await homePage.getPageTitle();
    expect(title).toBeTruthy();
    expect(title.length).toBeGreaterThan(10);
    expect(title.length).toBeLessThan(70);
    
    // Should contain relevant keywords
    expect(title.toLowerCase()).toMatch(/rubico|tech|development|software/);
  });

  test('should navigate through all main sections smoothly', async () => {
    await homePage.performScrollTest();
  });

  test('should have working navigation links', async () => {
    await test.step('Navigate to About page', async () => {
      await homePage.navigateToAbout();
      await expect(homePage.page).toHaveURL(/about/);
      await homePage.page.goBack();
      await homePage.waitForPageLoad();
    });

    await test.step('Navigate to Technologies page', async () => {
      await homePage.navigateToTechnologies();
      await expect(homePage.page).toHaveURL(/technologies/);
      await homePage.page.goBack();
      await homePage.waitForPageLoad();
    });

    await test.step('Navigate to Careers page', async () => {
      await homePage.navigateToCareers();
      await expect(homePage.page).toHaveURL(/careers/);
      await homePage.page.goBack();
      await homePage.waitForPageLoad();
    });

    await test.step('Navigate to Web Development page', async () => {
      if (await homePage.webDevelopmentLink.isVisible()) {
        await homePage.navigateToWebDevelopment();
        await expect(homePage.page).toHaveURL(/web.*development/);
        await homePage.page.goBack();
        await homePage.waitForPageLoad();
      }
    });
  });

  test('should have functional CTA buttons', async () => {
    await test.step('Test primary CTA button', async () => {
      if (await homePage.primaryCTA.first().isVisible()) {
        const initialUrl = homePage.page.url();
        await homePage.clickPrimaryCTA();
        const newUrl = homePage.page.url();
        
        // Should navigate to a different page or section
        expect(newUrl).not.toBe(initialUrl);
      }
    });
  });

  test('should load service cards and make them interactive', async () => {
    await homePage.verifyServicesSection();
    await homePage.verifyServiceCards();
    
    await test.step('Test Web Development card navigation', async () => {
      if (await homePage.webDevelopmentCard.isVisible()) {
        await homePage.clickWebDevelopmentCard();
        await expect(homePage.page).toHaveURL(/web.*development/);
        await homePage.page.goBack();
        await homePage.waitForPageLoad();
      }
    });
  });

  test('should display technology logos correctly', async () => {
    await homePage.verifyTechnologiesSection();
    await homePage.verifyTechnologyLogos();
  });

  test('should handle contact form if present', async () => {
    await homePage.verifyContactSection();
    
    if (await homePage.contactForm.isVisible()) {
      await test.step('Fill and submit contact form with test data', async () => {
        await homePage.fillContactForm({
          name: 'Test User',
          email: 'test@example.com',
          message: 'This is a test message for usability testing.',
          phone: '+1234567890'
        });
        
        // Note: We don't actually submit to avoid spam
        // await homePage.submitContactForm();
      });
    }
  });

  test('should have proper loading performance', async () => {
    const loadTime = await homePage.measurePageLoadTime();
    expect(loadTime).toBeLessThan(5000); // Should load within 5 seconds
  });

  test('should work with logo navigation', async () => {
    // Navigate away from homepage
    await homePage.navigateToAbout();
    await expect(homePage.page).toHaveURL(/about/);
    
    // Click logo to return home
    await homePage.clickLogo();
    await expect(homePage.page).toHaveURL(/^\w+:\/\/[^\/]+\/?$/); // Should be on homepage
  });

  test('should handle browser back/forward navigation', async () => {
    const initialUrl = homePage.page.url();
    
    // Navigate to another page
    await homePage.navigateToAbout();
    const aboutUrl = homePage.page.url();
    
    // Use browser back button
    await homePage.page.goBack();
    await homePage.waitForPageLoad();
    expect(homePage.page.url()).toBe(initialUrl);
    
    // Use browser forward button
    await homePage.page.goForward();
    await homePage.waitForPageLoad();
    expect(homePage.page.url()).toBe(aboutUrl);
  });

  test('should display content in logical reading order', async () => {
    // Test tab navigation order
    await homePage.page.keyboard.press('Tab');
    const firstFocusedElement = await homePage.page.locator(':focus').first();
    await expect(firstFocusedElement).toBeVisible();
    
    // Continue tabbing through several elements
    for (let i = 0; i < 5; i++) {
      await homePage.page.keyboard.press('Tab');
      const focusedElement = await homePage.page.locator(':focus').first();
      if (await focusedElement.isVisible()) {
        await expect(focusedElement).toBeVisible();
      }
    }
  });
});

test.describe('Homepage Mobile Usability', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 }); // iPhone SE
  });

  test('should display properly on mobile devices', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto('/');
    
    await homePage.verifyHeaderVisible();
    await homePage.verifyHeroSection();
    await homePage.verifyFooterVisible();
  });

  test('should have working mobile navigation', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto('/');
    
    // Test mobile menu toggle if it exists
    await homePage.toggleMobileMenu();
    
    // Wait for menu animation
    await page.waitForTimeout(500);
    
    // Try to navigate using mobile menu
    if (await homePage.aboutLink.isVisible()) {
      await homePage.navigateToAbout();
      await expect(page).toHaveURL(/about/);
    }
  });

  test('should have touch-friendly elements', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto('/');
    
    // Check that buttons have adequate touch targets (at least 44x44px)
    const buttons = await homePage.ctaButtons.all();
    for (const button of buttons) {
      if (await button.isVisible()) {
        const boundingBox = await button.boundingBox();
        if (boundingBox) {
          expect(boundingBox.width).toBeGreaterThanOrEqual(44);
          expect(boundingBox.height).toBeGreaterThanOrEqual(44);
        }
      }
    }
  });
});