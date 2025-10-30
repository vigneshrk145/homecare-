
import { Post } from '@/types';

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://jsonplaceholder.typicode.com';
const POSTS_ENDPOINT = `${BASE_URL}/posts`;

export const postsApi = {
  // Get all posts
  getPosts: async (): Promise<Post[]> => {
    try {
      const response = await fetch(POSTS_ENDPOINT);
      if (!response.ok) {
        throw new Error('Failed to fetch posts');
      }
      const data: Post[] = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching posts:', error);
      throw error;
    }
  },
};