import React from 'react';
import clsx from 'clsx';

type StatusType = 'auto_sku' | 'auto_name' | 'manual' | 'pending' | 'error';

interface StatusLabelProps {
  status: StatusType;
  confidence?: number;
  className?: string;
}

export function StatusLabel({ status, confidence, className }: StatusLabelProps) {
  const getStatusConfig = (type: StatusType) => {
    switch (type) {
      case 'auto_sku':
        return {
          label: 'Авто (SKU)',
          bgColor: 'bg-primary-50',
          textColor: 'text-primary-600',
          borderColor: 'border-primary-200',
        };
      case 'auto_name':
        return {
          label: 'Авто (имя)',
          bgColor: 'bg-success-50',
          textColor: 'text-success-600',
          borderColor: 'border-success-200',
        };
      case 'manual':
        return {
          label: 'Ручное',
          bgColor: 'bg-purple-50',
          textColor: 'text-purple-600',
          borderColor: 'border-purple-200',
        };
      case 'pending':
        return {
          label: 'В ожидании',
          bgColor: 'bg-warning-50',
          textColor: 'text-warning-600',
          borderColor: 'border-warning-200',
        };
      case 'error':
        return {
          label: 'Ошибка',
          bgColor: 'bg-error-50',
          textColor: 'text-error-600',
          borderColor: 'border-error-200',
        };
      default:
        return {
          label: 'Неизвестно',
          bgColor: 'bg-gray-50',
          textColor: 'text-gray-600',
          borderColor: 'border-gray-200',
        };
    }
  };

  const config = getStatusConfig(status);

  const getConfidenceColor = (value?: number) => {
    if (!value) return 'bg-gray-300';
    if (value >= 0.8) return 'bg-success-500';
    if (value >= 0.6) return 'bg-warning-500';
    return 'bg-error-500';
  };

  return (
    <div className={clsx('flex items-center space-x-2', className)}>
      {/* Status label */}
      <span
        className={clsx(
          'inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium border',
          'transition-all duration-200',
          config.bgColor,
          config.textColor,
          config.borderColor
        )}
      >
        {config.label}
      </span>

      {/* Confidence indicator */}
      {confidence !== undefined && (
        <div className="flex items-center space-x-1">
          <div className="w-12 h-1.5 bg-gray-200 rounded-full overflow-hidden">
            <div
              className={clsx('h-full transition-all duration-500 ease-out', getConfidenceColor(confidence))}
              style={{ width: `${confidence * 10}%` }}
            />
          </div>
          <span className="text-xs text-text-secondary font-medium">
            {Math.round(confidence * 100)}%
          </span>
        </div>
      )}
    </div>
  );
}

// Компонент для отображения статуса в виде бейджа
export const StatusBadge = ({ status, className }: StatusLabelProps) => {
  const getStatusConfig = (type: StatusType) => {
    switch (type) {
      case 'auto_sku':
        return {
          label: 'SKU',
          bgColor: 'bg-primary-100',
          textColor: 'text-primary-800',
        };
      case 'auto_name':
        return {
          label: 'NAME',
          bgColor: 'bg-success-100',
          textColor: 'text-success-800',
        };
      case 'manual':
        return {
          label: 'MANUAL',
          bgColor: 'bg-purple-100',
          textColor: 'text-purple-800',
        };
      case 'pending':
        return {
          label: 'PENDING',
          bgColor: 'bg-warning-100',
          textColor: 'text-warning-800',
        };
      case 'error':
        return {
          label: 'ERROR',
          bgColor: 'bg-error-100',
          textColor: 'text-error-800',
        };
      default:
        return {
          label: 'UNKNOWN',
          bgColor: 'bg-gray-100',
          textColor: 'text-gray-800',
        };
    }
  };

  const config = getStatusConfig(status);

  return (
    <span
      className={clsx(
        'inline-flex items-center px-2 py-1 rounded-md text-xs font-medium',
        config.bgColor,
        config.textColor,
        className
      )}
    >
      {config.label}
    </span>
  );
};