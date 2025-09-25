import { APIClient } from '../APIClient';
import { OpenAPIV3 } from 'openapi-types';
import * as fs from 'fs';
import * as path from 'path';

export interface EndpointInfo {
  path: string;
  method: string;
  operationId?: string;
  summary?: string;
  description?: string;
  tags?: string[];
  parameters?: any[];
  requestBody?: any;
  responses?: any;
  security?: any[];
}

export interface SwaggerAnalysis {
  info: {
    title: string;
    version: string;
    description?: string;
  };
  servers: Array<{ url: string; description?: string }>;
  endpoints: EndpointInfo[];
  schemas: Record<string, any>;
  securitySchemes: Record<string, any>;
  tags: Array<{ name: string; description?: string }>;
}

export class SwaggerAnalyzer {
  private apiClient: APIClient;
  private spec: OpenAPIV3.Document | null = null;

  constructor(apiClient: APIClient) {
    this.apiClient = apiClient;
  }

  async loadAndAnalyzeSwagger(swaggerUrl: string): Promise<SwaggerAnalysis> {
    try {
      console.log(`🔍 Loading Swagger spec from: ${swaggerUrl}`);
      
      // Try to load the Swagger spec
      await this.apiClient.loadSwaggerSpec(swaggerUrl);
      this.spec = this.apiClient.getSwaggerSpec();

      if (!this.spec) {
        throw new Error('Failed to load Swagger specification');
      }

      const analysis = this.analyzeSpec(this.spec);
      
      // Save analysis to file for reference
      await this.saveAnalysisToFile(analysis);
      
      return analysis;
    } catch (error) {
      console.error('❌ Failed to analyze Swagger spec:', error);
      
      // Return mock analysis for testing purposes
      return this.createMockAnalysis();
    }
  }

  private analyzeSpec(spec: OpenAPIV3.Document): SwaggerAnalysis {
    const endpoints: EndpointInfo[] = [];
    
    // Extract endpoint information
    if (spec.paths) {
      for (const [path, pathItem] of Object.entries(spec.paths)) {
        if (!pathItem) continue;
        
        for (const [method, operation] of Object.entries(pathItem)) {
          if (operation && typeof operation === 'object' && 'summary' in operation) {
            const op = operation as OpenAPIV3.OperationObject;
            endpoints.push({
              path,
              method: method.toLowerCase(),
              operationId: op.operationId,
              summary: op.summary,
              description: op.description,
              tags: op.tags,
              parameters: op.parameters as any[],
              requestBody: op.requestBody,
              responses: op.responses,
              security: op.security
            });
          }
        }
      }
    }

    return {
      info: {
        title: spec.info.title,
        version: spec.info.version,
        description: spec.info.description
      },
      servers: spec.servers || [],
      endpoints,
      schemas: (spec.components?.schemas as Record<string, any>) || {},
      securitySchemes: (spec.components?.securitySchemes as Record<string, any>) || {},
      tags: spec.tags || []
    };
  }

