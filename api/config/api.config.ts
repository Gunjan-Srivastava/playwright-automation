export interface APIEnvironment {
  name: string;
  baseURL: string;
  swaggerURL?: string;
  timeout: number;
  retries: number;
}

export interface APIConfig {
  environments: {
    [key: string]: APIEnvironment;
  };
  defaultHeaders: Record<string, string>;
  authentication: {
    type: 'bearer' | 'apikey' | 'basic';
    headerName?: string;
  };
}

export const apiConfig: APIConfig = {
  environments: {
    development: {
      name: 'Development',
      baseURL: 'http://localhost:3000/api',
      swaggerURL: 'http://localhost:3000/api/docs/swagger.json',
      timeout: 30000,
      retries: 1
    },
    staging: {
      name: 'Staging',
      baseURL: 'https://admin.thefreedomfight.org/api',
      swaggerURL: 'https://admin.thefreedomfight.org/api-documentation/v1',
      timeout: 30000,
      retries: 2
    },
    production: {
      name: 'Production',
      baseURL: 'https://app.thefreedomfight.org/api',
      swaggerURL: 'https://admin.thefreedomfight.org/api-documentation/v1',
      timeout: 45000,
      retries: 3
    }
  },
  defaultHeaders: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'User-Agent': 'Playwright-API-Tests/1.0.0'
  },
  authentication: {
    type: 'bearer',
    headerName: 'Authorization'
  }
};

export function getAPIConfig(environment: string = 'staging'): APIEnvironment {
  const env = apiConfig.environments[environment];
  if (!env) {
    throw new Error(`Environment '${environment}' not found in API configuration`);
  }
  return env;
}

export function getBaseURL(environment?: string): string {
  const env = environment || process.env.TEST_ENV || 'staging';
  return getAPIConfig(env).baseURL;
}

export function getSwaggerURL(environment?: string): string {
  const env = environment || process.env.TEST_ENV || 'staging';
  const config = getAPIConfig(env);
  if (!config.swaggerURL) {
    throw new Error(`Swagger URL not configured for environment '${env}'`);
  }
  return config.swaggerURL;
}
