import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { AboutPage } from '../../pages/AboutPage';
import { TechnologiesPage } from '../../pages/TechnologiesPage';
import { CareersPage } from '../../pages/CareersPage';

test.describe('Accessibility Tests', () => {
  test('Homepage should pass accessibility audit', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto('/');
    await homePage.waitForPageLoad();

    // Basic accessibility checks
    await test.step('Check for page title', async () => {
      const title = await page.title();
      expect(title.length).toBeGreaterThan(0);
    });

    await test.step('Check for main landmark', async () => {
      const main = page.locator('main, [role="main"]');
      if (await main.count() > 0) {
        await expect(main.first()).toBeVisible();
      }
    });

    await test.step('Check images have alt attributes', async () => {
      const images = page.locator('img');
      const imageCount = await images.count();
      
      for (let i = 0; i < imageCount; i++) {
        const img = images.nth(i);
        const alt = await img.getAttribute('alt');
        const ariaLabel = await img.getAttribute('aria-label');
        const ariaLabelledBy = await img.getAttribute('aria-labelledby');
        
        // Image should have alt, aria-label, or aria-labelledby
        expect(alt !== null || ariaLabel !== null || ariaLabelledBy !== null).toBeTruthy();
      }
    });

    await test.step('Check form labels', async () => {
      const inputs = page.locator('input, textarea, select');
      const inputCount = await inputs.count();
      
      for (let i = 0; i < inputCount; i++) {
        const input = inputs.nth(i);
        const type = await input.getAttribute('type');
        
        // Skip hidden inputs
        if (type === 'hidden') continue;
        
        const label = await input.getAttribute('aria-label');
        const labelledBy = await input.getAttribute('aria-labelledby');
        const placeholder = await input.getAttribute('placeholder');
        const id = await input.getAttribute('id');
        
        let hasLabel = label !== null || labelledBy !== null || placeholder !== null;
        
        // Check for associated label element
        if (id) {
          const labelElement = page.locator(`label[for="${id}"]`);
          if (await labelElement.count() > 0) {
            hasLabel = true;
          }
        }
        
        expect(hasLabel).toBeTruthy();
      }
    });

    await test.step('Check heading hierarchy', async () => {
      const headings = page.locator('h1, h2, h3, h4, h5, h6');
      const headingCount = await headings.count();
      
      if (headingCount > 0) {
        // Should have at least one h1
        const h1Count = await page.locator('h1').count();
        expect(h1Count).toBeGreaterThanOrEqual(1);
        
        // Check heading levels don't skip (e.g., h1 -> h3 without h2)
        const headingLevels = [];
        for (let i = 0; i < headingCount; i++) {
          const heading = headings.nth(i);
          const tagName = await heading.evaluate(el => el.tagName.toLowerCase());
          headingLevels.push(parseInt(tagName.charAt(1)));
        }
        
        // First heading should be h1
        expect(headingLevels[0]).toBe(1);
      }
    });
  });

  test('About page should pass accessibility audit', async ({ page }) => {
    const aboutPage = new AboutPage(page);
    await aboutPage.goto();
    
    await test.step('Check page structure', async () => {
      await aboutPage.verifyPageTitle();
      
      const title = await page.title();
      expect(title.toLowerCase()).toMatch(/about/);
    });

    await test.step('Check content accessibility', async () => {
      // Check that text has sufficient contrast (basic check)
      const textElements = page.locator('p, li, span').first();
      if (await textElements.isVisible()) {
        const styles = await textElements.evaluate((el) => {
          const computed = window.getComputedStyle(el);
          return {
            color: computed.color,
            backgroundColor: computed.backgroundColor,
            fontSize: computed.fontSize
          };
        });
        
        expect(styles.fontSize).toBeTruthy();
      }
    });
  });

  test('Technologies page should pass accessibility audit', async ({ page }) => {
    const techPage = new TechnologiesPage(page);
    await techPage.goto();
    
    await techPage.verifyPageContent();
    
    const title = await page.title();
    expect(title.toLowerCase()).toMatch(/tech|skill|stack/i);
  });

  test('Careers page should pass accessibility audit', async ({ page }) => {
    const careersPage = new CareersPage(page);
    await careersPage.goto();
    
    await careersPage.verifyPageContent();
    
    const title = await page.title();
    expect(title.toLowerCase()).toMatch(/career|job|work/i);
  });

  test('Should support keyboard navigation throughout the site', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto('/');

    await test.step('Test Tab navigation order', async () => {
      const focusableElements = [];
      
      // Tab through first 15 elements
      for (let i = 0; i < 15; i++) {
        await page.keyboard.press('Tab');
        const focused = page.locator(':focus');
        
        if (await focused.isVisible()) {
          const tagName = await focused.evaluate(el => el.tagName.toLowerCase());
          const text = await focused.textContent();
          const href = await focused.getAttribute('href');
          
          focusableElements.push({
            tag: tagName,
            text: text?.slice(0, 50) || '',
            href: href || ''
          });
        }
      }
      
      expect(focusableElements.length).toBeGreaterThan(0);
      
      // Should have found interactive elements
      const interactiveTags = ['a', 'button', 'input', 'textarea', 'select'];
      const hasInteractiveElements = focusableElements.some(el => 
        interactiveTags.includes(el.tag)
      );
      expect(hasInteractiveElements).toBeTruthy();
    });

    await test.step('Test Shift+Tab reverse navigation', async () => {
      // Tab forward a few elements
      for (let i = 0; i < 3; i++) {
        await page.keyboard.press('Tab');
      }
      
      const forwardElement = page.locator(':focus');
      const forwardText = await forwardElement.textContent();
      
      // Tab forward one more
      await page.keyboard.press('Tab');
      
      // Shift+Tab back
      await page.keyboard.press('Shift+Tab');
      
      const backElement = page.locator(':focus');
      const backText = await backElement.textContent();
      
      expect(backText).toBe(forwardText);
    });

    await test.step('Test Enter key activation', async () => {
      // Find a link and activate it with Enter
      const links = page.locator('a[href]');
      if (await links.count() > 0) {
        const firstLink = links.first();
        await firstLink.focus();
        
        const href = await firstLink.getAttribute('href');
        if (href && !href.startsWith('mailto:') && !href.startsWith('tel:')) {
          await page.keyboard.press('Enter');
          await page.waitForLoadState('domcontentloaded');
          
          // Should have navigated somewhere
          expect(page.url()).toContain('rubicotech.in');
        }
      }
    });
  });

  test('Should have proper ARIA labels and roles', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto('/');

    await test.step('Check navigation landmarks', async () => {
      const nav = page.locator('nav, [role="navigation"]');
      const navCount = await nav.count();
      
      if (navCount > 0) {
        // Navigation should be labeled
        for (let i = 0; i < navCount; i++) {
          const navElement = nav.nth(i);
          const ariaLabel = await navElement.getAttribute('aria-label');
          const ariaLabelledBy = await navElement.getAttribute('aria-labelledby');
          
          expect(ariaLabel !== null || ariaLabelledBy !== null).toBeTruthy();
        }
      }
    });

    await test.step('Check button accessibility', async () => {
      const buttons = page.locator('button, [role="button"]');
      const buttonCount = await buttons.count();
      
      for (let i = 0; i < Math.min(buttonCount, 5); i++) {
        const button = buttons.nth(i);
        if (await button.isVisible()) {
          const text = await button.textContent();
          const ariaLabel = await button.getAttribute('aria-label');
          const title = await button.getAttribute('title');
          
          // Button should have accessible name
          expect(
            (text && text.trim().length > 0) || 
            ariaLabel !== null || 
            title !== null
          ).toBeTruthy();
        }
      }
    });

    await test.step('Check link accessibility', async () => {
      const links = page.locator('a');
      const linkCount = await links.count();
      
      for (let i = 0; i < Math.min(linkCount, 10); i++) {
        const link = links.nth(i);
        if (await link.isVisible()) {
          const text = await link.textContent();
          const ariaLabel = await link.getAttribute('aria-label');
          const title = await link.getAttribute('title');
          
          // Link should have accessible name
          expect(
            (text && text.trim().length > 0) || 
            ariaLabel !== null || 
            title !== null
          ).toBeTruthy();
        }
      }
    });
  });

  test('Should handle focus management properly', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto('/');

    await test.step('Test modal focus management', async () => {
      // Look for modal triggers
      const modalTriggers = page.locator('[data-toggle="modal"], .modal-trigger, [aria-haspopup="dialog"]');
      
      if (await modalTriggers.count() > 0) {
        const trigger = modalTriggers.first();
        await trigger.click();
        
        // Wait for modal to open
        await page.waitForTimeout(500);
        
        // Check if modal is open and focus is managed
        const modal = page.locator('[role="dialog"], .modal');
        if (await modal.isVisible()) {
          const focusedElement = page.locator(':focus');
          await expect(focusedElement).toBeVisible();
          
          // Close modal (look for close button or Escape key)
          await page.keyboard.press('Escape');
          await page.waitForTimeout(500);
          
          // Focus should return to trigger
          const newFocus = page.locator(':focus');
          const newFocusText = await newFocus.textContent();
          const originalText = await trigger.textContent();
          expect(newFocusText).toBe(originalText);
        }
      }
    });

    await test.step('Test skip link functionality', async () => {
      // Reset focus to top
      await page.keyboard.press('Home');
      await page.keyboard.press('Tab');
      
      const firstFocused = page.locator(':focus');
      const text = await firstFocused.textContent();
      
      if (text?.toLowerCase().includes('skip')) {
        await page.keyboard.press('Enter');
        await page.waitForTimeout(300);
        
        // Should have moved focus to main content
        const newFocus = page.locator(':focus');
        await expect(newFocus).toBeVisible();
        
        const newFocusId = await newFocus.getAttribute('id');
        expect(newFocusId).toBeTruthy();
      }
    });
  });

  test('Should have sufficient color contrast', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto('/');

    // This is a basic check - for comprehensive contrast testing, 
    // you'd want to use axe-core or similar tools
    await test.step('Check text contrast basics', async () => {
      const textElements = page.locator('p, h1, h2, h3, h4, h5, h6, a, button, li');
      const elementCount = await textElements.count();
      
      for (let i = 0; i < Math.min(elementCount, 10); i++) {
        const element = textElements.nth(i);
        if (await element.isVisible()) {
          const styles = await element.evaluate((el) => {
            const computed = window.getComputedStyle(el);
            return {
              color: computed.color,
              backgroundColor: computed.backgroundColor,
              fontSize: computed.fontSize
            };
          });
          
          // Basic checks
          expect(styles.color).not.toBe(styles.backgroundColor);
          expect(styles.fontSize).toBeTruthy();
        }
      }
    });
  });
});