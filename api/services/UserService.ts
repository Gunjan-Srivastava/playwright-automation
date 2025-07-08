import { APIClient } from '../APIClient';
import { allure } from 'allure-playwright';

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
    await allure.step('Get user profile', async () => {
      this.apiClient.setAuthToken(token);
    });

    const response = await this.apiClient.get<User>('/users/profile');
    
    await allure.step('User profile retrieved', async () => {
      await allure.parameter('Status Code', response.status);
      await allure.parameter('User ID', response.data.id);
      await allure.parameter('Email', response.data.email);
    });

    return response.data;
  }

  async updateUserProfile(token: string, updates: UpdateUserRequest): Promise<User> {
    await allure.step('Update user profile', async () => {
      this.apiClient.setAuthToken(token);
      await allure.parameter('Updates', JSON.stringify(updates));
    });

    const response = await this.apiClient.patch<User>('/users/profile', updates);
    
    await allure.step('User profile updated', async () => {
      await allure.parameter('Status Code', response.status);
      await allure.parameter('Updated User ID', response.data.id);
    });

    return response.data;
  }

  async getAllUsers(token: string, page: number = 1, limit: number = 10): Promise<UserListResponse> {
    await allure.step(`Get all users (page ${page}, limit ${limit})`, async () => {
      this.apiClient.setAuthToken(token);
      await allure.parameter('Page', page);
      await allure.parameter('Limit', limit);
    });

    const response = await this.apiClient.get<UserListResponse>('/users', {
      params: { page, limit }
    });
    
    await allure.step('Users list retrieved', async () => {
      await allure.parameter('Status Code', response.status);
      await allure.parameter('Total Users', response.data.total);
      await allure.parameter('Users on Page', response.data.users.length);
    });

    return response.data;
  }

  async getUserById(token: string, userId: string): Promise<User> {
    await allure.step(`Get user by ID: ${userId}`, async () => {
      this.apiClient.setAuthToken(token);
      await allure.parameter('User ID', userId);
    });

    const response = await this.apiClient.get<User>(`/users/${userId}`);
    
    await allure.step('User retrieved by ID', async () => {
      await allure.parameter('Status Code', response.status);
      await allure.parameter('Email', response.data.email);
      await allure.parameter('Role', response.data.role);
    });

    return response.data;
  }

  async deleteUser(token: string, userId: string): Promise<{ success: boolean; message: string }> {
    await allure.step(`Delete user: ${userId}`, async () => {
      this.apiClient.setAuthToken(token);
      await allure.parameter('User ID', userId);
    });

    const response = await this.apiClient.delete(`/users/${userId}`);
    
    await allure.step('User deletion response', async () => {
      await allure.parameter('Status Code', response.status);
      await allure.parameter('Success', response.status === 200);
    });

    return {
      success: response.status === 200,
      message: response.status === 200 ? 'User deleted successfully' : 'Failed to delete user'
    };
  }

  async updateUserRole(token: string, userId: string, newRole: string): Promise<User> {
    await allure.step(`Update user role: ${userId} to ${newRole}`, async () => {
      this.apiClient.setAuthToken(token);
      await allure.parameter('User ID', userId);
      await allure.parameter('New Role', newRole);
    });

    const response = await this.apiClient.patch<User>(`/users/${userId}/role`, { role: newRole });
    
    await allure.step('User role updated', async () => {
      await allure.parameter('Status Code', response.status);
      await allure.parameter('Updated Role', response.data.role);
    });

    return response.data;
  }

  async searchUsers(token: string, query: string): Promise<User[]> {
    await allure.step(`Search users: ${query}`, async () => {
      this.apiClient.setAuthToken(token);
      await allure.parameter('Search Query', query);
    });

    const response = await this.apiClient.get<User[]>('/users/search', {
      params: { q: query }
    });
    
    await allure.step('User search completed', async () => {
      await allure.parameter('Status Code', response.status);
      await allure.parameter('Results Count', response.data.length);
    });

    return response.data;
  }
}
