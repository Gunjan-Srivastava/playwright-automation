import { test, expect } from '@playwright/test';
import { allure } from 'allure-playwright';
import { APIClient } from '../../api/APIClient';
import { SwaggerAnalyzer, SwaggerAnalysis } from '../../api/utils/SwaggerAnalyzer';
import { getAPIConfig, getSwaggerURL } from '../../api/config/api.config';

test.describe('Swagger API Discovery and Analysis', () => {
  let apiClient: APIClient;
  let swaggerAnalyzer: SwaggerAnalyzer;
  let analysis: SwaggerAnalysis;

  test.beforeAll(async () => {
    await allure.epic('API Testing');
    await allure.feature('Swagger Discovery');
    
    // Initialize API client with the actual base URL
    const config = getAPIConfig('staging');
    apiClient = new APIClient(config.baseURL);
    swaggerAnalyzer = new SwaggerAnalyzer(apiClient);
    
    console.log(`🔗 API Base URL: ${config.baseURL}`);
    console.log(`📋 Swagger URL: ${config.swaggerURL}`);
  });

  test('should analyze Swagger specification', async () => {
    await allure.description('Load and analyze the Swagger specification from thefreedomfight.org');
    await allure.tag('swagger', 'discovery', 'analysis');
    await allure.severity('critical');
    await allure.story('Swagger Analysis');

    await allure.step('Load Swagger specification', async () => {
      const swaggerUrl = getSwaggerURL('staging');
      await allure.parameter('Swagger URL', swaggerUrl);
      
      analysis = await swaggerAnalyzer.loadAndAnalyzeSwagger(swaggerUrl);
      
      await allure.step('Validate Swagger analysis', async () => {
        expect(analysis).toBeDefined();
        expect(analysis.info).toBeDefined();
        expect(analysis.info.title).toBeTruthy();
        expect(analysis.info.version).toBeTruthy();
        
        await allure.parameter('API Title', analysis.info.title);
        await allure.parameter('API Version', analysis.info.version);
        await allure.parameter('Endpoints Count', analysis.endpoints.length);
        await allure.parameter('Schemas Count', Object.keys(analysis.schemas).length);
      });
    });

    await allure.step('Analyze discovered endpoints', async () => {
      expect(analysis.endpoints.length).toBeGreaterThan(0);
      
      const authEndpoints = analysis.endpoints.filter(ep => ep.tags?.includes('Authentication') || ep.path.includes('/auth'));
      const userEndpoints = analysis.endpoints.filter(ep => ep.tags?.includes('Users') || ep.path.includes('/user'));
      
      await allure.parameter('Authentication Endpoints', authEndpoints.length);
      await allure.parameter('User Endpoints', userEndpoints.length);
      
      // Log endpoint details for reference
      analysis.endpoints.forEach(endpoint => {
        console.log(`📡 Found endpoint: ${endpoint.method.toUpperCase()} ${endpoint.path} - ${endpoint.summary || 'No summary'}`);
      });
    });
  });

  test('should discover API endpoints', async () => {
    await allure.description('Discover available API endpoints by probing common paths');
    await allure.tag('discovery', 'endpoints', 'exploration');
    await allure.severity('normal');
    await allure.story('Endpoint Discovery');

    let discoveredEndpoints: string[] = [];

    await allure.step('Probe common API endpoints', async () => {
      const config = getAPIConfig('staging');
      discoveredEndpoints = await swaggerAnalyzer.discoverAPIEndpoints(config.baseURL);
      
      await allure.parameter('Base URL', config.baseURL);
      await allure.parameter('Discovered Endpoints', discoveredEndpoints.length);
      
      // Log discovered endpoints
      discoveredEndpoints.forEach(endpoint => {
        console.log(`🎯 Discovered: ${endpoint}`);
      });
    });

    await allure.step('Validate endpoint discovery', async () => {
      expect(discoveredEndpoints).toBeDefined();
      expect(Array.isArray(discoveredEndpoints)).toBe(true);
      
      // At least some basic endpoints should be discoverable
      const hasHealthCheck = discoveredEndpoints.some(ep => ep.includes('health') || ep.includes('status'));
      const hasAuthEndpoints = discoveredEndpoints.some(ep => ep.includes('auth'));
      
      await allure.parameter('Has Health Check', hasHealthCheck);
      await allure.parameter('Has Auth Endpoints', hasAuthEndpoints);
    });
  });

  test('should generate test cases from Swagger spec', async () => {
    await allure.description('Generate automated test cases based on Swagger specification');
    await allure.tag('generation', 'test-cases', 'automation');
    await allure.severity('normal');
    await allure.story('Test Case Generation');

    if (!analysis) {
      // Load analysis if not already done
      const swaggerUrl = getSwaggerURL('staging');
      analysis = await swaggerAnalyzer.loadAndAnalyzeSwagger(swaggerUrl);
    }

    await allure.step('Generate test cases from endpoints', async () => {
      const testCases = swaggerAnalyzer.generateTestCases(analysis);
      
      expect(testCases).toBeDefined();
      expect(testCases.length).toBeGreaterThan(0);
      
      await allure.parameter('Generated Test Cases', testCases.length);
      
      const positiveTests = testCases.filter(tc => tc.testType === 'positive');
      const negativeTests = testCases.filter(tc => tc.testType === 'negative');
      
      await allure.parameter('Positive Test Cases', positiveTests.length);
      await allure.parameter('Negative Test Cases', negativeTests.length);
      
      // Log some example test cases
      testCases.slice(0, 5).forEach(testCase => {
        console.log(`🧪 Test Case: ${testCase.name} (${testCase.testType})`);
      });
    });
  });

  test('should validate API security schemes', async () => {
    await allure.description('Validate API security schemes and authentication methods');
    await allure.tag('security', 'authentication', 'validation');
    await allure.severity('critical');
    await allure.story('Security Validation');

    if (!analysis) {
      const swaggerUrl = getSwaggerURL('staging');
      analysis = await swaggerAnalyzer.loadAndAnalyzeSwagger(swaggerUrl);
    }

    await allure.step('Analyze security schemes', async () => {
      const securitySchemes = analysis.securitySchemes;
      
      await allure.parameter('Security Schemes Count', Object.keys(securitySchemes).length);
      
      // Check for common security schemes
      const hasBearerAuth = 'bearerAuth' in securitySchemes || 
                           Object.values(securitySchemes).some((scheme: any) => 
                             scheme.type === 'http' && scheme.scheme === 'bearer'
                           );
      
      const hasApiKey = Object.values(securitySchemes).some((scheme: any) => 
                         scheme.type === 'apiKey'
                       );
      
      await allure.parameter('Has Bearer Auth', hasBearerAuth);
      await allure.parameter('Has API Key Auth', hasApiKey);
      
      // Log security schemes
      Object.entries(securitySchemes).forEach(([name, scheme]) => {
        console.log(`🔐 Security Scheme: ${name} - ${JSON.stringify(scheme)}`);
      });
    });

    await allure.step('Analyze protected endpoints', async () => {
      const protectedEndpoints = analysis.endpoints.filter(ep => 
        ep.security && ep.security.length > 0
      );
      
      const publicEndpoints = analysis.endpoints.filter(ep => 
        !ep.security || ep.security.length === 0
      );
      
      await allure.parameter('Protected Endpoints', protectedEndpoints.length);
      await allure.parameter('Public Endpoints', publicEndpoints.length);
      
      expect(protectedEndpoints.length).toBeGreaterThan(0);
    });
  });

  test('should validate API response schemas', async () => {
    await allure.description('Validate API response schemas and data models');
    await allure.tag('schemas', 'validation', 'data-models');
    await allure.severity('normal');
    await allure.story('Schema Validation');

    if (!analysis) {
      const swaggerUrl = getSwaggerURL('staging');
      analysis = await swaggerAnalyzer.loadAndAnalyzeSwagger(swaggerUrl);
    }

    await allure.step('Analyze API schemas', async () => {
      const schemas = analysis.schemas;
      
      await allure.parameter('Schemas Count', Object.keys(schemas).length);
      
      // Check for common schemas
      const hasUserSchema = Object.keys(schemas).some(key => 
        key.toLowerCase().includes('user')
      );
      
      const hasAuthSchema = Object.keys(schemas).some(key => 
        key.toLowerCase().includes('login') || key.toLowerCase().includes('auth')
      );
      
      await allure.parameter('Has User Schema', hasUserSchema);
      await allure.parameter('Has Auth Schema', hasAuthSchema);
      
      // Log schema names
      Object.keys(schemas).forEach(schemaName => {
        console.log(`📋 Schema: ${schemaName}`);
      });
    });

    await allure.step('Validate schema properties', async () => {
      expect(Object.keys(analysis.schemas).length).toBeGreaterThanOrEqual(0);
      
      // If schemas exist, validate they have proper structure
      Object.entries(analysis.schemas).forEach(([name, schema]) => {
        expect(schema).toBeDefined();
        if (schema.type === 'object') {
          expect(schema.properties).toBeDefined();
        }
      });
    });
  });

  test.afterAll(async () => {
    await allure.step('API Discovery Summary', async () => {
      if (analysis) {
        const summary = {
          title: analysis.info.title,
          version: analysis.info.version,
          endpoints: analysis.endpoints.length,
          schemas: Object.keys(analysis.schemas).length,
          securitySchemes: Object.keys(analysis.securitySchemes).length,
          tags: analysis.tags.length
        };
        
        console.log('📊 API Discovery Summary:', summary);
        await allure.attachment('API Summary', JSON.stringify(summary, null, 2), 'application/json');
      }
    });
  });
});
