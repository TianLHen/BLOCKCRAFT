import React from 'react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ 
  currentPage, 
  totalPages, 
  onPageChange 
}) => {
  if (totalPages <= 1) return null;

  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, '...', totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1, '...', totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages);
      }
    }
    
    return pages;
  };

  return (
    <div className="flex justify-center items-center gap-2">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage <= 1}
        className={`pixel-btn px-4 py-2 font-mono text-sm ${
          currentPage <= 1 
            ? 'bg-gray-600 cursor-not-allowed opacity-50' 
            : 'bg-mc-stone-light text-white hover:bg-mc-stone'
        }`}
      >
        ← 上一页
      </button>
      
      {getPageNumbers().map((page, index) => (
        <button
          key={index}
          onClick={() => typeof page === 'number' && onPageChange(page)}
          disabled={typeof page !== 'number'}
          className={`px-4 py-2 font-mono text-sm border-2 border-black ${
            typeof page !== 'number'
              ? 'bg-transparent text-gray-400 cursor-default'
              : currentPage === page
              ? 'bg-mc-diamond text-mc-stone'
              : 'bg-mc-stone-light text-white hover:bg-mc-stone'
          }`}
        >
          {page}
        </button>
      ))}
      
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage >= totalPages}
        className={`pixel-btn px-4 py-2 font-mono text-sm ${
          currentPage >= totalPages 
            ? 'bg-gray-600 cursor-not-allowed opacity-50' 
            : 'bg-mc-stone-light text-white hover:bg-mc-stone'
        }`}
      >
        下一页 →
      </button>
    </div>
  );
};

export default Pagination;
