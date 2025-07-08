import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

interface HomePageSelectors {
  title: string;
  logo: string;
  navigationMenu: string;
  mainContent: string;
  footer: string;
  searchBox: string;
  loginButton: string;
  signupButton: string;
}

export class HomePage extends BasePage {
  private selectors: HomePageSelectors;

  constructor(page: Page) {
    super(page);
    
    // Page elements/selectors
    this.selectors = {
      title: 'h1',
      logo: 'img[alt*="logo"], .logo',
      navigationMenu: 'nav, .navigation',
      mainContent: 'main, .main-content',
      footer: 'footer',
      searchBox: 'input[type="search"], .search-input',
      loginButton: 'button[type="submit"], .login-btn, a[href*="login"]',
      signupButton: '.signup-btn, a[href*="signup"], a[href*="register"]',
    };
  }

  async navigate(): Promise<void> {
    await this.goto('/');
    await this.page.waitForLoadState('networkidle');
  }

  async getPageTitle(): Promise<string> {
    return await this.getTitle();
  }

  async isLogoVisible(): Promise<boolean> {
    return await this.isVisible(this.selectors.logo);
  }

  async isNavigationVisible(): Promise<boolean> {
    return await this.isVisible(this.selectors.navigationMenu);
  }

  async clickLoginButton(): Promise<void> {
    await this.click(this.selectors.loginButton);
  }

  async clickSignupButton(): Promise<void> {
    await this.click(this.selectors.signupButton);
  }

  async searchFor(query: string): Promise<void> {
    if (await this.isVisible(this.selectors.searchBox)) {
      await this.fill(this.selectors.searchBox, query);
      await this.page.keyboard.press('Enter');
    }
  }

  async getMainContentText(): Promise<string | null> {
    if (await this.isVisible(this.selectors.mainContent)) {
      return await this.getText(this.selectors.mainContent);
    }
    return null;
  }

  async takeScreenshot(name: string = 'homepage'): Promise<Buffer> {
    return await this.screenshot(`screenshots/${name}.png`);
  }
}
