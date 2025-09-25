import { APIClient, APIResponse } from '../APIClient';
import { step, description, tag, severity, epic, feature, story, parameter, attachment } from 'allure-js-commons';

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
    await step(`Login with email: ${credentials.email}`, async () => {
      await parameter('Email', String(credentials.email));
      await parameter('Password', String('***hidden***'));
    });

    const response = await this.apiClient.post<LoginResponse>('/auth/login', credentials);
    
    await step('Login response received', async () => {
      await parameter('Status Code', String(response.status));
      await parameter('Response Time', `${Date.now()}ms`);
    });

    return response.data;
  }

  async register(userData: RegisterRequest): Promise<RegisterResponse> {
    await step(`Register new user: ${userData.email}`, async () => {
      await parameter('Email', String(userData.email));
      await parameter('First Name', String(userData.firstName));
      await parameter('Last Name', String(userData.lastName));
    });

    const response = await this.apiClient.post<RegisterResponse>('/auth/register', userData);
    
    await step('Registration response received', async () => {
      await parameter('Status Code', String(response.status));
      await parameter('Success', String(response.data.success));
    });

    return response.data;
  }

  async logout(token: string): Promise<void> {
    await step('Logout user', async () => {
      this.apiClient.setAuthToken(token);
    });

    await this.apiClient.post('/auth/logout');
    
    await step('User logged out successfully', async () => {
      this.apiClient.removeAuthToken();
    });
  }

  async validateToken(token: string): Promise<boolean> {
    await step('Validate authentication token', async () => {
      this.apiClient.setAuthToken(token);
    });

    try {
      const response = await this.apiClient.get('/auth/validate');
      
      await step('Token validation response', async () => {
        await parameter('Status Code', String(response.status));
        await parameter('Valid', String(response.status === 200));
      });

      return response.status === 200;
    } catch (error) {
      await step('Token validation failed', async () => {
        await parameter('Error', String(error));
      });
      return false;
    }
  }

  async resetPassword(email: string): Promise<{ success: boolean; message: string }> {
    await step(`Request password reset for: ${email}`, async () => {
      await parameter('Email', String(email));
    });

    const response = await this.apiClient.post('/auth/reset-password', { email });
    
    await step('Password reset response', async () => {
      await parameter('Status Code', String(response.status));
      await parameter('Message', String(response.data.message));
    });

    return response.data;
  }
}
