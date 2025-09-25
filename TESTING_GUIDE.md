# 🎭 Playwright Testing Guide

A comprehensive guide for running tests in the RubicoTech Playwright automation framework.

## 🚀 **Quick Start**

```bash
# Install browsers (first time setup)
npx playwright install

# Run demo test to verify setup
npx playwright test tests/demo.spec.ts --project=chromium --headed

# Run all tests
npm test
```

## 📋 **Basic Test Commands**

### **1. Run All Tests**
```bash
npm test
# or
npx playwright test
```

### **2. Run Tests with Browser Visible (Headed Mode)**
```bash
npm run test:headed
# or
npx playwright test --headed
```

### **3. Interactive Debugging**
```bash
npm run test:debug
# or
npx playwright test --debug
```

### **4. Test UI Mode (Visual Test Runner)**
```bash
npm run test:ui
# or
npx playwright test --ui
```

## 🎯 **Running Specific Tests**

### **Single Test File**
```bash
# Homepage tests
npm run test:home
npx playwright test tests/homepage.spec.ts

# Login tests  
npm run test:login
npx playwright test tests/loginpage.spec.ts

# Demo tests (working example)
npx playwright test tests/demo.spec.ts

# Specific test file
npx playwright test tests/about.spec.ts
```

### **Test Categories**
```bash
# API tests
npm run test:api
npx playwright test tests/api/

# Authentication API tests
npm run test:api:auth
npx playwright test tests/api/auth.api.spec.ts

# API discovery tests
npm run test:api:discovery
npx playwright test tests/api/swagger-discovery.spec.ts

# Accessibility tests
npm run test:accessibility
npx playwright test tests/accessibility/

# Performance tests
npm run test:performance
npx playwright test tests/performance/

# Visual regression tests
npm run test:visual
npx playwright test tests/visual/

# Usability tests
npm run test:usability
npx playwright test tests/usability/
```

## 🌐 **Browser-Specific Testing**

### **Single Browser**
```bash
# Chrome only
npm run test:chrome
npx playwright test --project=chromium

# Firefox only
npm run test:firefox
npx playwright test --project=firefox

# Safari only
npm run test:safari
npx playwright test --project=webkit

# Mobile Chrome
npm run test:mobile
npx playwright test --project="Mobile Chrome"

# Mobile Safari  
npx playwright test --project="Mobile Safari"

# Tablet
npx playwright test --project=tablet
```

### **Multiple Specific Browsers**
```bash
npx playwright test --project=chromium --project=firefox
npx playwright test --project=chromium --project="Mobile Chrome"
```

## 🔧 **Advanced Options**

### **Parallel Execution**
```bash
# Specific number of workers
npx playwright test --workers=4

# Serial execution (one at a time)
npx playwright test --workers=1

# Maximum parallel execution
npx playwright test --workers=100%
```

### **Test Filtering**
```bash
# Run tests matching pattern
npx playwright test --grep "login"
npx playwright test --grep "homepage"

# Exclude tests matching pattern
npx playwright test --grep-invert "slow"
npx playwright test --grep-invert "api"

# Run specific test files
npx playwright test tests/homepage.spec.ts tests/about.spec.ts
```

### **Retry and Timeout Options**
```bash
# Retry failed tests
npx playwright test --retries=2

# Set custom timeout (in milliseconds)
npx playwright test --timeout=60000

# Set global timeout
npx playwright test --global-timeout=300000
```

### **Output and Reporting**
```bash
# Verbose output
npx playwright test --reporter=line

# Generate HTML report
npx playwright test --reporter=html

# Multiple reporters
npx playwright test --reporter=line,html

# JSON reporter
npx playwright test --reporter=json

# JUnit reporter for CI/CD
npx playwright test --reporter=junit

# View last test report
npm run test:report
npx playwright show-report
```

### **Screenshots and Videos**
```bash
# Always take screenshots
npx playwright test --screenshot=on

# Only on failure (default)
npx playwright test --screenshot=only-on-failure  

# Never take screenshots
npx playwright test --screenshot=off

# Record videos always
npx playwright test --video=on

# Record videos on failure (default)
npx playwright test --video=retain-on-failure

# Never record videos
npx playwright test --video=off
```

## 🌍 **Environment-Specific Testing**

```bash
# Test against staging environment
TEST_ENV=staging npx playwright test
npm run test:api:staging

# Production API tests
TEST_ENV=production npx playwright test tests/api/
npm run test:api:production

# Set custom base URL
npx playwright test --config=playwright.config.ts
```

## 📊 **Reports and Results**

### **View Reports**
```bash
# HTML report (default)
npm run test:report
npx playwright show-report

# Clean reports directory
npm run clean:reports
```

### **Allure Reports** (when fully configured)
```bash
# Generate Allure report
npm run allure:generate

# Open Allure report
npm run allure:open

# Serve Allure report
npm run allure:serve

# Full Allure workflow
npm run test:allure
```

### **CI/CD Integration**
```bash
# CI-optimized test run
npm run test:ci

# Run with CI-friendly reporters
npx playwright test --reporter=junit,html
```

## 🛠️ **Setup and Maintenance**

### **Browser Management**
```bash
# Install/update all browsers
npm run install:browsers
npx playwright install

# Install specific browser
npx playwright install chromium
npx playwright install firefox
npx playwright install webkit
```

### **Code Quality**
```bash
# Lint tests and pages
npm run lint

# Fix linting issues automatically
npm run lint:fix

# Format code with Prettier
npm run format

# Check formatting
npm run format:check
```

