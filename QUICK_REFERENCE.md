# 🎯 Playwright Quick Reference

## ⚡ Essential Commands

```bash
# First time setup
npm install && npx playwright install

# Quick test (verify setup)
npx playwright test tests/demo.spec.ts --headed

# All tests
npm test

# Debug mode
npm run test:debug
```

## 🚀 Common Test Commands

| Command | Description |
|---------|-------------|
| `npm test` | Run all tests |
| `npm run test:headed` | Show browser while testing |
| `npm run test:ui` | Interactive test runner |
| `npm run test:debug` | Step-by-step debugging |
| `npm run test:report` | View test results |

## 🎯 Specific Test Types

| Command | Description |
|---------|-------------|
| `npm run test:home` | Homepage tests |
| `npm run test:api` | API tests |
| `npm run test:accessibility` | Accessibility tests |
| `npm run test:performance` | Performance tests |
| `npm run test:mobile` | Mobile tests |

## 🌐 Browser Selection

| Command | Description |
|---------|-------------|
| `npm run test:chrome` | Chrome only |
| `npm run test:firefox` | Firefox only |
| `npm run test:safari` | Safari only |
| `npx playwright test --project=chromium` | Chromium project |
| `npx playwright test --project="Mobile Chrome"` | Mobile Chrome |

## 🔧 Advanced Options

| Option | Description | Example |
|--------|-------------|---------|
| `--headed` | Show browser | `npx playwright test --headed` |
| `--debug` | Debug mode | `npx playwright test --debug` |
| `--ui` | Test UI | `npx playwright test --ui` |
| `--grep` | Filter tests | `npx playwright test --grep "login"` |
| `--workers` | Parallel tests | `npx playwright test --workers=1` |
| `--retries` | Retry failed | `npx playwright test --retries=2` |
| `--reporter` | Report type | `npx playwright test --reporter=html` |

## 📊 Reporting

| Command | Description |
|---------|-------------|
| `npx playwright show-report` | View HTML report |
| `npm run test:report` | Same as above |
| `npm run clean:reports` | Clean reports |
| `npx playwright test --reporter=line` | Terminal output |

## 🐛 Troubleshooting

| Issue | Solution |
|-------|---------|
| Tests not running | `npx playwright install --force` |
| Browser issues | `npx playwright install-deps` |
| Debug failures | `npx playwright test --debug` |
| See full logs | `DEBUG=pw:* npx playwright test` |

## 📱 Device Testing

| Device | Command |
|--------|---------|
| Mobile Chrome | `npx playwright test --project="Mobile Chrome"` |
| Mobile Safari | `npx playwright test --project="Mobile Safari"` |
| Tablet | `npx playwright test --project="tablet"` |
| Desktop | `npx playwright test --project=chromium` |

## 🎭 Quick Examples

```bash
# Run one test file in Chrome, show browser
npx playwright test tests/demo.spec.ts --project=chromium --headed

# Run API tests only
npx playwright test tests/api/ --reporter=line

# Run tests and show report
npm test && npm run test:report

# Debug failing test
npx playwright test tests/homepage.spec.ts --debug

# Mobile testing
npx playwright test --project="Mobile Chrome" --headed
```

## 📖 More Information

- **Full Guide**: [TESTING_GUIDE.md](./TESTING_GUIDE.md)
- **Project Info**: [README.md](./README.md)
- **Working Example**: `tests/demo.spec.ts`

---
💡 **Tip**: Start with `npx playwright test tests/demo.spec.ts --headed` to see tests in action!