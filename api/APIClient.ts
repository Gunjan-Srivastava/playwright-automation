import axios, { AxiosInstance, AxiosResponse, AxiosRequestConfig } from 'axios';
import SwaggerParser from '@apidevtools/swagger-parser';
import { OpenAPIV3 } from 'openapi-types';

export interface APIRequest {
  method: string;
  url: string;
  data?: any;
  params?: any;
  headers?: any;
  timeout?: number;
}

export interface APIResponse<T = any> {
  data: T;
  status: number;
  statusText: string;
  headers: any;
  request?: APIRequest;
}

export class APIClient {
  private client: AxiosInstance;
  private spec: OpenAPIV3.Document | null = null;
  private baseURL: string;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
    this.client = axios.create({
      baseURL,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      }
    });

    // Request interceptor for logging
    this.client.interceptors.request.use(
      (config) => {
        console.log(`🔗 API Request: ${config.method?.toUpperCase()} ${config.url}`);
        return config;
      },
      (error) => {
        console.error('❌ API Request Error:', error);
        return Promise.reject(error);
      }
    );

    // Response interceptor for logging
    this.client.interceptors.response.use(
      (response) => {
        console.log(`✅ API Response: ${response.status} ${response.statusText}`);
        return response;
      },
      (error) => {
        console.error('❌ API Response Error:', error.response?.status, error.response?.statusText);
        return Promise.reject(error);
      }
    );
  }

  async loadSwaggerSpec(specPath: string): Promise<void> {
    try {
      this.spec = await SwaggerParser.dereference(specPath) as OpenAPIV3.Document;
      console.log(`📋 Swagger spec loaded successfully from: ${specPath}`);
    } catch (error) {
      console.error('❌ Failed to load Swagger spec:', error);
      throw error;
    }
  }

  setAuthToken(token: string): void {
    this.client.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }

  removeAuthToken(): void {
    delete this.client.defaults.headers.common['Authorization'];
  }

  setCustomHeader(key: string, value: string): void {
    this.client.defaults.headers.common[key] = value;
  }

  async get<T = any>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> {
    return this.client.get<T>(url, config);
  }

  async post<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> {
    return this.client.post<T>(url, data, config);
  }

  async put<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> {
    return this.client.put<T>(url, data, config);
  }

  async patch<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> {
    return this.client.patch<T>(url, data, config);
  }

  async delete<T = any>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> {
    return this.client.delete<T>(url, config);
  }

  // Method to execute API operation by operationId from Swagger spec
  async executeOperation<T = any>(operationId: string, parameters: any = {}): Promise<AxiosResponse<T>> {
    if (!this.spec) {
      throw new Error('Swagger spec not loaded. Call loadSwaggerSpec() first.');
    }

    const operation = this.findOperationById(operationId);
    if (!operation) {
      throw new Error(`Operation with ID '${operationId}' not found in Swagger spec`);
    }

    const { method, path } = operation;
    const url = this.buildUrlWithPathParams(path, parameters.path || {});
    
    const config: AxiosRequestConfig = {
      method: method as any,
      url,
      params: parameters.query,
      data: parameters.body,
      headers: parameters.headers
    };

    return this.client.request<T>(config);
  }

  private findOperationById(operationId: string): { method: string; path: string; operation: OpenAPIV3.OperationObject } | null {
    if (!this.spec?.paths) return null;

    for (const [path, pathItem] of Object.entries(this.spec.paths)) {
      if (!pathItem) continue;
      
      for (const [method, operation] of Object.entries(pathItem)) {
        if (operation && typeof operation === 'object' && 'operationId' in operation) {
          if ((operation as OpenAPIV3.OperationObject).operationId === operationId) {
            return { method, path, operation: operation as OpenAPIV3.OperationObject };
          }
        }
      }
    }
    return null;
  }

  private buildUrlWithPathParams(path: string, pathParams: Record<string, any>): string {
    let url = path;
    for (const [key, value] of Object.entries(pathParams)) {
      url = url.replace(`{${key}}`, encodeURIComponent(String(value)));
    }
    return url;
  }

  getSwaggerSpec(): OpenAPIV3.Document | null {
    return this.spec;
  }

  getBaseURL(): string {
    return this.baseURL;
  }
}
