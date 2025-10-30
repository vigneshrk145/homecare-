export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export interface Service {
  id: number;
  name: string;
  icon: string;
  description?: string;
  color: string;
}

export interface BookedService {
  id: number;
  title: string;
  price: number;
  originalPrice?: number;
  rating: number;
  image: string;
  description?: string;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface ApiError {
  message: string;
  status?: number;
  code?: string;
}