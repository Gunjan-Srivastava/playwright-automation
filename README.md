<<<<<<< HEAD
# Rubico Tech Website Testing Framework

A comprehensive Playwright-based testing framework for automated usability, accessibility, performance, and visual regression testing of the Rubico Tech website.

## 🚀 Features

- **Comprehensive Testing Suites**
  - Usability & User Experience Testing
  - Accessibility & WCAG Compliance Testing  
  - Performance & Core Web Vitals Testing
  - Visual Regression Testing
  - Cross-browser Testing (Chrome, Firefox, Safari)
  - Mobile & Responsive Design Testing

- **Advanced Testing Capabilities**
  - Page Object Model Architecture
  - Multi-browser & Multi-device Testing
  - Screenshot & Video Recording on Failures
  - Detailed HTML & JSON Reports
  - CI/CD Integration with GitHub Actions
  - Lighthouse Performance Auditing
=======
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
>>>>>>> 063afb85181e5a23ce105fa4105a0df55f0ea339

## 📋 Prerequisites

- Node.js 18 or higher
<<<<<<< HEAD
- npm 8 or higher

## 🛠 Installation

1. Clone or download this testing framework
2. Install dependencies:
   ```bash
   npm install
   ```

3. Install Playwright browsers:
   ```bash
   npm run install:browsers
   ```

4. Create environment configuration:
   ```bash
   cp .env.example .env
   ```

## 🔧 Configuration

Edit the `.env` file to customize test settings:

```env
BASE_URL=https://rubicotech.in
HEADED=false
TIMEOUT=30000
MAX_LOAD_TIME=5000
SCREENSHOT_ON_FAILURE=true
```

## 🏃‍♂️ Running Tests

### All Tests
```bash
npm test
```

### Specific Test Suites
```bash
# Usability tests
npm run test:usability

# Accessibility tests
npm run test:accessibility

# Performance tests
npm run test:performance

# Visual regression tests
npm run test:visual
```

### Browser-Specific Tests
```bash
# Chrome only
npm run test:chrome

# Firefox only
npm run test:firefox

# Safari only
npm run test:safari
```

### Mobile Testing
```bash
npm run test:mobile
```

### Debug Mode
```bash
# Run in headed mode with debugging
npm run test:debug

# Interactive UI mode
npm run test:ui
=======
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
>>>>>>> 063afb85181e5a23ce105fa4105a0df55f0ea339
```

## 📊 Test Reports

<<<<<<< HEAD
After running tests, reports are generated in multiple formats:

- **HTML Report**: `reports/html/index.html`
- **JSON Report**: `reports/json/results.json`
- **JUnit Report**: `reports/junit/results.xml`

View the HTML report:
```bash
npm run test:report
```

## 🧪 Test Structure

```
tests/
├── usability/          # User experience & navigation tests
│   ├── homepage.spec.ts
│   └── navigation.spec.ts
├── accessibility/       # WCAG compliance & keyboard navigation tests
│   └── accessibility.spec.ts
├── performance/         # Load time & Core Web Vitals tests
│   └── performance.spec.ts
└── visual/             # Visual regression tests
    └── visual.spec.ts

pages/                  # Page Object Model classes
├── BasePage.ts         # Common functionality
├── HomePage.ts         # Homepage-specific methods
├── AboutPage.ts        # About page methods
├── TechnologiesPage.ts # Technologies page methods
└── CareersPage.ts      # Careers page methods
```

## 🎯 Test Coverage

### Usability Tests
- ✅ Navigation functionality across all pages
- ✅ Button and link interactions
- ✅ Form handling and validation
- ✅ Mobile responsiveness
- ✅ Browser back/forward navigation
- ✅ Logo navigation
- ✅ CTA button effectiveness
- ✅ Content accessibility and readability

### Accessibility Tests
- ✅ WCAG 2.1 compliance
- ✅ Keyboard navigation support
- ✅ Screen reader compatibility
- ✅ Color contrast validation
- ✅ Image alt text verification
- ✅ Form label association
- ✅ Heading hierarchy validation
- ✅ Focus management

### Performance Tests
- ✅ Page load time measurements
- ✅ Core Web Vitals (LCP, CLS, FID)
- ✅ Image optimization checks
- ✅ Network request analysis
- ✅ Font loading optimization
- ✅ Memory usage monitoring
- ✅ Mobile performance testing
- ✅ Concurrent user simulation

### Visual Tests
- ✅ Cross-browser visual consistency
- ✅ Responsive design validation
- ✅ Component-level screenshots
- ✅ Hover state verification
- ✅ Dark/light theme testing
- ✅ Print style validation

## 🔄 Continuous Integration

The framework includes GitHub Actions workflows for:

- **Automated testing** on push/PR
- **Scheduled daily runs**
- **Multi-browser testing matrix**
- **Lighthouse performance auditing**
- **Security dependency scanning**
- **Artifact collection** for failed tests

### Manual CI Trigger

Run tests manually through GitHub Actions:
1. Go to Actions tab in GitHub
2. Select "Rubico Tech Website Testing" workflow
3. Click "Run workflow"
4. Choose test type and browser

## 📈 Monitoring & Alerts

The framework supports integration with:
- Slack notifications (configure webhook in GitHub secrets)
- Email alerts for test failures
- Performance regression alerts
- Accessibility compliance monitoring

## 🐛 Debugging

### Local Debugging
```bash
# Debug specific test
npx playwright test tests/usability/homepage.spec.ts --debug

# Run with browser visible
HEADED=true npm test

# Generate traces
npm run test:debug
```

### CI Debugging
- Check GitHub Actions logs
- Download test artifacts from failed runs
- Review screenshots and videos
- Analyze performance reports

## 🔧 Customization

### Adding New Tests
1. Create test file in appropriate directory
2. Import required page objects
3. Follow existing test patterns
4. Update CI configuration if needed

### Adding New Pages
1. Create page object in `pages/` directory
2. Extend `BasePage` class
3. Define page-specific selectors and methods
4. Create corresponding test files

### Modifying Thresholds
Update performance and visual thresholds in:
- `playwright.config.ts` for Playwright settings
- `lighthouserc.js` for Lighthouse thresholds
- `.env` for custom environment thresholds

## 📝 Best Practices

- **Page Object Model**: Use page objects for maintainable tests
- **Explicit Waits**: Always wait for elements before interaction
- **Test Independence**: Each test should be independent
- **Data-Driven Tests**: Use test data files for scalability
- **Meaningful Assertions**: Use descriptive test descriptions
- **Error Handling**: Implement proper error handling and cleanup
=======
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
>>>>>>> 063afb85181e5a23ce105fa4105a0df55f0ea339

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
<<<<<<< HEAD
3. Add tests following existing patterns
4. Ensure all tests pass
5. Submit a pull request

## 📞 Support

For questions or issues:
- Create GitHub issue
- Contact development team
- Check Playwright documentation

## 📄 License

This testing framework is licensed under MIT License.

---

**Last Updated**: December 2024
**Framework Version**: 1.0.0
**Playwright Version**: 1.40.0
=======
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
>>>>>>> 063afb85181e5a23ce105fa4105a0df55f0ea339
