import React from 'react';
import clsx from 'clsx';

interface SkeletonProps {
  variant?: 'text' | 'avatar' | 'card' | 'custom';
  width?: string;
  height?: string;
  className?: string;
  lines?: number; // для текста
}

export function Skeleton({
  variant = 'text',
  width,
  height,
  className,
  lines = 1,
}: SkeletonProps) {
  const baseClasses = 'skeleton';
  
  const variantClasses = {
    text: 'h-4 mb-2 rounded-md',
    avatar: 'w-12 h-12 rounded-lg',
    card: 'h-24 rounded-lg',
    custom: '',
  };

  const classes = clsx(
    baseClasses,
    variantClasses[variant],
    className
  );

  const style = {
    width: width || (variant === 'text' ? '100%' : undefined),
    height: height || (variant === 'text' ? '1rem' : undefined),
  };

  if (variant === 'text' && lines > 1) {
    return (
      <div className={className}>
        {Array.from({ length: lines }).map((_, index) => (
          <div
            key={index}
            className={clsx(
              baseClasses,
              variantClasses.text,
              index === lines - 1 ? 'w-3/4' : 'w-full'
            )}
            style={{
              ...style,
              width: index === lines - 1 ? '75%' : '100%',
            }}
          />
        ))}
      </div>
    );
  }

  return <div className={classes} style={style} />;
}

// Компоненты для конкретных случаев использования
export const SkeletonText = ({ lines = 3, className }: { lines?: number; className?: string }) => (
  <Skeleton variant="text" lines={lines} className={className} />
);

export const SkeletonAvatar = ({ size = 'medium', className }: { size?: 'small' | 'medium' | 'large'; className?: string }) => {
  const sizeClasses = {
    small: 'w-8 h-8',
    medium: 'w-12 h-12',
    large: 'w-16 h-16',
  };
  
  return (
    <Skeleton 
      variant="avatar" 
      className={clsx(sizeClasses[size], className)} 
    />
  );
};

export const SkeletonCard = ({ className }: { className?: string }) => (
  <div className={clsx('p-4', className)}>
    <div className="flex items-center space-x-4 mb-4">
      <SkeletonAvatar />
      <div className="flex-1">
        <Skeleton variant="text" width="60%" />
        <Skeleton variant="text" width="40%" />
      </div>
    </div>
    <SkeletonText lines={2} />
  </div>
);