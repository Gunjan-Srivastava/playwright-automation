import { test as setup, expect } from '@playwright/test';

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ page }) => {
  // Since this appears to be a public website (rubicotech.in), 
  // we'll just ensure the site is accessible and store basic session data
  
  await page.goto('/');
  
  // Wait for the page to load completely
  await page.waitForLoadState('networkidle');
  
  // Verify the site is accessible
  await expect(page).toHaveTitle(/rubico/i);
  
  // Save the basic session state
  await page.context().storageState({ path: authFile });
});