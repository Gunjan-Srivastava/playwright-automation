import { APIClient } from '../APIClient';
import { allure } from 'allure-playwright';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    role: string;
  };
  expiresIn: number;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

export interface RegisterResponse {
  success: boolean;
  message: string;
  user?: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
  };
}

export class AuthService {
  private apiClient: APIClient;

  constructor(apiClient: APIClient) {
    this.apiClient = apiClient;
  }

  async login(credentials: LoginRequest): Promise<LoginResponse> {
    await allure.step(`Login with email: ${credentials.email}`, async () => {
      await allure.parameter('Email', credentials.email);
      await allure.parameter('Password', '***hidden***');
    });

    const response = await this.apiClient.post<LoginResponse>('/auth/login', credentials);
    
    await allure.step('Login response received', async () => {
      await allure.parameter('Status Code', response.status);
      await allure.parameter('Response Time', `${Date.now()}ms`);
    });

    return response.data;
  }

  async register(userData: RegisterRequest): Promise<RegisterResponse> {
    await allure.step(`Register new user: ${userData.email}`, async () => {
      await allure.parameter('Email', userData.email);
      await allure.parameter('First Name', userData.firstName);
      await allure.parameter('Last Name', userData.lastName);
    });

    const response = await this.apiClient.post<RegisterResponse>('/auth/register', userData);
    
    await allure.step('Registration response received', async () => {
      await allure.parameter('Status Code', response.status);
      await allure.parameter('Success', response.data.success);
    });

    return response.data;
  }

  async logout(token: string): Promise<void> {
    await allure.step('Logout user', async () => {
      this.apiClient.setAuthToken(token);
    });

    await this.apiClient.post('/auth/logout');
    
    await allure.step('User logged out successfully', async () => {
      this.apiClient.removeAuthToken();
    });
  }

  async validateToken(token: string): Promise<boolean> {
    await allure.step('Validate authentication token', async () => {
      this.apiClient.setAuthToken(token);
    });

    try {
      const response = await this.apiClient.get('/auth/validate');
      
      await allure.step('Token validation response', async () => {
        await allure.parameter('Status Code', response.status);
        await allure.parameter('Valid', response.status === 200);
      });

      return response.status === 200;
    } catch (error) {
      await allure.step('Token validation failed', async () => {
        await allure.parameter('Error', String(error));
      });
      return false;
    }
  }

  async resetPassword(email: string): Promise<{ success: boolean; message: string }> {
    await allure.step(`Request password reset for: ${email}`, async () => {
      await allure.parameter('Email', email);
    });

    const response = await this.apiClient.post('/auth/reset-password', { email });
    
    await allure.step('Password reset response', async () => {
      await allure.parameter('Status Code', response.status);
      await allure.parameter('Message', response.data.message);
    });

    return response.data;
  }
}
