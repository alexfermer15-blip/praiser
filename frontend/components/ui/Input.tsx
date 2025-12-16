import React from 'react';
import clsx from 'clsx';

interface InputProps {
  type?: 'text' | 'email' | 'password' | 'number';
  label?: string;
  placeholder?: string;
  error?: string;
  helper?: string;
  required?: boolean;
  disabled?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
}

export function Input({
  type = 'text',
  label,
  placeholder,
  error,
  helper,
  required = false,
  disabled = false,
  leftIcon,
  rightIcon,
  value,
  onChange,
  className,
}: InputProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (onChange) {
      onChange(e.target.value);
    }
  };

  return (
    <div className="mb-4">
      {label && (
        <label className={clsx(
          'block text-sm font-medium mb-2',
          required && 'after:content-["_*"] after:text-error-500 after:ml-1'
        )}>
          {label}
        </label>
      )}
      
      <div className="relative">
        {leftIcon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-tertiary">
            {leftIcon}
          </div>
        )}
        
        <input
          type={type}
          className={clsx(
            'input',
            'transition-all duration-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent',
            {
              'pl-10': leftIcon,
              'pr-10': rightIcon,
              'input-error focus:ring-error-500': error,
            },
            className
          )}
          placeholder={placeholder}
          disabled={disabled}
          value={value}
          onChange={handleChange}
        />
        
        {rightIcon && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-text-tertiary">
            {rightIcon}
          </div>
        )}
      </div>
      
      {error && (
        <p className="mt-1 text-xs text-error-500">{error}</p>
      )}
      
      {helper && !error && (
        <p className="mt-1 text-xs text-text-tertiary">{helper}</p>
      )}
    </div>
  );
}