# Playwright Automation Framework with Allure Reporting

A comprehensive TypeScript-based Playwright automation framework with Page Object Model (POM) pattern, Allure reporting, and Jenkins CI/CD integration for testing [app.thefreedomfight.org](https://app.thefreedomfight.org).

## 🚀 Features

- **TypeScript Support**: Full TypeScript implementation with type safety
- **Page Object Model**: Organized page objects for maintainable test code
- **Cross-Browser Testing**: Support for Chromium, Firefox, and WebKit
- **Mobile Testing**: Responsive design testing on various viewports
- **Allure Reporting**: Rich test reports with steps, attachments, and analytics
- **Jenkins Integration**: Complete CI/CD pipeline with parameterized builds
- **Multiple Reporters**: HTML, JUnit, and Allure reports
- **Screenshot Capture**: Automatic screenshots on failures and test steps
- **Parallel Execution**: Run tests in parallel for faster feedback

## 📋 Prerequisites

- Node.js 18 or higher
- npm or yarn
- Git

## 🛠️ Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd playwright-automation
```

2. Install dependencies:
```bash
npm install
```

3. Install Playwright browsers:
```bash
npx playwright install
```

## 📁 Project Structure

```
playwright-automation/
├── pages/                    # Page Object Models
│   ├── BasePage.ts          # Base page with common methods
│   ├── HomePage.ts          # Home page object
│   └── LoginPage.ts         # Login page object
├── tests/                   # Test specifications
│   ├── utils/               # Test utilities
│   │   └── testUtils.ts     # Helper functions
│   ├── homepage.spec.ts     # Home page tests
│   └── loginpage.spec.ts    # Login page tests
├── docs/                    # Documentation
│   └── jenkins-setup.md     # Jenkins setup guide
├── screenshots/             # Test screenshots
├── test-results/           # Test results and artifacts
├── allure-results/         # Allure raw results
├── allure-report/          # Generated Allure reports
├── playwright.config.ts    # Playwright configuration
├── tsconfig.json          # TypeScript configuration
├── allure.config.js       # Allure configuration
├── Jenkinsfile            # Jenkins pipeline
└── package.json           # Project dependencies
```

## 🧪 Running Tests

### Local Execution

```bash
# Run all tests
npm test

# Run tests in headed mode
npm run test:headed

# Run specific test files
npm run test:home
npm run test:login

# Run tests with Playwright UI
npm run test:ui

# Debug tests
npm run test:debug
```

### With Allure Reporting

```bash
# Run tests and generate Allure report
npm run test:allure

# Generate Allure report only
npm run allure:generate

# Serve Allure report
npm run allure:serve

# Open existing Allure report
npm run allure:open
```

### Clean Reports

```bash
# Clean all reports and artifacts
npm run clean:reports
```

## 📊 Test Reports

### Allure Reports

Allure provides comprehensive test reporting with:

- **Test execution overview** with pass/fail statistics
- **Test steps** with detailed execution flow
- **Screenshots** and attachments
- **Test history** and trends
- **Environment information**
- **Test categorization** by severity, features, and stories

Features included in our tests:
- Epic, Feature, and Story organization
- Severity levels (critical, normal, minor)
- Tags for categorization
- Step-by-step execution details
- Parameter logging
- Screenshot attachments

### HTML Reports

Standard Playwright HTML reports with:
- Test execution timeline
- Screenshots and videos
- Trace files for debugging
- Cross-browser results

## 🏗️ Jenkins Integration

### Pipeline Features

The Jenkins pipeline includes:

- **Parameterized builds** for browser, environment, and test selection
- **Multi-stage execution** with dependency installation, testing, and reporting
- **Parallel report publishing** (Allure, HTML, JUnit)
- **Artifact archiving** for screenshots and test results
- **Build notifications** and result summaries

### Pipeline Parameters

- `BROWSER`: Choose browser (chromium, firefox, webkit, all)
- `TEST_ENV`: Environment (staging, production)
- `HEADED_MODE`: Run tests in headed mode (true/false)
- `TEST_GREP`: Filter tests by pattern

### Setup Instructions

See [docs/jenkins-setup.md](docs/jenkins-setup.md) for detailed Jenkins configuration.

## 📝 Writing Tests

### Test Structure with Allure

```typescript
import { test, expect, Page } from '@playwright/test';
import { allure } from 'allure-playwright';
import { HomePage } from '../pages/HomePage';

test.describe('Feature Tests', () => {
  test('should verify functionality', async ({ page }: { page: Page }) => {
    await allure.description('Test description');
    await allure.tag('smoke', 'critical');
    await allure.severity('critical');
    await allure.epic('Web Application');
    await allure.feature('Feature Name');
    await allure.story('User Story');
    
    await allure.step('Step description', async () => {
      // Test implementation
      const homePage = new HomePage(page);
      await homePage.navigate();
      
      // Add parameters
      await allure.parameter('URL', page.url());
      
      // Assertions
      expect(await homePage.isLogoVisible()).toBeTruthy();
    });
  });
});
```

### Page Object Structure

```typescript
import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ExamplePage extends BasePage {
  private selectors = {
    element: 'selector'
  };

  constructor(page: Page) {
    super(page);
  }

  async performAction(): Promise<void> {
    await this.click(this.selectors.element);
  }
}
```

## 🔧 Configuration

### Playwright Configuration

Key configurations in `playwright.config.ts`:

- **Base URL**: Application under test URL
- **Browsers**: Multiple browser support
- **Reporters**: Allure, HTML, and JUnit reporting
- **Screenshots**: Failure capture
- **Videos**: Test execution recording
- **Timeouts**: Global and test-specific timeouts

### Allure Configuration

Custom Allure settings in `allure.config.js`:

- **Categories**: Test result categorization
- **Environment Info**: Test execution context
- **Links**: Integration with issue trackers
- **Output Settings**: Report generation options

## 🔍 Best Practices

### Test Organization

1. **Use descriptive test names** that explain the expected behavior
2. **Group related tests** using `test.describe()`
3. **Add proper Allure annotations** for better reporting
4. **Use Page Objects** for element interactions
5. **Include appropriate assertions** with meaningful error messages

### Page Objects

1. **Inherit from BasePage** for common functionality
2. **Use interfaces** for selector definitions
3. **Implement proper typing** for all methods
4. **Keep methods focused** on single responsibilities
5. **Add error handling** for element interactions

### Reporting

1. **Add test descriptions** for clarity
2. **Use appropriate severity levels** (critical, normal, minor)
3. **Tag tests properly** for filtering and organization
4. **Include screenshots** for visual validation
5. **Log parameters** for debugging

## 🐛 Troubleshooting

### Common Issues

1. **Browser installation failures**:
   ```bash
   npx playwright install --with-deps
   ```

2. **TypeScript compilation errors**:
   ```bash
   npx tsc --noEmit
   ```

3. **Permission issues**:
   ```bash
   chmod +x node_modules/.bin/playwright
   ```

4. **Port conflicts**:
   Update `baseURL` in `playwright.config.ts`

### Debug Mode

```bash
# Run with debug mode
npm run test:debug

# Enable trace recording
npx playwright test --trace on

# Show trace viewer
npx playwright show-trace trace.zip
```

## 📈 Continuous Integration

### GitHub Actions (Optional)

```yaml
name: Playwright Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npm test
      - uses: actions/upload-artifact@v3
        with:
          name: allure-results
          path: allure-results/
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Implement changes with tests
4. Ensure all tests pass
5. Submit a pull request

## 📄 License

This project is licensed under the ISC License.

## 📞 Support

For questions and support:
- Create an issue in the repository
- Check the [Jenkins setup guide](docs/jenkins-setup.md)
- Review Playwright documentation
- Consult Allure reporting docs
