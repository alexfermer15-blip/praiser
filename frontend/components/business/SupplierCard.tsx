import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { EyeIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';

interface Supplier {
  id: number;
  name: string;
  defaultCurrency: string;
  productCount: number;
  mappingProgress: number;
  lastUpdate: Date;
}

interface SupplierCardProps {
  supplier: Supplier;
  onEdit?: () => void;
  onDelete?: () => void;
  onViewProducts?: () => void;
  loading?: boolean;
  className?: string;
}

export function SupplierCard({
  supplier,
  onEdit,
  onDelete,
  onViewProducts,
  loading = false,
  className,
}: SupplierCardProps) {
  if (loading) {
    return (
      <Card className={className}>
        <div className="p-6">
          <div className="flex items-center space-x-4 mb-4">
            <div className="skeleton w-12 h-12 rounded-full"></div>
            <div className="flex-1">
              <div className="skeleton h-5 w-32 rounded mb-2"></div>
              <div className="skeleton h-4 w-24 rounded"></div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="text-center">
              <div className="skeleton h-6 w-16 mx-auto rounded mb-1"></div>
              <div className="skeleton h-3 w-20 mx-auto rounded"></div>
            </div>
            <div className="text-center">
              <div className="skeleton h-6 w-16 mx-auto rounded mb-1"></div>
              <div className="skeleton h-3 w-20 mx-auto rounded"></div>
            </div>
          </div>
          <div className="mb-4">
            <div className="skeleton h-2 w-full rounded mb-2"></div>
            <div className="skeleton h-4 w-16 rounded"></div>
          </div>
        </div>
      </Card>
    );
  }

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return 'bg-success-500';
    if (progress >= 50) return 'bg-warning-500';
    return 'bg-error-500';
  };

  return (
    <Card className={clsx('transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg', className)}>
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center space-x-4 mb-4">
          <div className="flex-shrink-0 w-12 h-12 bg-primary-600 rounded-lg flex items-center justify-center text-white font-semibold text-lg shadow-sm">
            {supplier.name.charAt(0)}
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-text-primary mb-1">
              {supplier.name}
            </h3>
            <p className="text-sm text-text-secondary">
              Валюта: {supplier.defaultCurrency}
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="text-center p-3 bg-bg-tertiary rounded-md">
            <div className="text-lg font-semibold text-text-primary">
              {supplier.productCount}
            </div>
            <div className="text-xs text-text-secondary">
              Товаров
            </div>
          </div>
          <div className="text-center p-3 bg-bg-tertiary rounded-md">
            <div className="text-lg font-semibold text-text-primary">
              {new Date(supplier.lastUpdate).toLocaleDateString()}
            </div>
            <div className="text-xs text-text-secondary">
              Обновлено
            </div>
          </div>
        </div>

        {/* Progress */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-text-primary">
              Покрытие маппингами
            </span>
            <span className="text-sm font-semibold text-primary-600">
              {supplier.mappingProgress}%
            </span>
          </div>
          <div className="w-full h-2 bg-border-color rounded-full overflow-hidden">
            <div
              className={clsx(
                'h-full transition-all duration-500 ease-out',
                getProgressColor(supplier.mappingProgress)
              )}
              style={{ width: `${supplier.mappingProgress}%` }}
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end space-x-2 pt-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={onViewProducts}
            className="flex items-center"
          >
            <EyeIcon className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={onEdit}
            className="flex items-center"
          >
            <PencilIcon className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={onDelete}
            className="text-error-600 hover:text-error-700 hover:bg-error-50 flex items-center"
          >
            <TrashIcon className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </Card>
 );
}