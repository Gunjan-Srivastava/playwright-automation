import { APIClient, APIResponse } from '../APIClient';
import { step, description, tag, severity, epic, feature, story, parameter, attachment } from 'allure-js-commons';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateUserRequest {
  firstName?: string;
  lastName?: string;
  email?: string;
  role?: string;
}

export interface UserListResponse {
  users: User[];
  total: number;
  page: number;
  limit: number;
}

export class UserService {
  private apiClient: APIClient;

  constructor(apiClient: APIClient) {
    this.apiClient = apiClient;
  }

  async getUserProfile(token: string): Promise<User> {
    await step('Get user profile', async () => {
      this.apiClient.setAuthToken(token);
    });

    const response = await this.apiClient.get<User>('/users/profile');
    
    await step('User profile retrieved', async () => {
      await parameter('Status Code', String(response.status));
      await parameter('User ID', String(response.data.id));
      await parameter('Email', String(response.data.email));
    });

    return response.data;
  }

  async updateUserProfile(token: string, updates: UpdateUserRequest): Promise<User> {
    await step('Update user profile', async () => {
      this.apiClient.setAuthToken(token);
      await parameter('Updates', JSON.stringify(updates));
    });

    const response = await this.apiClient.patch<User>('/users/profile', updates);
    
    await step('User profile updated', async () => {
      await parameter('Status Code', String(response.status));
      await parameter('Updated User ID', String(response.data.id));
    });

    return response.data;
  }

  async getAllUsers(token: string, page: number = 1, limit: number = 10): Promise<UserListResponse> {
    await step(`Get all users (page ${page}, limit ${limit})`, async () => {
      this.apiClient.setAuthToken(token);
      await parameter('Page', String(page));
      await parameter('Limit', String(limit));
    });

    const response = await this.apiClient.get<UserListResponse>('/users', {
      params: { page, limit }
    });
    
    await step('Users list retrieved', async () => {
      await parameter('Status Code', String(response.status));
      await parameter('Total Users', String(response.data.total));
      await parameter('Users on Page', String(response.data.users.length));
    });

    return response.data;
  }

  async getUserById(token: string, userId: string): Promise<User> {
    await step(`Get user by ID: ${userId}`, async () => {
      this.apiClient.setAuthToken(token);
      await parameter('User ID', String(userId));
    });

    const response = await this.apiClient.get<User>(`/users/${userId}`);
    
    await step('User retrieved by ID', async () => {
      await parameter('Status Code', String(response.status));
      await parameter('Email', String(response.data.email));
      await parameter('Role', String(response.data.role));
    });

    return response.data;
  }

  async deleteUser(token: string, userId: string): Promise<{ success: boolean; message: string }> {
    await step(`Delete user: ${userId}`, async () => {
      this.apiClient.setAuthToken(token);
      await parameter('User ID', String(userId));
    });

    const response = await this.apiClient.delete(`/users/${userId}`);
    
    await step('User deletion response', async () => {
      await parameter('Status Code', String(response.status));
      await parameter('Success', String(response.status === 200));
    });

    return {
      success: response.status === 200,
      message: response.status === 200 ? 'User deleted successfully' : 'Failed to delete user'
    };
  }

  async updateUserRole(token: string, userId: string, newRole: string): Promise<User> {
    await step(`Update user role: ${userId} to ${newRole}`, async () => {
      this.apiClient.setAuthToken(token);
      await parameter('User ID', String(userId));
      await parameter('New Role', String(newRole));
    });

    const response = await this.apiClient.patch<User>(`/users/${userId}/role`, { role: newRole });
    
    await step('User role updated', async () => {
      await parameter('Status Code', String(response.status));
      await parameter('Updated Role', String(response.data.role));
    });

    return response.data;
  }

  async searchUsers(token: string, query: string): Promise<User[]> {
    await step(`Search users: ${query}`, async () => {
      this.apiClient.setAuthToken(token);
      await parameter('Search Query', String(query));
    });

    const response = await this.apiClient.get<User[]>('/users/search', {
      params: { q: query }
    });
    
    await step('User search completed', async () => {
      await parameter('Status Code', String(response.status));
      await parameter('Results Count', String(response.data.length));
    });

    return response.data;
  }
}
