// frontend/src/services/api.ts
import axios, { AxiosInstance } from 'axios';

class ApiService {
  private api: AxiosInstance;

  constructor() {
    // Create axios instance with base configuration
    this.api = axios.create({
      baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api',
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add request interceptor to include JWT token
    this.api.interceptors.request.use(
      (config) => {
        if (typeof window !== 'undefined') {
          const token = localStorage.getItem('access_token');
          if (token) {
            config.headers.Authorization = `Bearer ${token}`;
          }
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Add response interceptor to handle 401 errors
    this.api.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401 && typeof window !== 'undefined') {
          // Remove token and redirect to login
          localStorage.removeItem('access_token');

          // Use Next.js router for navigation
          if (typeof window !== 'undefined') {
            window.location.href = '/login';
          }
        }
        return Promise.reject(error);
      }
    );
  }

  // Get the axios instance for direct use if needed
  getInstance() {
    return this.api;
  }

  // Auth methods
  async login(email: string, password: string) {
    try {
      // Send as JSON as the backend now expects a LoginRequest object
      const response = await this.api.post('/auth/login', {
        email: email,
        password: password
      });
      return response.data;
    } catch (error: any) {
      console.error('Login error:', error);
      if (error.response) {
        console.error('Response data:', error.response.data);
        console.error('Response status:', error.response.status);
        console.error('Response headers:', error.response.headers);
      } else if (error.request) {
        console.error('Request:', error.request);
      } else {
        console.error('Error message:', error.message);
      }
      throw error;
    }
  }

  async register(email: string, password: string) {
    try {
      // For registration, send as JSON as the backend expects a UserCreate model
      const response = await this.api.post('/auth/register', {
        email: email,
        password: password
      });
      return response.data;
    } catch (error: any) {
      console.error('Registration error:', error);
      if (error.response) {
        console.error('Response data:', error.response.data);
        console.error('Response status:', error.response.status);
        console.error('Response headers:', error.response.headers);
      } else if (error.request) {
        console.error('Request:', error.request);
      } else {
        console.error('Error message:', error.message);
      }
      throw error;
    }
  }

  async logout() {
    // In a real implementation, you might call an API endpoint to invalidate the token
    localStorage.removeItem('access_token');
    return { message: 'Successfully logged out' };
  }

  // Task methods
  async getTasks() {
    const response = await this.api.get('/tasks/');
    return response.data;
  }

  async createTask(taskData: { title: string; description?: string; completed?: boolean }) {
    // Ensure we're sending the correct payload structure for the backend
    const payload = {
      title: taskData.title,
      description: taskData.description || null,
      completed: taskData.completed !== undefined ? taskData.completed : false
    };
    const response = await this.api.post('/tasks/', payload); // Note the trailing slash
    return response.data;
  }

  async updateTask(taskId: string, taskData: { title?: string; description?: string; completed?: boolean }) {
    const response = await this.api.put(`/tasks/${taskId}/`, taskData); // Note the trailing slash
    return response.data;
  }

  async deleteTask(taskId: string) {
    const response = await this.api.delete(`/tasks/${taskId}/`); // Note the trailing slash
    return response.data;
  }
}

export default new ApiService();