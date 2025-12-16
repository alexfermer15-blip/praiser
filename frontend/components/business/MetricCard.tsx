import React from 'react';
import { Card } from '../ui/Card';
import clsx from 'clsx';

interface MetricChange {
  value: number;
  type: 'increase' | 'decrease' | 'neutral';
}

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: MetricChange;
  icon?: React.ReactNode;
  loading?: boolean;
  className?: string;
}

export function MetricCard({
  title,
  value,
  change,
  icon,
  loading = false,
  className,
}: MetricCardProps) {
  if (loading) {
    return (
      <Card className={className}>
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="skeleton h-4 w-24 rounded"></div>
            <div className="skeleton h-8 w-8 rounded-lg"></div>
          </div>
          <div className="skeleton h-8 w-16 rounded mb-2"></div>
          <div className="skeleton h-4 w-20 rounded"></div>
        </div>
      </Card>
    );
  }

  const getChangeIcon = (type: MetricChange['type']) => {
    switch (type) {
      case 'increase':
        return '↑';
      case 'decrease':
        return '↓';
      default:
        return '→';
    }
  };

  const getChangeColor = (type: MetricChange['type']) => {
    switch (type) {
      case 'increase':
        return 'text-success-600';
      case 'decrease':
        return 'text-error-600';
      default:
        return 'text-text-secondary';
    }
  };

  return (
    <Card className={clsx('transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg', className)}>
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-medium text-text-secondary">{title}</h3>
          {icon && (
            <div className="flex-shrink-0 w-10 h-10 bg-primary-10 rounded-lg flex items-center justify-center text-primary-60 shadow-sm">
              {icon}
            </div>
          )}
        </div>

        {/* Value */}
        <div className="text-3xl font-bold text-text-primary mb-2">
          {value}
        </div>

        {/* Change indicator */}
        {change && (
          <div className={clsx(
            'flex items-center text-sm font-semibold',
            getChangeColor(change.type)
          )}>
            <span className="mr-1">{getChangeIcon(change.type)}</span>
            <span>{Math.abs(change.value)}%</span>
          </div>
        )}
      </div>
    </Card>
  );
}