<<<<<<< HEAD
import { Page, Locator, expect } from '@playwright/test';

export class BasePage {
  readonly page: Page;
  
  // Common elements across all pages
  readonly header: Locator;
  readonly navigation: Locator;
  readonly footer: Locator;
  readonly logo: Locator;
  readonly menuButton: Locator;
  readonly mobileMenu: Locator;
  
  // Navigation links
  readonly homeLink: Locator;
  readonly aboutLink: Locator;
  readonly servicesLink: Locator;
  readonly technologiesLink: Locator;
  readonly careersLink: Locator;
  readonly onboardingProcessLink: Locator;
  readonly webDevelopmentLink: Locator;
  readonly mobileDevelopmentLink: Locator;

  constructor(page: Page) {
    this.page = page;
    
    // Common selectors
    this.header = page.locator('header, .header, [data-testid="header"]');
    this.navigation = page.locator('nav, .nav, .navigation, [data-testid="navigation"]');
    this.footer = page.locator('footer, .footer, [data-testid="footer"]');
    this.logo = page.locator('.custom-logo-link, .logo a, [data-testid="logo"]').first();
    this.menuButton = page.locator('[aria-label="Menu"], .menu-toggle, .hamburger');
    this.mobileMenu = page.locator('.mobile-menu, .nav-mobile');
    
    // Navigation links
    this.homeLink = page.locator('a[href="https://rubicotech.in/"], a[href="/"]');
    this.aboutLink = page.locator('a[href*="/about"]');
    this.servicesLink = page.locator('a[href*="/services"]');
    this.technologiesLink = page.locator('a[href*="/technologies"]');
    this.careersLink = page.locator('a[href*="/careers"]');
    this.onboardingProcessLink = page.locator('a[href*="/our-onboarding-process"]');
    this.webDevelopmentLink = page.locator('a[href*="/web-app-development"]');
    this.mobileDevelopmentLink = page.locator('a[href*="/mobile-development"]');
  }

  async goto(path: string = '') {
    await this.page.goto(path);
    await this.waitForPageLoad();
  }

  async waitForPageLoad() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.page.waitForLoadState('networkidle');
  }

  async clickLogo() {
    await this.logo.click();
    await this.waitForPageLoad();
  }

  async navigateToAbout() {
    await this.aboutLink.click();
    await this.waitForPageLoad();
  }

  async navigateToTechnologies() {
    await this.technologiesLink.click();
    await this.waitForPageLoad();
  }

  async navigateToCareers() {
    await this.careersLink.click();
    await this.waitForPageLoad();
  }

  async navigateToWebDevelopment() {
    await this.webDevelopmentLink.click();
    await this.waitForPageLoad();
  }

  async navigateToMobileDevelopment() {
    await this.mobileDevelopmentLink.click();
    await this.waitForPageLoad();
  }

  async navigateToOnboardingProcess() {
    await this.onboardingProcessLink.click();
    await this.waitForPageLoad();
  }

  async toggleMobileMenu() {
    if (await this.menuButton.isVisible()) {
      await this.menuButton.click();
      await this.page.waitForTimeout(300); // Animation time
    }
  }

  async verifyHeaderVisible() {
    await expect(this.header).toBeVisible();
  }

  async verifyFooterVisible() {
    await expect(this.footer).toBeVisible();
  }

  async verifyLogoVisible() {
    await expect(this.logo).toBeVisible();
  }

  async verifyNavigationVisible() {
    await expect(this.navigation).toBeVisible();
  }

  async checkAccessibility() {
    // Check for basic accessibility requirements
    await expect(this.page.locator('[alt=""]')).toHaveCount(0); // No empty alt attributes
    await expect(this.page.locator('img:not([alt])')).toHaveCount(0); // All images have alt attributes
  }

  async checkResponsiveDesign() {
    const viewportSizes = [
      { width: 375, height: 667 },  // Mobile
      { width: 768, height: 1024 }, // Tablet
      { width: 1920, height: 1080 } // Desktop
    ];

    for (const viewport of viewportSizes) {
      await this.page.setViewportSize(viewport);
      await this.page.waitForTimeout(500);
      await this.verifyHeaderVisible();
      await this.verifyFooterVisible();
    }
  }

  async measurePageLoadTime(): Promise<number> {
    const startTime = Date.now();
    await this.waitForPageLoad();
    return Date.now() - startTime;
  }

  async captureScreenshot(name: string) {
    await this.page.screenshot({ path: `screenshots/${name}.png`, fullPage: true });
  }

  async scrollToElement(locator: Locator) {
    await locator.scrollIntoViewIfNeeded();
  }

  async waitForElement(locator: Locator, timeout: number = 5000) {
    await locator.waitFor({ state: 'visible', timeout });
  }

  async getPageTitle(): Promise<string> {
    return await this.page.title();
  }

  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }
}
=======
import { Page, Locator } from '@playwright/test';

export class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto(url: string): Promise<void> {
    await this.page.goto(url);
  }

  async getTitle(): Promise<string> {
    return await this.page.title();
  }

  async waitForSelector(selector: string, options: any = {}): Promise<Locator | null> {
    return await this.page.waitForSelector(selector, options);
  }

  async click(selector: string): Promise<void> {
    await this.page.click(selector);
  }

  async fill(selector: string, value: string): Promise<void> {
    await this.page.fill(selector, value);
  }

  async getText(selector: string): Promise<string | null> {
    return await this.page.textContent(selector);
  }

  async isVisible(selector: string): Promise<boolean> {
    return await this.page.isVisible(selector);
  }

  async screenshot(path: string): Promise<Buffer> {
    return await this.page.screenshot({ path });
  }

  async waitForLoadState(state: 'load' | 'domcontentloaded' | 'networkidle' = 'load'): Promise<void> {
    await this.page.waitForLoadState(state);
  }

  async waitForTimeout(timeout: number): Promise<void> {
    await this.page.waitForTimeout(timeout);
  }
}
>>>>>>> 063afb85181e5a23ce105fa4105a0df55f0ea339
