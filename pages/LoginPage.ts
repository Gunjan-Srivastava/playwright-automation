import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

interface LoginPageSelectors {
  emailField: string;
  passwordField: string;
  loginButton: string;
  errorMessage: string;
  forgotPasswordLink: string;
  signupLink: string;
  rememberMeCheckbox: string;
  loadingSpinner: string;
}

export class LoginPage extends BasePage {
  private selectors: LoginPageSelectors;

  constructor(page: Page) {
    super(page);
    
    // Page elements/selectors
    this.selectors = {
      emailField: 'input[type="email"], input[name="email"], #email',
      passwordField: 'input[type="password"], input[name="password"], #password',
      loginButton: 'button[type="submit"], .login-btn, input[type="submit"]',
      errorMessage: '.error, .error-message, .alert-danger',
      forgotPasswordLink: 'a[href*="forgot"], a[href*="reset"]',
      signupLink: 'a[href*="signup"], a[href*="register"]',
      rememberMeCheckbox: 'input[type="checkbox"], .remember-me',
      loadingSpinner: '.loading, .spinner',
    };
  }

  async navigate(): Promise<void> {
    await this.goto('/login');
    await this.page.waitForLoadState('networkidle');
  }

  async login(email: string, password: string): Promise<void> {
    await this.fill(this.selectors.emailField, email);
    await this.fill(this.selectors.passwordField, password);
    await this.click(this.selectors.loginButton);
  }

  async getErrorMessage(): Promise<string | null> {
    if (await this.isVisible(this.selectors.errorMessage)) {
      return await this.getText(this.selectors.errorMessage);
    }
    return null;
  }

  async clickForgotPassword(): Promise<void> {
    await this.click(this.selectors.forgotPasswordLink);
  }

  async clickSignupLink(): Promise<void> {
    await this.click(this.selectors.signupLink);
  }

  async checkRememberMe(): Promise<void> {
    if (await this.isVisible(this.selectors.rememberMeCheckbox)) {
      await this.click(this.selectors.rememberMeCheckbox);
    }
  }

  async isLoginFormVisible(): Promise<boolean> {
    return await this.isVisible(this.selectors.emailField) && 
           await this.isVisible(this.selectors.passwordField) && 
           await this.isVisible(this.selectors.loginButton);
  }

  async waitForLoginCompletion(): Promise<void> {
    // Wait for either error message or successful redirect
    await this.page.waitForFunction(() => {
      const errorElement = document.querySelector('.error, .error-message, .alert-danger');
      const currentUrl = window.location.href;
      return errorElement || !currentUrl.includes('/login');
    });
  }

  async takeScreenshot(name: string = 'login-page'): Promise<Buffer> {
    return await this.screenshot(`screenshots/${name}.png`);
  }
}
