import React from 'react';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'md',
  className = '',
}) => {
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-10 h-10',
    lg: 'w-16 h-16',
  };

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div className={`${sizeClasses[size]} relative`}>
        {/* 像素风格旋转方块 */}
        <div className="absolute inset-0">
          <div className="w-full h-full border-4 border-mc-grass animate-pulse-pixel" 
               style={{ 
                 clipPath: 'polygon(0 0, 100% 0, 100% 75%, 75% 100%, 0 100%)',
               }}
          />
        </div>
        <div className="absolute inset-1">
          <div className="w-full h-full border-4 border-mc-diamond animate-pulse-pixel animation-delay-200"
               style={{ 
                 clipPath: 'polygon(25% 0, 100% 0, 100% 100%, 0 100%, 0 25%)',
               }}
          />
        </div>
        <div className="absolute inset-2 flex items-center justify-center">
          <span className="text-mc-grass animate-pulse-pixel">⏳</span>
        </div>
      </div>
    </div>
  );
};

export default LoadingSpinner;