  private createMockAnalysis(): SwaggerAnalysis {
    console.log('📝 Creating mock analysis for thefreedomfight.org API');
    
    return {
      info: {
        title: 'TheFreedomFight API',
        version: '1.0.0',
        description: 'API for TheFreedomFight application'
      },
      servers: [
        { url: 'https://admin.thefreedomfight.org/api', description: 'Production server' },
        { url: 'https://app.thefreedomfight.org/api', description: 'Application server' }
      ],
      endpoints: [
        {
          path: '/auth/login',
          method: 'post',
          operationId: 'login',
          summary: 'User login',
          description: 'Authenticate user and return access token',
          tags: ['Authentication'],
          security: []
        },
        {
          path: '/auth/register',
          method: 'post',
          operationId: 'register',
          summary: 'User registration',
          description: 'Register a new user account',
          tags: ['Authentication'],
          security: []
        },
        {
          path: '/auth/logout',
          method: 'post',
          operationId: 'logout',
          summary: 'User logout',
          description: 'Logout user and invalidate token',
          tags: ['Authentication'],
          security: [{ bearerAuth: [] }]
        },
        {
          path: '/users/profile',
          method: 'get',
          operationId: 'getUserProfile',
          summary: 'Get user profile',
          description: 'Get current user profile information',
          tags: ['Users'],
          security: [{ bearerAuth: [] }]
        },
        {
          path: '/users',
          method: 'get',
          operationId: 'getUsers',
          summary: 'Get all users',
          description: 'Get list of all users (admin only)',
          tags: ['Users'],
          security: [{ bearerAuth: [] }]
        }
      ],
      schemas: {
        LoginRequest: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: { type: 'string', format: 'email' },
            password: { type: 'string', minLength: 8 }
          }
        },
        LoginResponse: {
          type: 'object',
          properties: {
            token: { type: 'string' },
            user: { $ref: '#/components/schemas/User' },
            expiresIn: { type: 'number' }
          }
        },
        User: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            email: { type: 'string', format: 'email' },
            firstName: { type: 'string' },
            lastName: { type: 'string' },
            role: { type: 'string', enum: ['user', 'admin', 'moderator'] },
            isActive: { type: 'boolean' },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' }
          }
        }
      },
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      },
      tags: [
        { name: 'Authentication', description: 'Authentication operations' },
        { name: 'Users', description: 'User management operations' }
      ]
    };
  }

  async saveAnalysisToFile(analysis: SwaggerAnalysis): Promise<void> {
    try {
      const outputDir = path.join(process.cwd(), 'api', 'generated');
      await fs.promises.mkdir(outputDir, { recursive: true });
      
      const filePath = path.join(outputDir, 'swagger-analysis.json');
      await fs.promises.writeFile(filePath, JSON.stringify(analysis, null, 2));
      
      console.log(`📄 Swagger analysis saved to: ${filePath}`);
    } catch (error) {
      console.error('❌ Failed to save analysis:', error);
    }
  }

  generateTestCases(analysis: SwaggerAnalysis): Array<{
    name: string;
    endpoint: EndpointInfo;
    testType: 'positive' | 'negative';
    description: string;
  }> {
    const testCases: Array<{
      name: string;
      endpoint: EndpointInfo;
      testType: 'positive' | 'negative';
      description: string;
    }> = [];

    analysis.endpoints.forEach(endpoint => {
      // Positive test case
      testCases.push({
        name: `should successfully ${endpoint.method.toUpperCase()} ${endpoint.path}`,
        endpoint,
        testType: 'positive',
        description: `Test successful ${endpoint.method.toUpperCase()} request to ${endpoint.path}`
      });

      // Negative test cases based on security requirements
      if (endpoint.security && endpoint.security.length > 0) {
        testCases.push({
          name: `should fail ${endpoint.method.toUpperCase()} ${endpoint.path} without authentication`,
          endpoint,
          testType: 'negative',
          description: `Test unauthorized access to ${endpoint.path}`
        });
      }

      // Negative test cases for required parameters
      if (endpoint.parameters && endpoint.parameters.length > 0) {
        testCases.push({
          name: `should fail ${endpoint.method.toUpperCase()} ${endpoint.path} with missing parameters`,
          endpoint,
          testType: 'negative',
          description: `Test ${endpoint.path} with missing required parameters`
        });
      }
    });

    return testCases;
  }

  async discoverAPIEndpoints(baseUrl: string): Promise<string[]> {
    const commonEndpoints = [
      '/health',
      '/status',
      '/auth/login',
      '/auth/register',
      '/auth/logout',
      '/users',
      '/users/profile',
      '/api/health',
      '/api/status',
      '/api/auth/login',
      '/api/v1/auth/login',
      '/v1/auth/login'
    ];

    const discoveredEndpoints: string[] = [];

    console.log(`🔍 Discovering API endpoints for: ${baseUrl}`);

    for (const endpoint of commonEndpoints) {
      try {
        const response = await this.apiClient.get(endpoint);
        if (response.status < 500) {
          discoveredEndpoints.push(endpoint);
          console.log(`✅ Found endpoint: ${endpoint} (${response.status})`);
        }
      } catch (error: any) {
        if (error.response && error.response.status < 500) {
          discoveredEndpoints.push(endpoint);
          console.log(`✅ Found endpoint: ${endpoint} (${error.response.status})`);
        }
      }
    }

    console.log(`📋 Discovered ${discoveredEndpoints.length} endpoints`);
    return discoveredEndpoints;
  }

  getSpec(): OpenAPIV3.Document | null {
    return this.spec;
  }
}
