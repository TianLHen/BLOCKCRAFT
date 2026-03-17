import React from 'react';

interface EmptyStateProps {
  icon: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  action,
  className = '',
}) => {
  return (
    <div className={`pixel-card p-12 text-center ${className}`} role="status" aria-live="polite">
      <div className="text-6xl mb-6 animate-float" aria-hidden="true">
        {icon}
      </div>
      <h3 className="font-pixel text-lg text-white pixel-text mb-3">
        {title}
      </h3>
      {description && (
        <p className="font-mono text-sm text-gray-400 mb-6 max-w-md mx-auto">
          {description}
        </p>
      )}
      {action && (
        <div className="flex justify-center">
          {action}
        </div>
      )}
    </div>
  );
};

export default EmptyState;
