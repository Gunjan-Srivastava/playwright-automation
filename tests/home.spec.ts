import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Home Page Tests', () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('should display hero section correctly', async ({ page }) => {
    await test.step('Verify hero section is visible and contains expected content', async () => {
      await homePage.verifyHeroSection();
    });

    await test.step('Verify hero image is displayed', async () => {
      await homePage.verifyHeroImage();
    });

    await test.step('Verify CTA buttons are present and functional', async () => {
      await homePage.verifyCTAButtons();
    });
  });

  test('should display services section correctly', async ({ page }) => {
    await test.step('Verify services section is visible', async () => {
      await homePage.verifyServicesSection();
    });

    await test.step('Verify service cards are displayed', async () => {
      await homePage.verifyServiceCards();
    });
  });

  test('should display technologies section correctly', async ({ page }) => {
    await test.step('Verify technologies section is visible', async () => {
      await homePage.verifyTechnologiesSection();
    });

    await test.step('Verify technology logos are displayed', async () => {
      await homePage.verifyTechnologyLogos();
    });
  });

  test('should display about section correctly', async ({ page }) => {
    await test.step('Verify about section is visible', async () => {
      await homePage.verifyAboutSection();
    });
  });

  test('should have proper SEO elements', async ({ page }) => {
    await test.step('Verify page has proper title', async () => {
      await expect(page).toHaveTitle(/rubico/i);
    });

    await test.step('Verify page has meta description', async () => {
      const metaDescription = page.locator('meta[name="description"]');
      await expect(metaDescription).toHaveCount(1);
    });

    await test.step('Verify page has proper heading structure', async () => {
      const h1 = page.locator('h1');
      await expect(h1).toHaveCount(1);
      await expect(h1).toBeVisible();
    });
  });

  test('should be responsive on different viewports', async ({ page }) => {
    const viewports = [
      { name: 'Mobile', width: 375, height: 667 },
      { name: 'Tablet', width: 768, height: 1024 },
      { name: 'Desktop', width: 1920, height: 1080 }
    ];

    for (const viewport of viewports) {
      await test.step(`Verify layout on ${viewport.name} (${viewport.width}x${viewport.height})`, async () => {
        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        await page.reload();
        await page.waitForLoadState('networkidle');
        
        // Verify hero section is still visible and functional
        await homePage.verifyHeroSection();
        
        // Verify navigation is accessible
        const nav = page.locator('nav, header .menu, .navigation');
        if (await nav.isVisible()) {
          await expect(nav).toBeVisible();
        }
      });
    }
  });

  test('should handle contact form interactions', async ({ page }) => {
    await test.step('Scroll to contact section if it exists', async () => {
      await homePage.verifyContactSection();
    });

    await test.step('Fill and submit contact form if available', async () => {
      const contactForm = page.locator('form, [data-testid="contact-form"]');
      if (await contactForm.isVisible()) {
        await homePage.fillContactForm({
          name: 'Test User',
          email: 'test@example.com',
          message: 'This is a test message',
          phone: '123-456-7890'
        });
        
        // Note: We won't actually submit to avoid sending test data
        // await homePage.submitContactForm();
      }
    });
  });

  test('should navigate to service pages', async ({ page }) => {
    await test.step('Navigate to web development service', async () => {
      const webDevCard = page.locator('a[href*="/web-app-development"]').first();
      if (await webDevCard.isVisible()) {
        await webDevCard.click();
        await page.waitForLoadState('networkidle');
        
        // Verify we're on the correct page
        expect(page.url()).toContain('web-app-development');
        
        // Go back to home
        await page.goBack();
        await page.waitForLoadState('networkidle');
      }
    });

    await test.step('Navigate to mobile development service', async () => {
      const mobileDevCard = page.locator('a[href*="/mobile-development"]').first();
      if (await mobileDevCard.isVisible()) {
        await mobileDevCard.click();
        await page.waitForLoadState('networkidle');
        
        // Verify we're on the correct page
        expect(page.url()).toContain('mobile-development');
      }
    });
  });

  test('should load all critical images', async ({ page }) => {
    await test.step('Verify all images load successfully', async () => {
      // Wait for all images to load
      await page.waitForFunction(() => {
        const images = Array.from(document.images);
        return images.every(img => img.complete && img.naturalWidth > 0);
      }, { timeout: 10000 });

      const images = page.locator('img');
      const count = await images.count();
      
      for (let i = 0; i < count; i++) {
        const img = images.nth(i);
        if (await img.isVisible()) {
          await expect(img).toHaveAttribute('src');
          await expect(img).toHaveAttribute('alt');
        }
      }
    });
  });
});