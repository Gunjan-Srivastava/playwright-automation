import { test, expect } from '@playwright/test';
import { allure } from 'allure-playwright';
import { APIClient } from '../../api/APIClient';
import { AuthService, LoginRequest, RegisterRequest } from '../../api/services/AuthService';
import { TestDataProvider } from '../../test-data/TestDataProvider';

test.describe('Authentication API Tests', () => {
  let apiClient: APIClient;
  let authService: AuthService;
  
  test.beforeAll(async () => {
    // Initialize API client with base URL
    const baseURL = process.env.API_BASE_URL || 'https://api.thefreedomfight.org';
    apiClient = new APIClient(baseURL);
    authService = new AuthService(apiClient);
    
    // Load Swagger spec if available
    try {
      const swaggerUrl = `${baseURL}/swagger.json`;
      await apiClient.loadSwaggerSpec(swaggerUrl);
    } catch (error) {
      console.log('Swagger spec not available, continuing with manual API testing');
    }
  });

  test.describe('Login API', () => {
    test('should login with valid credentials', async () => {
      await allure.description('Test successful login with valid user credentials');
      await allure.tag('api', 'authentication', 'positive');
      await allure.severity('critical');
      await allure.epic('API Testing');
      await allure.feature('Authentication');
      await allure.story('User Login');

      const validUser = TestDataProvider.getUsers()[0];
      const loginRequest: LoginRequest = {
        email: validUser.email,
        password: validUser.password
      };

      await allure.step('Perform login request', async () => {
        const response = await authService.login(loginRequest);
        
        await allure.step('Validate login response', async () => {
          expect(response.token).toBeTruthy();
          expect(response.user.email).toBe(loginRequest.email);
          expect(response.expiresIn).toBeGreaterThan(0);
          
          await allure.parameter('Token Length', response.token.length);
          await allure.parameter('User Role', response.user.role);
          await allure.parameter('Expires In', response.expiresIn);
        });
      });
    });

    test('should fail login with invalid credentials', async () => {
      await allure.description('Test login failure with invalid credentials');
      await allure.tag('api', 'authentication', 'negative');
      await allure.severity('critical');
      await allure.epic('API Testing');
      await allure.feature('Authentication');
      await allure.story('Invalid Login');

      const invalidUser = TestDataProvider.getInvalidUsers()[0];
      const loginRequest: LoginRequest = {
        email: invalidUser.email,
        password: invalidUser.password
      };

      await allure.step('Attempt login with invalid credentials', async () => {
        try {
          await authService.login(loginRequest);
          throw new Error('Login should have failed');
        } catch (error: any) {
          await allure.step('Validate error response', async () => {
            expect(error.response.status).toBe(401);
            expect(error.response.data.message).toContain('Invalid');
            
            await allure.parameter('Status Code', error.response.status);
            await allure.parameter('Error Message', error.response.data.message);
          });
        }
      });
    });

    test('should fail login with empty credentials', async () => {
      await allure.description('Test login failure with empty credentials');
      await allure.tag('api', 'authentication', 'negative', 'validation');
      await allure.severity('normal');
      await allure.epic('API Testing');
      await allure.feature('Authentication');
      await allure.story('Empty Credentials');

      const loginRequest: LoginRequest = {
        email: '',
        password: ''
      };

      await allure.step('Attempt login with empty credentials', async () => {
        try {
          await authService.login(loginRequest);
          throw new Error('Login should have failed');
        } catch (error: any) {
          await allure.step('Validate validation error', async () => {
            expect(error.response.status).toBe(400);
            expect(error.response.data.message).toContain('required');
            
            await allure.parameter('Status Code', error.response.status);
            await allure.parameter('Validation Error', error.response.data.message);
          });
        }
      });
    });
  });

  test.describe('Registration API', () => {
    test('should register new user with valid data', async () => {
      await allure.description('Test successful user registration');
      await allure.tag('api', 'authentication', 'registration', 'positive');
      await allure.severity('critical');
      await allure.epic('API Testing');
      await allure.feature('Authentication');
      await allure.story('User Registration');

      const registerRequest: RegisterRequest = {
        email: `test_${Date.now()}@example.com`,
        password: 'SecurePassword123!',
        firstName: 'Test',
        lastName: 'User'
      };

      await allure.step('Perform registration request', async () => {
        const response = await authService.register(registerRequest);
        
        await allure.step('Validate registration response', async () => {
          expect(response.success).toBe(true);
          expect(response.user?.email).toBe(registerRequest.email);
          expect(response.message).toContain('success');
          
          await allure.parameter('Success', response.success);
          await allure.parameter('User ID', response.user?.id || 'N/A');
          await allure.parameter('Message', response.message);
        });
      });
    });

    test('should fail registration with existing email', async () => {
      await allure.description('Test registration failure with existing email');
      await allure.tag('api', 'authentication', 'registration', 'negative');
      await allure.severity('normal');
      await allure.epic('API Testing');
      await allure.feature('Authentication');
      await allure.story('Duplicate Email Registration');

      const existingUser = TestDataProvider.getUsers()[0];
      const registerRequest: RegisterRequest = {
        email: existingUser.email,
        password: 'NewPassword123!',
        firstName: 'Test',
        lastName: 'User'
      };

      await allure.step('Attempt registration with existing email', async () => {
        try {
          await authService.register(registerRequest);
          throw new Error('Registration should have failed');
        } catch (error: any) {
          await allure.step('Validate duplicate email error', async () => {
            expect(error.response.status).toBe(409);
            expect(error.response.data.message).toContain('already exists');
            
            await allure.parameter('Status Code', error.response.status);
            await allure.parameter('Error Message', error.response.data.message);
          });
        }
      });
    });
  });

  test.describe('Token Validation API', () => {
    let authToken: string;

    test.beforeEach(async () => {
      // Login to get a valid token
      const validUser = TestDataProvider.getUsers()[0];
      const loginResponse = await authService.login({
        email: validUser.email,
        password: validUser.password
      });
      authToken = loginResponse.token;
    });

    test('should validate valid token', async () => {
      await allure.description('Test token validation with valid token');
      await allure.tag('api', 'authentication', 'token', 'positive');
      await allure.severity('normal');
      await allure.epic('API Testing');
      await allure.feature('Authentication');
      await allure.story('Token Validation');

      await allure.step('Validate authentication token', async () => {
        const isValid = await authService.validateToken(authToken);
        
        await allure.step('Verify token is valid', async () => {
          expect(isValid).toBe(true);
          await allure.parameter('Token Valid', isValid);
        });
      });
    });

    test('should reject invalid token', async () => {
      await allure.description('Test token validation with invalid token');
      await allure.tag('api', 'authentication', 'token', 'negative');
      await allure.severity('normal');
      await allure.epic('API Testing');
      await allure.feature('Authentication');
      await allure.story('Invalid Token');

      const invalidToken = 'invalid.token.here';

      await allure.step('Validate invalid token', async () => {
        const isValid = await authService.validateToken(invalidToken);
        
        await allure.step('Verify token is invalid', async () => {
          expect(isValid).toBe(false);
          await allure.parameter('Token Valid', isValid);
        });
      });
    });
  });

  test.describe('Password Reset API', () => {
    test('should request password reset for valid email', async () => {
      await allure.description('Test password reset request with valid email');
      await allure.tag('api', 'authentication', 'password-reset', 'positive');
      await allure.severity('normal');
      await allure.epic('API Testing');
      await allure.feature('Authentication');
      await allure.story('Password Reset');

      const validUser = TestDataProvider.getUsers()[0];

      await allure.step('Request password reset', async () => {
        const response = await authService.resetPassword(validUser.email);
        
        await allure.step('Validate reset response', async () => {
          expect(response.success).toBe(true);
          expect(response.message).toContain('reset');
          
          await allure.parameter('Success', response.success);
          await allure.parameter('Message', response.message);
        });
      });
    });

    test('should handle password reset for non-existent email', async () => {
      await allure.description('Test password reset request with non-existent email');
      await allure.tag('api', 'authentication', 'password-reset', 'negative');
      await allure.severity('minor');
      await allure.epic('API Testing');
      await allure.feature('Authentication');
      await allure.story('Password Reset - Invalid Email');

      const nonExistentEmail = 'nonexistent@example.com';

      await allure.step('Request password reset for non-existent email', async () => {
        const response = await authService.resetPassword(nonExistentEmail);
        
        await allure.step('Validate response for non-existent email', async () => {
          // Some APIs return success even for non-existent emails for security
          expect(response).toBeDefined();
          await allure.parameter('Response', JSON.stringify(response));
        });
      });
    });
  });
});
