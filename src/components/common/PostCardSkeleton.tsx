import React from 'react';

const PostCardSkeleton: React.FC = () => {
  return (
    <div className="pixel-card p-6 animate-pulse">
      <div className="flex flex-col md:flex-row gap-4">
        {/* Avatar skeleton */}
        <div className="flex-shrink-0">
          <div className="w-14 h-14 bg-mc-stone border-4 border-black" />
        </div>
        
        {/* Content skeleton */}
        <div className="flex-1 space-y-3">
          {/* Title */}
          <div className="h-5 bg-mc-stone-light rounded w-3/4" />
          
          {/* Tags */}
          <div className="flex gap-2">
            <div className="h-6 bg-mc-stone-light rounded w-16" />
            <div className="h-6 bg-mc-stone-light rounded w-20" />
          </div>
          
          {/* Metadata */}
          <div className="flex gap-4">
            <div className="h-4 bg-mc-stone-light rounded w-24" />
            <div className="h-4 bg-mc-stone-light rounded w-16" />
            <div className="h-4 bg-mc-stone-light rounded w-16" />
            <div className="h-4 bg-mc-stone-light rounded w-20" />
          </div>
        </div>
        
        {/* Arrow */}
        <div className="flex-shrink-0 flex items-center justify-center">
          <div className="w-6 h-6 bg-mc-stone-light rounded" />
        </div>
      </div>
    </div>
  );
};

export default PostCardSkeleton;
