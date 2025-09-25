# Contributing to Playwright Automation Framework

Thank you for your interest in contributing to our Playwright automation framework! This document provides guidelines and instructions for contributing to the project.

## 🚀 Getting Started

### Prerequisites

- Node.js 18 or higher
- npm or yarn
- Git
- Basic knowledge of TypeScript and Playwright

### Setup Development Environment

1. Fork the repository
2. Clone your fork:
   ```bash
   git clone https://github.com/YOUR_USERNAME/playwright-automation.git
   cd playwright-automation
   ```

3. Install dependencies:
   ```bash
   npm install
   npx playwright install
   ```

4. Set up Git hooks:
   ```bash
   git config core.hooksPath .githooks
   ```

5. Run tests to ensure everything works:
   ```bash
   npm test
   ```

## 📝 Development Guidelines

### Code Style

- **TypeScript**: All new code should be written in TypeScript
- **ESLint**: Follow the project's ESLint configuration
- **Prettier**: Use Prettier for code formatting
- **Naming Conventions**:
  - Use PascalCase for classes and interfaces
  - Use camelCase for variables and functions
  - Use UPPER_SNAKE_CASE for constants
  - Use descriptive names for test cases

### File Structure

```
├── pages/              # Page Object Models
├── tests/              # Test specifications
│   └── utils/          # Test utilities
├── docs/               # Documentation
├── .github/            # GitHub workflows
├── .githooks/          # Git hooks
```

### Page Object Model Guidelines

1. **Extend BasePage**: All page objects should extend `BasePage`
2. **Interface for Selectors**: Define selectors using TypeScript interfaces
3. **Method Naming**: Use descriptive method names (e.g., `clickLoginButton()`)
4. **Return Types**: Always specify return types for methods
5. **Error Handling**: Include proper error handling for element interactions

Example:
```typescript
export class ExamplePage extends BasePage {
  private selectors: ExamplePageSelectors = {
    submitButton: '[data-testid="submit-btn"]',
    errorMessage: '.error-message'
  };

  async submitForm(): Promise<void> {
    await this.click(this.selectors.submitButton);
  }

  async getErrorMessage(): Promise<string | null> {
    return await this.getText(this.selectors.errorMessage);
  }
}
```

### Test Writing Guidelines

1. **Descriptive Test Names**: Test names should clearly describe what is being tested
2. **Allure Annotations**: Include comprehensive Allure annotations
3. **Test Structure**: Follow AAA pattern (Arrange, Act, Assert)
4. **Independent Tests**: Each test should be independent and able to run in isolation
5. **Data Management**: Use test data factories for consistent test data

Example:
```typescript
test('should display error message for invalid login credentials', async ({ page }) => {
  await allure.description('Verify error handling for invalid login attempts');
  await allure.tag('negative', 'authentication');
  await allure.severity('critical');
  
  await allure.step('Navigate to login page', async () => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
  });
  
  await allure.step('Enter invalid credentials', async () => {
    await loginPage.login('invalid@email.com', 'wrongpassword');
  });
  
  await allure.step('Verify error message is displayed', async () => {
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain('Invalid credentials');
  });
});
```

## 🔄 Git Workflow

### Branch Naming

- `feature/description`: New features
- `bugfix/description`: Bug fixes
- `hotfix/description`: Critical fixes
- `docs/description`: Documentation updates
- `refactor/description`: Code refactoring

### Commit Messages

Follow conventional commit format:

```
type(scope): description

body (optional)

footer (optional)
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Build process or auxiliary tool changes

Examples:
```
feat(auth): add two-factor authentication support

fix(homepage): resolve navigation menu responsiveness issue

docs(readme): update installation instructions

test(login): add negative test cases for invalid credentials
```

### Pull Request Process

1. **Create Feature Branch**:
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make Changes**: Implement your changes following the guidelines

3. **Run Tests**: Ensure all tests pass
   ```bash
   npm test
   npm run test:allure
   ```

4. **Commit Changes**: Use conventional commit format

5. **Push Branch**:
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Create Pull Request**:
   - Use the pull request template
   - Include screenshots for UI changes
   - Reference related issues
   - Add appropriate labels

### Pull Request Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] All existing tests pass
- [ ] New tests added for new functionality
- [ ] Manual testing completed

## Screenshots (if applicable)
Include screenshots for UI changes

## Checklist
- [ ] Code follows project style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex code
- [ ] Documentation updated
- [ ] No new warnings introduced
```

## 🧪 Testing Guidelines

### Test Categories

- **Smoke Tests**: Critical functionality tests
- **Regression Tests**: Comprehensive test coverage
- **Integration Tests**: End-to-end user workflows
- **Visual Tests**: UI/UX validation

### Test Data Management

1. **Use Factories**: Create test data factories for consistent data
2. **Environment Variables**: Use environment variables for configuration
3. **Mock Data**: Prefer mock data over real data when possible
4. **Clean Up**: Clean up test data after test execution

### Performance Considerations

1. **Parallel Execution**: Design tests for parallel execution
2. **Resource Management**: Properly manage browser resources
3. **Wait Strategies**: Use appropriate wait strategies
4. **Test Isolation**: Ensure tests don't interfere with each other

## 📊 Reporting and Documentation

### Allure Reporting

- Include epic, feature, and story annotations
- Add appropriate severity levels
- Use step annotations for detailed reporting
- Attach screenshots for visual validation

### Documentation

- Update README.md for new features
- Add JSDoc comments for complex functions
- Update setup guides for new requirements
- Include examples in documentation

## 🐛 Issue Reporting

### Bug Reports

Include:
- Clear description of the issue
- Steps to reproduce
- Expected vs actual behavior
- Screenshots/videos if applicable
- Environment details (browser, OS, etc.)
- Logs or error messages

### Feature Requests

Include:
- Clear description of the requested feature
- Use case and justification
- Acceptance criteria
- Implementation suggestions (optional)

## 📞 Getting Help

- Create an issue for questions
- Check existing documentation
- Review similar implementations in the codebase
- Ask questions in pull request comments

## 🎉 Recognition

Contributors will be recognized in:
- CONTRIBUTORS.md file
- Release notes for significant contributions
- Project documentation

Thank you for contributing to our automation framework! 🚀
