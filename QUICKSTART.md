# Quick Start Guide - Rubico Tech Testing Framework

## ⚡ Quick Setup (5 minutes)

```bash
# 1. Navigate to the project
cd rubicotech-playwright-tests

# 2. Install dependencies (if not already done)
npm install

# 3. Install browsers
npm run install:browsers

# 4. Create environment file
cp .env.example .env

# 5. Run your first test
npm run test:usability
```

## 🧪 Common Test Commands

```bash
# Run all tests
npm test

# Run specific test types
npm run test:usability      # Navigation, forms, UX
npm run test:accessibility  # WCAG compliance, keyboard nav
npm run test:performance    # Load times, Core Web Vitals
npm run test:visual        # Screenshots, visual regression

# Run on specific browsers
npm run test:chrome        # Chrome only
npm run test:firefox       # Firefox only
npm run test:safari        # Safari only

# Debug mode (visible browser)
npm run test:headed

# Interactive debugging
npm run test:debug
```

## 📊 View Results

```bash
# Open HTML report
npm run test:report

# Reports are saved in:
# - reports/html/index.html (Interactive HTML report)
# - reports/json/results.json (JSON data)
# - reports/junit/results.xml (CI/CD integration)
```

## 🔍 What Gets Tested

### ✅ Usability & UX
- Navigation across all pages
- Button clicks and interactions  
- Form submissions (without actually submitting)
- Mobile responsiveness
- Browser back/forward functionality

### ✅ Accessibility
- WCAG 2.1 compliance
- Keyboard navigation
- Screen reader compatibility
- Color contrast validation
- Image alt text verification

### ✅ Performance
- Page load times (< 5 seconds)
- Core Web Vitals (LCP, CLS, FID)
- Image optimization
- Network request efficiency
- Mobile performance

### ✅ Visual Testing
- Cross-browser consistency
- Responsive design validation
- Component screenshots
- Hover states

## 🚀 CI/CD Integration

The framework automatically runs on:
- ✅ Push to main/develop branches
- ✅ Pull requests
- ✅ Daily scheduled runs (2 AM UTC)
- ✅ Manual triggers via GitHub Actions

## 🛠 Customization

### Add New Test
```typescript
// tests/usability/new-feature.spec.ts
import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';

test('should test new feature', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.goto('/');
  
  // Your test logic here
  await expect(page.locator('.new-feature')).toBeVisible();
});
```

### Add New Page Object
```typescript
// pages/NewPage.ts
import { BasePage } from './BasePage';

export class NewPage extends BasePage {
  readonly newElement = this.page.locator('.new-element');
  
  async goto() {
    await super.goto('/new-page/');
  }
  
  async verifyNewFeature() {
    await expect(this.newElement).toBeVisible();
  }
}
```

## 🐛 Troubleshooting

### Common Issues

**Issue**: Test timeout
```bash
# Solution: Increase timeout in .env
TIMEOUT=60000
```

**Issue**: Element not found
```bash
# Solution: Check selectors in page objects, add waits
await this.page.waitForSelector('.element');
```

**Issue**: Visual test differences
```bash
# Solution: Update baseline screenshots
npm run test:visual -- --update-snapshots
```

### Debug Failed Tests
1. Check HTML report: `npm run test:report`
2. Look at screenshots in `test-results/`
3. Watch videos of failures
4. Run in debug mode: `npm run test:debug`

## 📈 Best Practices

1. **Run tests locally** before committing
2. **Use descriptive test names** for easy identification
3. **Keep tests independent** - each should be able to run alone
4. **Update baselines** when UI changes are intentional
5. **Monitor performance thresholds** in CI/CD

## 🎯 Next Steps

1. Customize `.env` file for your needs
2. Add tests for new features as they're developed
3. Set up Slack/email notifications for CI failures
4. Integrate with your deployment pipeline
5. Monitor performance trends over time

## 📞 Need Help?

- Check the full [README.md](README.md) for detailed documentation
- Review [Playwright documentation](https://playwright.dev/)
- Create GitHub issues for bugs or feature requests

---

**Happy Testing! 🎉**