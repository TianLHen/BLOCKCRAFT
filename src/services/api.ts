import axios, { AxiosInstance, AxiosError } from 'axios';
import type {
  ApiResponse,
  User,
  Post,
  Comment,
  Skin,
  AuthCredentials,
  RegisterData,
  AuthResponse,
  GetPostsParams,
  GetSkinsParams,
  PaginatedResponse,
} from '../types';

class ApiClient {
  private client: AxiosInstance;
  private authToken: string | null = null;

  constructor(baseURL: string = '/api') {
    this.client = axios.create({
      baseURL,
      timeout: 15000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.authToken = localStorage.getItem('token');
    this.setupInterceptors();
  }

  private setupInterceptors() {
    // 请求拦截器
    this.client.interceptors.request.use(
      (config) => {
        const token = this.authToken || localStorage.getItem('token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // 响应拦截器
    this.client.interceptors.response.use(
      (response) => response.data,
      (error: AxiosError<ApiResponse>) => {
        const errorMessage = error.response?.data?.error 
          || error.response?.data?.message 
          || error.message 
          || '请求失败';

        // 401 未授权 - 清除 token 并触发事件
        if (error.response?.status === 401) {
          this.clearAuth();
          window.dispatchEvent(new CustomEvent('auth:logout'));
        }

        // 429 限流
        if (error.response?.status === 429) {
          console.warn('请求过于频繁，请稍后再试');
        }

        return Promise.reject(new Error(errorMessage));
      }
    );
  }

  setAuthToken(token: string) {
    this.authToken = token;
    localStorage.setItem('token', token);
  }

  clearAuth() {
    this.authToken = null;
    localStorage.removeItem('token');
  }

  isAuthenticated(): boolean {
    return !!this.authToken || !!localStorage.getItem('token');
  }

  // ==================== 认证相关 API ====================
  
  async register(data: RegisterData): Promise<ApiResponse<AuthResponse>> {
    return this.client.post('/auth/register', data);
  }

  async login(data: AuthCredentials): Promise<ApiResponse<AuthResponse>> {
    const response = await this.client.post<ApiResponse<AuthResponse>>('/auth/login', data);
    const responseData = response.data as any;
    if (responseData.success && responseData.data?.token) {
      this.setAuthToken(responseData.data.token);
    }
    return responseData;
  }

  async getCurrentUser(): Promise<ApiResponse<User>> {
    return this.client.get('/auth/me');
  }

  async updateProfile(data: Partial<User>): Promise<ApiResponse<User>> {
    return this.client.put('/auth/profile', data);
  }

  logout() {
    this.clearAuth();
  }

  // ==================== 帖子相关 API ====================

  async getPosts(params?: GetPostsParams): Promise<ApiResponse<PaginatedResponse<Post>>> {
    return this.client.get('/posts', { params });
  }

  async getPost(id: string): Promise<ApiResponse<Post>> {
    return this.client.get(`/posts/${id}`);
  }

  async createPost(data: Partial<Post>): Promise<ApiResponse<Post>> {
    return this.client.post('/posts', data);
  }

  async updatePost(id: string, data: Partial<Post>): Promise<ApiResponse<Post>> {
    return this.client.put(`/posts/${id}`, data);
  }

  async deletePost(id: string): Promise<ApiResponse<void>> {
    return this.client.delete(`/posts/${id}`);
  }

  async toggleLikePost(id: string): Promise<ApiResponse<{ liked: boolean }>> {
    return this.client.post(`/posts/${id}/like`);
  }

  // ==================== 评论相关 API ====================

  async getComments(postId: string): Promise<ApiResponse<Comment[]>> {
    return this.client.get(`/posts/${postId}/comments`);
  }

  async createComment(postId: string, data: { content: string; parentCommentId?: string }): Promise<ApiResponse<Comment>> {
    return this.client.post(`/posts/${postId}/comments`, data);
  }

  async deleteComment(id: string): Promise<ApiResponse<void>> {
    return this.client.delete(`/posts/comments/${id}`);
  }

  async toggleLikeComment(id: string): Promise<ApiResponse<{ liked: boolean }>> {
    return this.client.post(`/posts/comments/${id}/like`);
  }

  // ==================== 皮肤相关 API ====================

  async getSkins(params?: GetSkinsParams): Promise<ApiResponse<PaginatedResponse<Skin>>> {
    return this.client.get('/skins', { params });
  }

  async getSkin(id: string): Promise<ApiResponse<Skin>> {
    return this.client.get(`/skins/${id}`);
  }

  async uploadSkin(formData: FormData): Promise<ApiResponse<Skin>> {
    return this.client.post('/skins/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  }

  async updateSkin(id: string, data: Partial<Skin>): Promise<ApiResponse<Skin>> {
    return this.client.put(`/skins/${id}`, data);
  }

  async deleteSkin(id: string): Promise<ApiResponse<void>> {
    return this.client.delete(`/skins/${id}`);
  }

  async toggleLikeSkin(id: string): Promise<ApiResponse<{ liked: boolean }>> {
    return this.client.post(`/skins/${id}/like`);
  }

  async downloadSkin(id: string): Promise<ApiResponse<{ downloadUrl: string }>> {
    return this.client.post(`/skins/${id}/download`);
  }

  // ==================== 健康检查 ====================

  async healthCheck(): Promise<ApiResponse> {
    return this.client.get('/health');
  }
}

// 创建单例
export const api = new ApiClient();
export default api;
