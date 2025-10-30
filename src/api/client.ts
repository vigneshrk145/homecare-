import axios, { AxiosResponse, AxiosError } from 'axios';
import { ApiError } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://jsonplaceholder.typicode.com';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
   
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error: AxiosError) => {
    const apiError: ApiError = {
      message: error.message || 'An unexpected error occurred',
      status: error.response?.status,
      code: error.code,
    };

    if (error.response?.status === 401) {
      // Handle unauthorized access
      // Example: redirect to login page
      apiError.message = 'Unauthorized access. Please login again.';
    } else if (error.response?.status === 404) {
      apiError.message = 'Resource not found.';
    } else if (error.response?.status === 500) {
      apiError.message = 'Internal server error. Please try again later.';
    } else if (!error.response) {
      apiError.message = 'Network error. Please check your connection.';
    }

    return Promise.reject(apiError);
  }
);

// Generic API methods
export const apiMethods = {
  get: <T>(url: string, params?: Record<string, any>): Promise<AxiosResponse<T>> => {
    return apiClient.get(url, { params });
  },

 
};

export default apiClient;