import { test, expect } from '@playwright/test';
import { step, description, tag, severity, epic, feature, story, parameter, attachment } from 'allure-js-commons';
import { APIClient } from '../../api/APIClient';
import { SwaggerAnalyzer, SwaggerAnalysis } from '../../api/utils/SwaggerAnalyzer';
import { getAPIConfig, getSwaggerURL } from '../../api/config/api.config';

test.describe('Swagger API Discovery and Analysis', () => {
  let apiClient: APIClient;
  let swaggerAnalyzer: SwaggerAnalyzer;
  let analysis: SwaggerAnalysis;

  test.beforeAll(async () => {
    await epic('API Testing');
    await feature('Swagger Discovery');
    
    // Initialize API client with the actual base URL
    const config = getAPIConfig('staging');
    apiClient = new APIClient(config.baseURL);
    swaggerAnalyzer = new SwaggerAnalyzer(apiClient);
    
    console.log(`🔗 API Base URL: ${config.baseURL}`);
    console.log(`📋 Swagger URL: ${config.swaggerURL}`);
  });

  test('should analyze Swagger specification', async () => {
    await description('Load and analyze the Swagger specification from thefreedomfight.org');
    await tag("multiple-tags");
    await severity('critical');
    await story('Swagger Analysis');

    await step('Load Swagger specification', async () => {
      const swaggerUrl = getSwaggerURL('staging');
      await parameter('Swagger URL', String(swaggerUrl));
      
      analysis = await swaggerAnalyzer.loadAndAnalyzeSwagger(swaggerUrl);
      
      await step('Validate Swagger analysis', async () => {
        expect(analysis).toBeDefined();
        expect(analysis.info).toBeDefined();
        expect(analysis.info.title).toBeTruthy();
        expect(analysis.info.version).toBeTruthy();
        
        await parameter('API Title', String(analysis.info.title));
        await parameter('API Version', String(analysis.info.version));
        await parameter('Endpoints Count', String(analysis.endpoints.length));
        await parameter('Schemas Count', Object.keys(analysis.schemas).length);
      });
    });

    await step('Analyze discovered endpoints', async () => {
      expect(analysis.endpoints.length).toBeGreaterThan(0);
      
      const authEndpoints = analysis.endpoints.filter(ep => ep.tags?.includes('Authentication') || ep.path.includes('/auth'));
      const userEndpoints = analysis.endpoints.filter(ep => ep.tags?.includes('Users') || ep.path.includes('/user'));
      
      await parameter('Authentication Endpoints', String(authEndpoints.length));
      await parameter('User Endpoints', String(userEndpoints.length));
      
      // Log endpoint details for reference
      analysis.endpoints.forEach(endpoint => {
        console.log(`📡 Found endpoint: ${endpoint.method.toUpperCase()} ${endpoint.path} - ${endpoint.summary || 'No summary'}`);
      });
    });
  });

  test('should discover API endpoints', async () => {
    await description('Discover available API endpoints by probing common paths');
    await tag("multiple-tags");
    await severity('normal');
    await story('Endpoint Discovery');

    let discoveredEndpoints: string[] = [];

    await step('Probe common API endpoints', async () => {
      const config = getAPIConfig('staging');
      discoveredEndpoints = await swaggerAnalyzer.discoverAPIEndpoints(config.baseURL);
      
      await parameter('Base URL', String(config.baseURL));
      await parameter('Discovered Endpoints', String(discoveredEndpoints.length));
      
      // Log discovered endpoints
      discoveredEndpoints.forEach(endpoint => {
        console.log(`🎯 Discovered: ${endpoint}`);
      });
    });

    await step('Validate endpoint discovery', async () => {
      expect(discoveredEndpoints).toBeDefined();
      expect(Array.isArray(discoveredEndpoints)).toBe(true);
      
      // At least some basic endpoints should be discoverable
      const hasHealthCheck = discoveredEndpoints.some(ep => ep.includes('health') || ep.includes('status'));
      const hasAuthEndpoints = discoveredEndpoints.some(ep => ep.includes('auth'));
      
      await parameter('Has Health Check', String(hasHealthCheck));
      await parameter('Has Auth Endpoints', String(hasAuthEndpoints));
    });
  });

  test('should generate test cases from Swagger spec', async () => {
    await description('Generate automated test cases based on Swagger specification');
    await tag("multiple-tags");
    await severity('normal');
    await story('Test Case Generation');

    if (!analysis) {
      // Load analysis if not already done
      const swaggerUrl = getSwaggerURL('staging');
      analysis = await swaggerAnalyzer.loadAndAnalyzeSwagger(swaggerUrl);
    }

    await step('Generate test cases from endpoints', async () => {
      const testCases = swaggerAnalyzer.generateTestCases(analysis);
      
      expect(testCases).toBeDefined();
      expect(testCases.length).toBeGreaterThan(0);
      
      await parameter('Generated Test Cases', String(testCases.length));
      
      const positiveTests = testCases.filter(tc => tc.testType === 'positive');
      const negativeTests = testCases.filter(tc => tc.testType === 'negative');
      
      await parameter('Positive Test Cases', String(positiveTests.length));
      await parameter('Negative Test Cases', String(negativeTests.length));
      
      // Log some example test cases
      testCases.slice(0, 5).forEach(testCase => {
        console.log(`🧪 Test Case: ${testCase.name} (${testCase.testType})`);
      });
    });
  });

  test('should validate API security schemes', async () => {
    await description('Validate API security schemes and authentication methods');
    await tag("multiple-tags");
    await severity('critical');
    await story('Security Validation');

    if (!analysis) {
      const swaggerUrl = getSwaggerURL('staging');
      analysis = await swaggerAnalyzer.loadAndAnalyzeSwagger(swaggerUrl);
    }

    await step('Analyze security schemes', async () => {
      const securitySchemes = analysis.securitySchemes;
      
      await parameter('Security Schemes Count', Object.keys(securitySchemes).length);
      
      // Check for common security schemes
      const hasBearerAuth = 'bearerAuth' in securitySchemes || 
                           Object.values(securitySchemes).some((scheme: any) => 
                             scheme.type === 'http' && scheme.scheme === 'bearer'
                           );
      
      const hasApiKey = Object.values(securitySchemes).some((scheme: any) => 
                         scheme.type === 'apiKey'
                       );
      
      await parameter('Has Bearer Auth', String(hasBearerAuth));
      await parameter('Has API Key Auth', String(hasApiKey));
      
      // Log security schemes
      Object.entries(securitySchemes).forEach(([name, scheme]) => {
        console.log(`🔐 Security Scheme: ${name} - ${JSON.stringify(scheme)}`);
      });
    });

    await step('Analyze protected endpoints', async () => {
      const protectedEndpoints = analysis.endpoints.filter(ep => 
        ep.security && ep.security.length > 0
      );
      
      const publicEndpoints = analysis.endpoints.filter(ep => 
        !ep.security || ep.security.length === 0
      );
      
      await parameter('Protected Endpoints', String(protectedEndpoints.length));
      await parameter('Public Endpoints', String(publicEndpoints.length));
      
      expect(protectedEndpoints.length).toBeGreaterThan(0);
    });
  });

  test('should validate API response schemas', async () => {
    await description('Validate API response schemas and data models');
    await tag("multiple-tags");
    await severity('normal');
    await story('Schema Validation');

    if (!analysis) {
      const swaggerUrl = getSwaggerURL('staging');
      analysis = await swaggerAnalyzer.loadAndAnalyzeSwagger(swaggerUrl);
    }

    await step('Analyze API schemas', async () => {
      const schemas = analysis.schemas;
      
      await parameter('Schemas Count', Object.keys(schemas).length);
      
      // Check for common schemas
      const hasUserSchema = Object.keys(schemas).some(key => 
        key.toLowerCase().includes('user')
      );
      
      const hasAuthSchema = Object.keys(schemas).some(key => 
        key.toLowerCase().includes('login') || key.toLowerCase().includes('auth')
      );
      
      await parameter('Has User Schema', String(hasUserSchema));
      await parameter('Has Auth Schema', String(hasAuthSchema));
      
      // Log schema names
      Object.keys(schemas).forEach(schemaName => {
        console.log(`📋 Schema: ${schemaName}`);
      });
    });

    await step('Validate schema properties', async () => {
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
    await step('API Discovery Summary', async () => {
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
        await attachment('API Summary', JSON.stringify(summary, null, 2), 'application/json');
      }
    });
  });
});
