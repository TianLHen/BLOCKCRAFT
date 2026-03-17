import { useState, useCallback } from 'react';

interface UsePaginationOptions {
  initialPage?: number;
  initialLimit?: number;
  total?: number;
}

export const usePagination = (options: UsePaginationOptions = {}) => {
  const { initialPage = 1, initialLimit = 10, total = 0 } = options;
  
  const [page, setPage] = useState(initialPage);
  const [limit, setLimit] = useState(initialLimit);

  const totalPages = Math.ceil(total / limit);
  const hasNext = page < totalPages;
  const hasPrev = page > 1;

  const goToPage = useCallback((newPage: number) => {
    setPage(Math.max(1, Math.min(newPage, totalPages || newPage)));
  }, [totalPages]);

  const nextPage = useCallback(() => {
    if (hasNext) {
      setPage(p => p + 1);
    }
  }, [hasNext]);

  const prevPage = useCallback(() => {
    if (hasPrev) {
      setPage(p => p - 1);
    }
  }, [hasPrev]);

  const goToFirst = useCallback(() => setPage(1), []);
  const goToLast = useCallback(() => totalPages && setPage(totalPages), [totalPages]);

  const reset = useCallback(() => {
    setPage(initialPage);
    setLimit(initialLimit);
  }, [initialPage, initialLimit]);

  return {
    page,
    limit,
    totalPages,
    hasNext,
    hasPrev,
    setPage: goToPage,
    setLimit,
    nextPage,
    prevPage,
    goToFirst,
    goToLast,
    reset,
  };
};