### **API Testing Utilities**
```bash
# Discover APIs from Swagger
npm run api:discover

# Discover APIs in staging
npm run api:discover:staging

# Discover APIs in production
npm run api:discover:production
```

## 📱 **Device and Viewport Testing**

### **Pre-configured Devices**
```bash
# Mobile devices
npx playwright test --project="Mobile Chrome"
npx playwright test --project="Mobile Safari"

# Tablet
npx playwright test --project="tablet"

# Desktop browsers with custom viewports
npx playwright test --project=chromium  # 1920x1080
```

### **Custom Viewport Testing**
```javascript
// In your test files
test('custom viewport test', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  // Your test code
});
```

## 🔍 **Debugging and Development**

### **Debug Options**
```bash
# Debug specific test
npx playwright test tests/demo.spec.ts --debug

# Debug in headed mode
npx playwright test tests/demo.spec.ts --headed --debug

# Debug with UI
npx playwright test tests/demo.spec.ts --ui

# Pause on failure
npx playwright test --headed --pause-on-failure
```

### **Development Mode**
```bash
# Watch mode (re-run tests on file changes)
npx playwright test --watch

# Update snapshots
npx playwright test --update-snapshots
```

## 📋 **Example Workflows**

### **Quick Smoke Test**
```bash
# Run core functionality tests quickly
npx playwright test tests/demo.spec.ts --project=chromium
```

### **Full Regression Suite**
```bash
# Run all tests across all browsers
npx playwright test --project=chromium --project=firefox --project=webkit
```

### **Mobile-First Testing**
```bash
# Focus on mobile experience
npx playwright test --project="Mobile Chrome" --project="Mobile Safari"
```

### **API-First Testing**
```bash
# Test backend functionality
npx playwright test tests/api/ --project=chromium
```

### **Accessibility Testing**
```bash
# Comprehensive accessibility check
npx playwright test tests/accessibility/ --project=chromium
```

### **Performance Testing**
```bash
# Performance and load time testing
npx playwright test tests/performance/ --project=chromium
```

## 🚨 **Troubleshooting**

### **Common Issues and Solutions**

#### **Tests Not Running**
```bash
# Check Playwright installation
npx playwright --version

# Reinstall browsers
npx playwright install --force
```

#### **Browser Launch Issues**
```bash
# Run in headed mode to see errors
npx playwright test --headed

# Check system dependencies
npx playwright install-deps
```

#### **Test Failures**
```bash
# Run with verbose logging
DEBUG=pw:* npx playwright test

# Generate detailed trace
npx playwright test --trace=on
```

#### **Performance Issues**
```bash
# Reduce parallelization
npx playwright test --workers=1

# Skip heavy tests
npx playwright test --grep-invert "performance"
```

## 🎯 **Project-Specific Commands**

### **Ready-to-Use Commands for RubicoTech Project**
```bash
# Quick verification (recommended first run)
npx playwright test tests/demo.spec.ts --project=chromium --headed

# Homepage functionality check
npx playwright test tests/homepage.spec.ts --project=chromium

# Cross-browser compatibility
npx playwright test tests/demo.spec.ts --project=chromium --project=firefox

# Mobile responsiveness
npx playwright test tests/demo.spec.ts --project="Mobile Chrome"

# API functionality (when configured)
npx playwright test tests/api/ --project=chromium

# Full test suite with reports
npx playwright test --reporter=html && npx playwright show-report

# CI/CD pipeline simulation
npm run test:ci
```

## 📈 **Best Practices**

### **For Development**
1. Always run `tests/demo.spec.ts` first to verify setup
2. Use `--headed` mode when writing new tests
3. Use `--debug` for troubleshooting failing tests
4. Run tests on multiple browsers before pushing code

### **For CI/CD**
1. Use `npm run test:ci` for pipeline integration
2. Always generate JUnit reports for test result tracking
3. Use `--workers=1` in containerized environments
4. Set appropriate timeouts for network-dependent tests

### **For Team Collaboration**
1. Keep `TESTING_GUIDE.md` updated with new test patterns
2. Use consistent naming conventions for test files
3. Document any environment-specific configurations
4. Share screenshots/videos of failing tests for debugging

## 📚 **Additional Resources**

- [Official Playwright Documentation](https://playwright.dev)
- [Playwright Best Practices](https://playwright.dev/docs/best-practices)
- [Test Configuration Reference](https://playwright.dev/docs/test-configuration)
- [CI/CD Integration Guide](https://playwright.dev/docs/ci)

## 📝 **Current Project Status**

### ✅ **Working Features**
- ✅ Basic Playwright setup
- ✅ Demo tests (`tests/demo.spec.ts`)
- ✅ Multi-browser configuration (Chrome, Firefox, Safari)
- ✅ Mobile and tablet device emulation
- ✅ HTML reporting
- ✅ Screenshot and video capture
- ✅ TypeScript support

### ⚠️ **Needs Attention**
- ⚠️ Some page object files have merge conflicts
- ⚠️ Allure reporting setup incomplete
- ⚠️ Some original tests may need updates

### 🎯 **Next Steps**
1. Fix merge conflicts in page object files
2. Complete Allure reporting integration
3. Add more comprehensive test coverage
4. Set up CI/CD pipeline integration

---

**💡 Tip**: Start with `npx playwright test tests/demo.spec.ts --headed` to see your tests in action!