// 通用 API 响应类型
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  details?: any;
}

// 分页响应类型
export interface PaginatedResponse<T> {
  items: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

// 用户类型
export interface User {
  id: string;
  _id?: string;
  username: string;
  email: string;
  avatar?: string;
  role: 'user' | 'admin';
  bio?: string;
  minecraftUUID?: string;
  followers?: string[];
  following?: string[];
  likedPosts?: string[];
  createdAt: string;
  updatedAt: string;
}

// 帖子类型
export interface Post {
  id: string;
  _id?: string;
  title: string;
  content: string;
  author: User;
  category: 'discussion' | 'tutorial' | 'showcase' | 'resource' | 'help';
  tags: string[];
  images: string[];
  likes: string[];
  commentsCount: number;
  views: number;
  isPinned: boolean;
  isEssence: boolean;
  isLocked: boolean;
  createdAt: string;
  updatedAt: string;
}

// 评论类型
export interface Comment {
  id: string;
  _id?: string;
  content: string;
  author: User;
  post: string;
  parentComment?: string;
  replies: Comment[];
  likes: string[];
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
}

// 皮肤类型
export interface Skin {
  id: string;
  _id?: string;
  name: string;
  description: string;
  author: User;
  imageUrl: string;
  downloadUrl: string;
  category: 'warrior' | 'magic' | 'animal' | 'anime' | 'movie' | 'game' | 'original';
  tags: string[];
  likes: string[];
  downloads: number;
  views: number;
  isFeatured: boolean;
  isRecent: boolean;
  isApproved: boolean;
  createdAt: string;
  updatedAt: string;
}

// 认证相关类型
export interface AuthCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

// 查询参数类型
export interface GetPostsParams {
  page?: number;
  limit?: number;
  category?: string;
  sortBy?: 'createdAt' | 'hot' | 'views';
  search?: string;
}

export interface GetSkinsParams {
  page?: number;
  limit?: number;
  category?: string;
  sortBy?: 'createdAt' | 'popular' | 'downloads' | 'likes';
  search?: string;
}
