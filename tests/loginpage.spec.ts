import { test, expect, Page } from '@playwright/test';
import { step, description, tag, severity, epic, feature, story, parameter, attachment } from 'allure-js-commons';
import { LoginPage } from '../pages/LoginPage';

test.describe('Login Page Tests', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }: { page: Page }) => {
    await step('Navigate to login page', async () => {
      loginPage = new LoginPage(page);
      await loginPage.navigate();
    });
  });

  test('should display login form', async () => {
    await description('Verify that the login form is displayed with all required elements');
    await tag("multiple-tags");
    await severity('critical');
    await epic('Authentication');
    await feature('Login Page');
    await story('Form Display');
    
    await step('Check login form visibility', async () => {
      const isLoginFormVisible = await loginPage.isLoginFormVisible();
      expect(isLoginFormVisible).toBeTruthy();
    });
  });

  test('should show error with invalid credentials', async () => {
    await description('Verify that appropriate error message is shown for invalid login credentials');
    await tag("multiple-tags");
    await severity('critical');
    await epic('Authentication');
    await feature('Login Page');
    await story('Invalid Credentials');
    
    await step('Enter invalid credentials', async () => {
      await parameter('Email', String('invalid@example.com'));
      await parameter('Password', String('wrongpassword'));
      await loginPage.login('invalid@example.com', 'wrongpassword');
    });
    
    await step('Wait for login completion', async () => {
      await loginPage.waitForLoginCompletion();
    });
    
    await step('Verify error message is displayed', async () => {
      const errorMessage = await loginPage.getErrorMessage();
      await parameter('Error Message', String(errorMessage || 'No error message found'));
      expect(errorMessage).toBeTruthy();
    });
  });

  test('should navigate to forgot password page', async ({ page }: { page: Page }) => {
    await description('Verify that forgot password link navigates to the correct page');
    await tag("multiple-tags");
    await severity('normal');
    await epic('Authentication');
    await feature('Login Page');
    await story('Password Recovery');
    
    await step('Click forgot password link', async () => {
      await loginPage.clickForgotPassword();
    });
    
    await step('Wait for navigation', async () => {
      await page.waitForTimeout(1000);
    });
    
    await step('Verify URL contains forgot', async () => {
      const currentUrl = page.url();
      await parameter('Current URL', String(currentUrl));
      expect(currentUrl).toContain('forgot');
    });
  });

  test('should take screenshot of login page', async () => {
    await description('Capture screenshot of the login page for visual validation');
    await tag("multiple-tags");
    await severity('minor');
    await epic('Authentication');
    await feature('Login Page');
    await story('Visual Testing');
    
    await step('Take login page screenshot', async () => {
      await loginPage.takeScreenshot('login-page-test');
      await attachment('Login Page Screenshot', 'screenshots/login-page-test.png', 'image/png');
    });
  });

  test('should validate empty form submission', async () => {
    await description('Verify that validation errors are shown when submitting empty login form');
    await tag("multiple-tags");
    await severity('normal');
    await epic('Authentication');
    await feature('Login Page');
    await story('Form Validation');
    
    await step('Submit empty form', async () => {
      await parameter('Email', String(''));
      await parameter('Password', String(''));
      await loginPage.login('', '');
    });
    
    await step('Wait for validation', async () => {
      await loginPage.waitForLoginCompletion();
    });
    
    await step('Verify error message for empty fields', async () => {
      const errorMessage = await loginPage.getErrorMessage();
      await parameter('Error Message', String(errorMessage || 'No error message found'));
      expect(errorMessage).toBeTruthy();
    });
  });

  test('should validate email format', async () => {
    await description('Verify that invalid email format shows appropriate validation error');
    await tag("multiple-tags");
    await severity('normal');
    await epic('Authentication');
    await feature('Login Page');
    await story('Email Validation');
    
    await step('Enter invalid email format', async () => {
      await parameter('Email', String('invalid-email'));
      await parameter('Password', String('password123'));
      await loginPage.login('invalid-email', 'password123');
    });
    
    await step('Wait for validation', async () => {
      await loginPage.waitForLoginCompletion();
    });
    
    await step('Verify email validation error', async () => {
      const errorMessage = await loginPage.getErrorMessage();
      await parameter('Error Message', String(errorMessage || 'No error message found'));
      expect(errorMessage).toBeTruthy();
    });
  });

  test('should be accessible on mobile', async ({ page }: { page: Page }) => {
    await description('Verify that the login page is responsive and accessible on mobile devices');
    await tag("multiple-tags");
    await severity('normal');
    await epic('Authentication');
    await feature('Login Page');
    await story('Mobile Responsiveness');
    
    await step('Set mobile viewport', async () => {
      await page.setViewportSize({ width: 375, height: 667 });
      await parameter('Viewport', String('375x667'));
    });
    
    await step('Navigate to login page on mobile', async () => {
      await loginPage.navigate();
    });
    
    await step('Check login form visibility on mobile', async () => {
      const isLoginFormVisible = await loginPage.isLoginFormVisible();
      expect(isLoginFormVisible).toBeTruthy();
    });
  });
});
