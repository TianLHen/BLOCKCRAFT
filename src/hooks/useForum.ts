import { useState, useCallback } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../services/api';
import type { GetPostsParams, PaginatedResponse, Post, ApiResponse } from '../types';

export const useForum = (initialParams: GetPostsParams = {}) => {
  const [params, setParams] = useState<GetPostsParams>({
    page: 1,
    limit: 10,
    category: 'all',
    sortBy: 'createdAt',
    ...initialParams,
  });

  const { data, isLoading, error, refetch } = useQuery<ApiResponse<PaginatedResponse<Post>>>({
    queryKey: ['posts', params],
    queryFn: () => api.getPosts(params),
    staleTime: 5 * 60 * 1000, // 5分钟
  });

  const posts = data?.data?.items || [];
  const pagination = data?.data?.pagination;

  const setActiveTab = useCallback((category: string) => {
    setParams(prev => ({ ...prev, category, page: 1 }));
  }, []);

  const setCurrentPage = useCallback((page: number) => {
    setParams(prev => ({ ...prev, page }));
  }, []);

  const setSortBy = useCallback((sortBy: GetPostsParams['sortBy']) => {
    setParams(prev => ({ ...prev, sortBy, page: 1 }));
  }, []);

  const search = useCallback((searchTerm: string) => {
    setParams(prev => ({ ...prev, search: searchTerm || undefined, page: 1 }));
  }, []);

  return {
    posts,
    pagination,
    isLoading,
    error,
    params,
    setActiveTab,
    setCurrentPage,
    setSortBy,
    search,
    refetch,
  };
};
