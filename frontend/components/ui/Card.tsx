import React from 'react';
import clsx from 'clsx';

interface CardProps {
  variant?: 'default' | 'bordered' | 'elevated';
  padding?: 'sm' | 'md' | 'lg';
  hover?: boolean;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export function Card({
  variant = 'default',
  padding = 'md',
  hover = false,
  children,
  className,
  onClick,
}: CardProps) {
  const baseClasses = 'card';
  
  const variantClasses = {
    default: 'shadow-sm',
    bordered: 'border-2 shadow-none',
    elevated: 'border-none shadow-md',
  };
  
  const paddingClasses = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  const classes = clsx(
    baseClasses,
    variantClasses[variant],
    paddingClasses[padding],
    'transition-all duration-200 hover:shadow-md',
    {
      'cursor-pointer': hover || onClick,
    },
    className
  );

  return (
    <div className={classes} onClick={onClick}>
      {children}
    </div>
  );
}