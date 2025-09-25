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

## 📋 Prerequisites

- Node.js 18 or higher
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
```

## 📊 Test Reports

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

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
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