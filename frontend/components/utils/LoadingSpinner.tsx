import React from 'react';
import clsx from 'clsx';
import { Skeleton } from './Skeleton';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  color?: 'primary' | 'secondary' | 'white';
  className?: string;
}

export function LoadingSpinner({
  size = 'md',
  color = 'primary',
  className,
}: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
  };

  const colorClasses = {
    primary: 'border-primary-600',
    secondary: 'border-text-secondary',
    white: 'border-white',
  };

  const classes = clsx(
    'animate-spin rounded-full border-2 border-t-transparent',
    'transition-all duration-200',
    sizeClasses[size],
    colorClasses[color],
    className
  );

  return <div className={classes} />;
}

// Компонент для кнопки с загрузкой
export const ButtonLoader = ({ size = 'sm' }: { size?: 'sm' | 'md' | 'lg' }) => (
  <LoadingSpinner size={size} color="white" />
);

// Компонент для центрированного загрузчика
export const CenteredLoader = ({ 
  size = 'lg', 
  className 
}: { 
  size?: 'sm' | 'md' | 'lg'; 
  className?: string; 
}) => (
  <div className={clsx('flex items-center justify-center p-8', className)}>
    <LoadingSpinner size={size} />
  </div>
);

// Компонент для полноэкранного загрузчика
export const FullScreenLoader = () => (
  <div className="fixed inset-0 bg-bg-primary bg-opacity-75 flex items-center justify-center z-50">
    <LoadingSpinner size="lg" />
  </div>
);

// Компонент для загрузки таблицы
export const TableLoader = ({ rows = 5, columns = 4 }: { rows?: number; columns?: number }) => (
  <div className="w-full">
    <div className="border border-border-color rounded-md overflow-hidden">
      {/* Заголовок таблицы */}
      <div className="bg-bg-tertiary border-b border-border-color p-4">
        <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
          {Array.from({ length: columns }).map((_, index) => (
            <Skeleton key={index} variant="text" height="1rem" />
          ))}
        </div>
      </div>
      
      {/* Строки таблицы */}
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div key={rowIndex} className="border-b border-border-color p-4 last:border-b-0">
          <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
            {Array.from({ length: columns }).map((_, colIndex) => (
              <Skeleton key={colIndex} variant="text" height="1rem" />
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>
);