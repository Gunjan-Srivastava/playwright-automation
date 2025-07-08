import { test, expect, Page } from '@playwright/test';
import { allure } from 'allure-playwright';
import { LoginPage } from '../pages/LoginPage';

test.describe('Login Page Tests', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }: { page: Page }) => {
    await allure.step('Navigate to login page', async () => {
      loginPage = new LoginPage(page);
      await loginPage.navigate();
    });
  });

  test('should display login form', async () => {
    await allure.description('Verify that the login form is displayed with all required elements');
    await allure.tag('smoke', 'login', 'form');
    await allure.severity('critical');
    await allure.epic('Authentication');
    await allure.feature('Login Page');
    await allure.story('Form Display');
    
    await allure.step('Check login form visibility', async () => {
      const isLoginFormVisible = await loginPage.isLoginFormVisible();
      expect(isLoginFormVisible).toBeTruthy();
    });
  });

  test('should show error with invalid credentials', async () => {
    await allure.description('Verify that appropriate error message is shown for invalid login credentials');
    await allure.tag('negative', 'validation', 'security');
    await allure.severity('critical');
    await allure.epic('Authentication');
    await allure.feature('Login Page');
    await allure.story('Invalid Credentials');
    
    await allure.step('Enter invalid credentials', async () => {
      await allure.parameter('Email', 'invalid@example.com');
      await allure.parameter('Password', 'wrongpassword');
      await loginPage.login('invalid@example.com', 'wrongpassword');
    });
    
    await allure.step('Wait for login completion', async () => {
      await loginPage.waitForLoginCompletion();
    });
    
    await allure.step('Verify error message is displayed', async () => {
      const errorMessage = await loginPage.getErrorMessage();
      await allure.parameter('Error Message', errorMessage || 'No error message found');
      expect(errorMessage).toBeTruthy();
    });
  });

  test('should navigate to forgot password page', async ({ page }: { page: Page }) => {
    await allure.description('Verify that forgot password link navigates to the correct page');
    await allure.tag('navigation', 'forgot-password');
    await allure.severity('normal');
    await allure.epic('Authentication');
    await allure.feature('Login Page');
    await allure.story('Password Recovery');
    
    await allure.step('Click forgot password link', async () => {
      await loginPage.clickForgotPassword();
    });
    
    await allure.step('Wait for navigation', async () => {
      await page.waitForTimeout(1000);
    });
    
    await allure.step('Verify URL contains forgot', async () => {
      const currentUrl = page.url();
      await allure.parameter('Current URL', currentUrl);
      expect(currentUrl).toContain('forgot');
    });
  });

  test('should take screenshot of login page', async () => {
    await allure.description('Capture screenshot of the login page for visual validation');
    await allure.tag('visual', 'screenshot');
    await allure.severity('minor');
    await allure.epic('Authentication');
    await allure.feature('Login Page');
    await allure.story('Visual Testing');
    
    await allure.step('Take login page screenshot', async () => {
      await loginPage.takeScreenshot('login-page-test');
      await allure.attachment('Login Page Screenshot', 'screenshots/login-page-test.png', 'image/png');
    });
  });

  test('should validate empty form submission', async () => {
    await allure.description('Verify that validation errors are shown when submitting empty login form');
    await allure.tag('negative', 'validation', 'form');
    await allure.severity('normal');
    await allure.epic('Authentication');
    await allure.feature('Login Page');
    await allure.story('Form Validation');
    
    await allure.step('Submit empty form', async () => {
      await allure.parameter('Email', '');
      await allure.parameter('Password', '');
      await loginPage.login('', '');
    });
    
    await allure.step('Wait for validation', async () => {
      await loginPage.waitForLoginCompletion();
    });
    
    await allure.step('Verify error message for empty fields', async () => {
      const errorMessage = await loginPage.getErrorMessage();
      await allure.parameter('Error Message', errorMessage || 'No error message found');
      expect(errorMessage).toBeTruthy();
    });
  });

  test('should validate email format', async () => {
    await allure.description('Verify that invalid email format shows appropriate validation error');
    await allure.tag('negative', 'validation', 'email');
    await allure.severity('normal');
    await allure.epic('Authentication');
    await allure.feature('Login Page');
    await allure.story('Email Validation');
    
    await allure.step('Enter invalid email format', async () => {
      await allure.parameter('Email', 'invalid-email');
      await allure.parameter('Password', 'password123');
      await loginPage.login('invalid-email', 'password123');
    });
    
    await allure.step('Wait for validation', async () => {
      await loginPage.waitForLoginCompletion();
    });
    
    await allure.step('Verify email validation error', async () => {
      const errorMessage = await loginPage.getErrorMessage();
      await allure.parameter('Error Message', errorMessage || 'No error message found');
      expect(errorMessage).toBeTruthy();
    });
  });

  test('should be accessible on mobile', async ({ page }: { page: Page }) => {
    await allure.description('Verify that the login page is responsive and accessible on mobile devices');
    await allure.tag('responsive', 'mobile', 'accessibility');
    await allure.severity('normal');
    await allure.epic('Authentication');
    await allure.feature('Login Page');
    await allure.story('Mobile Responsiveness');
    
    await allure.step('Set mobile viewport', async () => {
      await page.setViewportSize({ width: 375, height: 667 });
      await allure.parameter('Viewport', '375x667');
    });
    
    await allure.step('Navigate to login page on mobile', async () => {
      await loginPage.navigate();
    });
    
    await allure.step('Check login form visibility on mobile', async () => {
      const isLoginFormVisible = await loginPage.isLoginFormVisible();
      expect(isLoginFormVisible).toBeTruthy();
    });
  });
});
