# API Testing with Swagger Integration

This directory contains comprehensive API testing utilities for [thefreedomfight.org](https://admin.thefreedomfight.org/api-documentation/v1).

## 🚀 Quick Start

### 1. Run API Discovery

```bash
# Discover and analyze the API
npm run api:discover

# For specific environments
npm run api:discover:staging
npm run api:discover:production
```

### 2. Run API Tests

```bash
# Run all API tests
npm run test:api

# Run authentication tests only
npm run test:api:auth

# Run Swagger discovery tests
npm run test:api:discovery

# Run tests for specific environment
npm run test:api:staging
npm run test:api:production
```

## 📁 Structure

```
api/
├── APIClient.ts              # Main API client with Axios
├── services/                 # API service classes
│   ├── AuthService.ts        # Authentication operations
│   └── UserService.ts        # User management operations
├── utils/                    # Utilities
│   └── SwaggerAnalyzer.ts    # Swagger spec analysis
├── config/                   # Configuration
│   └── api.config.ts         # Environment configs
├── generated/                # Auto-generated files
│   └── swagger-analysis.json # Swagger analysis output
└── reports/                  # Discovery reports
    └── api-discovery-*.json  # Timestamped reports
```

## 🔧 Configuration

The API configuration is defined in `api/config/api.config.ts`:

```typescript
environments: {
  staging: {
    baseURL: 'https://admin.thefreedomfight.org/api',
    swaggerURL: 'https://admin.thefreedomfight.org/api-documentation/v1',
    timeout: 30000,
    retries: 2
  },
  production: {
    baseURL: 'https://app.thefreedomfight.org/api',
    swaggerURL: 'https://admin.thefreedomfight.org/api-documentation/v1',
    timeout: 45000,
    retries: 3
  }
}
```

## 📊 Swagger Integration

### Automatic API Discovery

The framework automatically:
1. **Loads Swagger specification** from the configured URL
2. **Analyzes endpoints** and generates test cases
3. **Discovers available endpoints** by probing common paths
4. **Validates security schemes** and authentication methods
5. **Generates comprehensive reports** with findings

### Manual Discovery

```bash
# Run discovery script directly
npx ts-node scripts/discover-api.ts

# With specific environment
TEST_ENV=production npx ts-node scripts/discover-api.ts
```

## 🧪 API Testing Features

### Authentication Service (`AuthService.ts`)
- ✅ User login/logout
- ✅ User registration
- ✅ Token validation
- ✅ Password reset
- ✅ Comprehensive error handling

### User Service (`UserService.ts`)
- ✅ Get user profile
- ✅ Update user information
- ✅ User management (admin)
- ✅ User search
- ✅ Role management

### Test Coverage
- ✅ **Positive test cases** - Valid scenarios
- ✅ **Negative test cases** - Error handling
- ✅ **Security testing** - Authentication/authorization
- ✅ **Schema validation** - Response structure
- ✅ **Performance testing** - Response times

## 📋 Example Usage

### Basic API Client Usage

```typescript
import { APIClient } from './APIClient';
import { AuthService } from './services/AuthService';

// Initialize client
const apiClient = new APIClient('https://admin.thefreedomfight.org/api');
const authService = new AuthService(apiClient);

// Login
const response = await authService.login({
  email: 'user@example.com',
  password: 'password'
});

// Use token for authenticated requests
apiClient.setAuthToken(response.token);
```

### Swagger Analysis

```typescript
import { SwaggerAnalyzer } from './utils/SwaggerAnalyzer';

const analyzer = new SwaggerAnalyzer(apiClient);
const analysis = await analyzer.loadAndAnalyzeSwagger(swaggerUrl);

// Generate test cases
const testCases = analyzer.generateTestCases(analysis);

// Discover endpoints
const endpoints = await analyzer.discoverAPIEndpoints(baseUrl);
```

### Writing Custom API Tests

```typescript
import { test, expect } from '@playwright/test';
import { allure } from 'allure-playwright';
import { APIClient } from '../api/APIClient';

test('should test custom endpoint', async () => {
  await allure.description('Test custom API endpoint');
  await allure.tag('api', 'custom');
  
  const apiClient = new APIClient(baseURL);
  
  await allure.step('Make API request', async () => {
    const response = await apiClient.get('/custom/endpoint');
    expect(response.status).toBe(200);
  });
});
```

## 🔍 Swagger URL Information

**Current Swagger Documentation**: https://admin.thefreedomfight.org/api-documentation/v1

This URL provides:
- 📋 Interactive API documentation
- 🔧 Endpoint specifications
- 📊 Request/response schemas
- 🔐 Authentication requirements
- 🧪 Try-it-out functionality

## 🚨 Troubleshooting

### Common Issues

1. **Swagger spec not loading**:
   ```bash
   # Check if the URL is accessible
   curl -I https://admin.thefreedomfight.org/api-documentation/v1
   ```

2. **Authentication failures**:
   ```bash
   # Verify test credentials in test-data/users.json
   # Check API base URL configuration
   ```

3. **Endpoint discovery issues**:
   ```bash
   # Run discovery with verbose logging
   DEBUG=true npm run api:discover
   ```

### Debug Mode

Enable detailed logging:

```bash
# Set debug environment variable
DEBUG=api:* npm run test:api

# Or run specific debug command
npm run test:debug -- tests/api/
```

## 📈 Reports and Analytics

### Discovery Reports

Generated in `api/reports/` with format:
```
api-discovery-{environment}-{timestamp}.json
```

Contains:
- 📊 API analysis summary
- 📡 Discovered endpoints
- 🧪 Generated test cases
- 🔐 Security scheme analysis
- 📋 Schema information

### Allure Integration

API tests include comprehensive Allure reporting:
- 📈 Test execution analytics
- 🔍 Step-by-step request/response details
- 📊 Performance metrics
- 🏷️ Categorized by tags (auth, users, etc.)

## 🔄 CI/CD Integration

The API tests are integrated with:
- ✅ **Jenkins pipeline** (Jenkinsfile)
- ✅ **GitHub Actions** (.github/workflows/)
- ✅ **Allure reporting**
- ✅ **Multiple environments**

### Environment Variables

Set these for CI/CD:
```bash
TEST_ENV=staging|production
API_BASE_URL=https://admin.thefreedomfight.org/api
DEBUG=true|false
```

## 🤝 Contributing

When adding new API tests:

1. **Follow existing patterns** in service classes
2. **Add comprehensive Allure annotations**
3. **Include both positive and negative test cases**
4. **Update test data** in `test-data/` directory
5. **Document new endpoints** in this README

## 📞 Support

For API testing issues:
- 🐛 Check existing test reports in `api/reports/`
- 🔍 Run discovery script for latest API analysis
- 📋 Review Swagger documentation
- 💬 Create issue with full error details
