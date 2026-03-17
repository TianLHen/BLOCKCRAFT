import { useState, useCallback } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../services/api';
import type { GetSkinsParams, PaginatedResponse, Skin, ApiResponse } from '../types';

export const useSkins = (initialParams: GetSkinsParams = {}) => {
  const [params, setParams] = useState<GetSkinsParams>({
    page: 1,
    limit: 12,
    category: 'all',
    sortBy: 'createdAt',
    ...initialParams,
  });

  const { data, isLoading, error, refetch } = useQuery<ApiResponse<PaginatedResponse<Skin>>>({
    queryKey: ['skins', params],
    queryFn: () => api.getSkins(params),
    staleTime: 5 * 60 * 1000, // 5分钟
  });

  const skins = data?.data?.items || [];
  const pagination = data?.data?.pagination;

  const setActiveTab = useCallback((category: string) => {
    setParams(prev => ({ ...prev, category, page: 1 }));
  }, []);

  const setCurrentPage = useCallback((page: number) => {
    setParams(prev => ({ ...prev, page }));
  }, []);

  const setSortBy = useCallback((sortBy: GetSkinsParams['sortBy']) => {
    setParams(prev => ({ ...prev, sortBy, page: 1 }));
  }, []);

  const search = useCallback((searchTerm: string) => {
    setParams(prev => ({ ...prev, search: searchTerm || undefined, page: 1 }));
  }, []);

  return {
    skins,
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
