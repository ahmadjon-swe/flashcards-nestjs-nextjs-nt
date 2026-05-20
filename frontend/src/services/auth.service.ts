import { apiClient } from '@/lib/api-client';

export interface User {
  id: string;
  email: string;
  createdAt: string;
  totalCards: number;
}

export const authService = {
  register: (email: string, password: string) =>
    apiClient.post<{ message: string }>('/auth/register', { email, password }),

  login: (email: string, password: string) =>
    apiClient.post<{ message: string }>('/auth/login', { email, password }),

  logout: () =>
    apiClient.post<{ message: string }>('/auth/logout'),

  getMe: () =>
    apiClient.get<User>('/auth/me'),
};
