import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { AboutPage } from '../../pages/AboutPage';
import { TechnologiesPage } from '../../pages/TechnologiesPage';
import { CareersPage } from '../../pages/CareersPage';

test.describe('Performance Tests', () => {
  test('Homepage should load within acceptable time limits', async ({ page }) => {
    const homePage = new HomePage(page);
    
    // Measure page load time
    const startTime = Date.now();
    await homePage.goto('/');
    const loadTime = Date.now() - startTime;
    
    // Page should load within 5 seconds
    expect(loadTime).toBeLessThan(5000);
    
    // Check for Core Web Vitals
    await test.step('Measure Core Web Vitals', async () => {
      const webVitals = await page.evaluate(() => {
        return new Promise((resolve) => {
          const vitals = {};
          
          // Largest Contentful Paint (LCP)
          new PerformanceObserver((list) => {
            const entries = list.getEntries();
            const lastEntry = entries[entries.length - 1];
            vitals.lcp = lastEntry.startTime;
          }).observe({ entryTypes: ['largest-contentful-paint'] });
          
          // First Input Delay would require actual user interaction
          // Cumulative Layout Shift (CLS)
          new PerformanceObserver((list) => {
            let clsValue = 0;
            for (const entry of list.getEntries()) {
              if (!entry.hadRecentInput) {
                clsValue += entry.value;
              }
            }
            vitals.cls = clsValue;
          }).observe({ entryTypes: ['layout-shift'] });
          
          setTimeout(() => resolve(vitals), 2000);
        });
      });
      
      // LCP should be less than 2.5 seconds (good performance)
      if (webVitals.lcp) {
        expect(webVitals.lcp).toBeLessThan(2500);
      }
      
      // CLS should be less than 0.1 (good performance)
      if (webVitals.cls !== undefined) {
        expect(webVitals.cls).toBeLessThan(0.1);
      }
    });
  });

  test('All main pages should load efficiently', async ({ page }) => {
    const pages = [
      { name: 'Homepage', page: new HomePage(page), url: '/' },
      { name: 'About', page: new AboutPage(page), url: '/about-us/' },
      { name: 'Technologies', page: new TechnologiesPage(page), url: '/technologies/' },
      { name: 'Careers', page: new CareersPage(page), url: '/careers/' }
    ];

    for (const { name, page: pageObj, url } of pages) {
      await test.step(`Test ${name} page performance`, async () => {
        const startTime = Date.now();
        await pageObj.goto(url);
        const loadTime = Date.now() - startTime;
        
        // Each page should load within 5 seconds
        expect(loadTime).toBeLessThan(5000);
        console.log(`${name} page loaded in ${loadTime}ms`);
      });
    }
  });

  test('Images should load optimally', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto('/');

    await test.step('Check image optimization', async () => {
      const images = page.locator('img');
      const imageCount = await images.count();
      
      for (let i = 0; i < Math.min(imageCount, 5); i++) {
        const img = images.nth(i);
        if (await img.isVisible()) {
          const src = await img.getAttribute('src');
          const alt = await img.getAttribute('alt');
          const loading = await img.getAttribute('loading');
          
          // Images should have src and alt attributes
          expect(src).toBeTruthy();
          expect(alt).not.toBeNull();
          
          // Modern images should use lazy loading
          if (i > 0) { // First image (likely above fold) might not be lazy
            // Lazy loading is good practice but not required for first image
          }
          
          // Check if image loads successfully
          const imgLoadPromise = page.waitForFunction(
            (imgElement) => imgElement.complete && imgElement.naturalWidth > 0,
            img,
            { timeout: 5000 }
          ).catch(() => false);
          
          const loaded = await imgLoadPromise;
          expect(loaded).toBeTruthy();
        }
      }
    });
  });

  test('Should not have excessive DOM size', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto('/');

    await test.step('Check DOM size', async () => {
      const domStats = await page.evaluate(() => {
        const allElements = document.querySelectorAll('*');
        const depth = Math.max(...Array.from(allElements).map(el => {
          let depth = 0;
          let parent = el.parentElement;
          while (parent) {
            depth++;
            parent = parent.parentElement;
          }
          return depth;
        }));
        
        return {
          elementCount: allElements.length,
          maxDepth: depth
        };
      });
      
      // DOM should not be excessively large
      expect(domStats.elementCount).toBeLessThan(5000); // Reasonable limit
      expect(domStats.maxDepth).toBeLessThan(32); // Reasonable nesting depth
      
      console.log(`DOM has ${domStats.elementCount} elements with max depth of ${domStats.maxDepth}`);
    });
  });

  test('Should have efficient network usage', async ({ page }) => {
    const requests = [];
    
    page.on('request', request => {
      requests.push({
        url: request.url(),
        resourceType: request.resourceType(),
        method: request.method(),
        size: request.postData()?.length || 0
      });
    });

    const homePage = new HomePage(page);
    await homePage.goto('/');
    await homePage.waitForPageLoad();
    
    await test.step('Analyze network requests', async () => {
      const imageRequests = requests.filter(r => r.resourceType === 'image');
      const jsRequests = requests.filter(r => r.resourceType === 'script');
      const cssRequests = requests.filter(r => r.resourceType === 'stylesheet');
      
      // Should not have excessive number of requests
      expect(requests.length).toBeLessThan(100); // Reasonable limit
      expect(jsRequests.length).toBeLessThan(20); // Too many JS files can slow down loading
      expect(cssRequests.length).toBeLessThan(10); // CSS files should be consolidated
      
      console.log(`Network analysis: ${requests.length} total requests`);
      console.log(`- Images: ${imageRequests.length}`);
      console.log(`- JavaScript: ${jsRequests.length}`);
      console.log(`- CSS: ${cssRequests.length}`);
      
      // Check for HTTP/2 usage (modern optimization)
      const httpVersions = await page.evaluate(() => {
        return performance.getEntriesByType('navigation')[0]?.nextHopProtocol || 'unknown';
      });
      
      console.log(`HTTP Protocol: ${httpVersions}`);
    });
  });

  test('Should handle concurrent users simulation', async ({ browser }) => {
    // Simulate multiple users accessing the site simultaneously
    const contexts = [];
    const loadTimes = [];
    
    try {
      // Create 3 concurrent browser contexts (simulating 3 users)
      for (let i = 0; i < 3; i++) {
        contexts.push(await browser.newContext());
      }
      
      // Navigate all contexts to homepage simultaneously
      const navigationPromises = contexts.map(async (context, index) => {
        const page = await context.newPage();
        const homePage = new HomePage(page);
        
        const startTime = Date.now();
        await homePage.goto('/');
        const loadTime = Date.now() - startTime;
        
        loadTimes.push(loadTime);
        console.log(`User ${index + 1} load time: ${loadTime}ms`);
        
        return page;
      });
      
      await Promise.all(navigationPromises);
      
      // All users should have reasonable load times even under concurrent load
      for (const loadTime of loadTimes) {
        expect(loadTime).toBeLessThan(8000); // Slightly more lenient under load
      }
      
      const avgLoadTime = loadTimes.reduce((a, b) => a + b, 0) / loadTimes.length;
      console.log(`Average load time under concurrent load: ${avgLoadTime}ms`);
      
    } finally {
      // Clean up contexts
      for (const context of contexts) {
        await context.close();
      }
    }
  });

  test('Should have good mobile performance', async ({ page }) => {
    // Simulate slower mobile network
    await page.route('**/*', (route) => {
      // Add artificial delay to simulate slower mobile network
      setTimeout(() => route.continue(), Math.random() * 100);
    });
    
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    const homePage = new HomePage(page);
    const startTime = Date.now();
    await homePage.goto('/');
    const loadTime = Date.now() - startTime;
    
    // Mobile should still load reasonably fast even with slower network
    expect(loadTime).toBeLessThan(8000); // More lenient for mobile
    
    await test.step('Check mobile-specific optimizations', async () => {
      // Check for responsive images
      const images = page.locator('img');
      const imageCount = await images.count();
      
      for (let i = 0; i < Math.min(imageCount, 3); i++) {
        const img = images.nth(i);
        if (await img.isVisible()) {
          const srcset = await img.getAttribute('srcset');
          const sizes = await img.getAttribute('sizes');
          
          // Modern sites should use responsive images
          if (srcset || sizes) {
            console.log('Responsive images detected');
          }
        }
      }
    });
  });

  test('Should have efficient font loading', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto('/');
    
    await test.step('Check font loading performance', async () => {
      const fontMetrics = await page.evaluate(() => {
        const fonts = [];
        for (const fontFace of document.fonts) {
          fonts.push({
            family: fontFace.family,
            status: fontFace.status,
            loaded: fontFace.loaded
          });
        }
        return fonts;
      });
      
      console.log(`Found ${fontMetrics.length} fonts`);
      
      // Wait for fonts to load
      await page.waitForFunction(() => document.fonts.ready);
      
      // Check for font display strategies
      const fontFaces = await page.evaluate(() => {
        const styles = Array.from(document.styleSheets)
          .map(sheet => {
            try {
              return Array.from(sheet.cssRules);
            } catch {
              return [];
            }
          })
          .flat()
          .filter(rule => rule.constructor.name === 'CSSFontFaceRule')
          .map(rule => rule.cssText);
        
        return styles;
      });
      
      // Modern font loading should use font-display: swap or similar
      const hasFontDisplay = fontFaces.some(fontFace => 
        fontFace.includes('font-display')
      );
      
      if (fontFaces.length > 0) {
        console.log(`Font optimization: ${hasFontDisplay ? 'Good' : 'Could be improved'}`);
      }
    });
  });

  test('Should handle memory usage efficiently', async ({ page }) => {
    const homePage = new HomePage(page);
    
    // Measure initial memory
    await homePage.goto('/');
    await page.waitForTimeout(2000); // Let everything settle
    
    const initialMemory = await page.evaluate(() => {
      return (performance as any).memory ? {
        usedJSHeapSize: (performance as any).memory.usedJSHeapSize,
        totalJSHeapSize: (performance as any).memory.totalJSHeapSize
      } : null;
    });
    
    // Navigate through several pages
    await homePage.navigateToAbout();
    await page.waitForTimeout(1000);
    
    await homePage.navigateToTechnologies();
    await page.waitForTimeout(1000);
    
    await homePage.navigateToCareers();
    await page.waitForTimeout(1000);
    
    const finalMemory = await page.evaluate(() => {
      return (performance as any).memory ? {
        usedJSHeapSize: (performance as any).memory.usedJSHeapSize,
        totalJSHeapSize: (performance as any).memory.totalJSHeapSize
      } : null;
    });
    
    if (initialMemory && finalMemory) {
      const memoryIncrease = finalMemory.usedJSHeapSize - initialMemory.usedJSHeapSize;
      const memoryIncreasePercent = (memoryIncrease / initialMemory.usedJSHeapSize) * 100;
      
      console.log(`Memory usage increased by ${memoryIncreasePercent.toFixed(2)}%`);
      
      // Memory usage shouldn't increase dramatically during normal navigation
      expect(memoryIncreasePercent).toBeLessThan(200); // Less than 200% increase
    }
  });
});