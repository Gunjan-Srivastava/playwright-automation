import { Page } from '@playwright/test';

export class TestUtils {
  
  /**
   * Wait for element to be visible and stable
   */
  static async waitForElementStable(page: Page, selector: string, timeout: number = 5000): Promise<void> {
    await page.waitForSelector(selector, { state: 'visible', timeout });
    await page.waitForTimeout(100); // Small delay for element stability
  }

  /**
   * Generate random email for testing
   */
  static generateRandomEmail(): string {
    const randomString = Math.random().toString(36).substring(2, 15);
    return `test-${randomString}@example.com`;
  }

  /**
   * Generate random password for testing
   */
  static generateRandomPassword(length: number = 12): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
    let password = '';
    for (let i = 0; i < length; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
  }

  /**
   * Take a full page screenshot with timestamp
   */
  static async takeTimestampedScreenshot(page: Page, name: string): Promise<void> {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    await page.screenshot({ 
      path: `screenshots/${name}-${timestamp}.png`,
      fullPage: true 
    });
  }

  /**
   * Wait for network to be idle
   */
  static async waitForNetworkIdle(page: Page, timeout: number = 30000): Promise<void> {
    await page.waitForLoadState('networkidle', { timeout });
  }

  /**
   * Clear and fill input field
   */
  static async clearAndFill(page: Page, selector: string, value: string): Promise<void> {
    await page.fill(selector, ''); // Clear first
    await page.fill(selector, value);
  }

  /**
   * Get current date in YYYY-MM-DD format
   */
  static getCurrentDate(): string {
    return new Date().toISOString().split('T')[0];
  }

  /**
   * Wait for page title to contain specific text
   */
  static async waitForTitleContains(page: Page, text: string, timeout: number = 10000): Promise<void> {
    await page.waitForFunction(
      (expectedText) => document.title.includes(expectedText),
      text,
      { timeout }
    );
  }
}
