// frontend/src/services/auth.ts
import api from './api';

interface LoginCredentials {
  email: string;
  password: string;
}

interface RegisterData {
  email: string;
  password: string;
}

class AuthService {
  async login(credentials: LoginCredentials): Promise<{ access_token: string; token_type: string }> {
    try {
      const response = await api.login(credentials.email, credentials.password);
      // Store the token in localStorage
      if (response.access_token) {
        if (typeof window !== 'undefined') {
          localStorage.setItem('access_token', response.access_token);
        }
      }
      return response;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  }

  async register(userData: RegisterData): Promise<any> {
    try {
      const response = await api.register(userData.email, userData.password);
      return response;
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  }

  async logout(): Promise<{ message: string }> {
    try {
      const response = await api.logout();
      if (typeof window !== 'undefined') {
        localStorage.removeItem('access_token');
      }
      return response;
    } catch (error) {
      console.error('Logout error:', error);
      throw error;
    }
  }

  isAuthenticated(): boolean {
    if (typeof window === 'undefined') {
      return false;
    }
    const token = localStorage.getItem('access_token');
    return !!token;
  }

  getToken(): string | null {
    if (typeof window === 'undefined') {
      return null;
    }
    return localStorage.getItem('access_token');
  }

  // Method to clear the token (useful for handling 401 errors)
  clearToken(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('access_token');
    }
  }
}

export default new AuthService();