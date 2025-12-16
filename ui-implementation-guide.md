# Практическое руководство по внедрению UI архитектуры PRAISER

## 1. Подготовка проекта

### 1.1 Обновление зависимостей

```bash
# Убедитесь, что установлены все необходимые пакеты
npm install @headlessui/react @heroicons/react lucide-react clsx
npm install tailwindcss@latest @tailwindcss/forms @tailwindcss/typography
```

### 1.2 Структура директорий

```
frontend/
├── components/
│   ├── ui/              # Базовые UI компоненты
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── Modal.tsx
│   │   ├── Table.tsx
│   │   └── index.ts
│   ├── layout/          # Layout компоненты
│   │   ├── Sidebar.tsx
│   │   ├── Header.tsx
│   │   ├── Layout.tsx
│   │   └── index.ts
│   ├── business/        # Бизнес-компоненты PRAISER
│   │   ├── MetricCard.tsx
│   │   ├── SupplierCard.tsx
│   │   ├── StatusLabel.tsx
│   │   ├── MatchingTable.tsx
│   │   └── index.ts
│   └── utils/           # Утилитарные компоненты
│       ├── Skeleton.tsx
│       ├── LoadingSpinner.tsx
│       └── index.ts
├── hooks/
│   ├── useTheme.ts      # Хук для управления темой
│   └── useLocalStorage.ts
├── styles/
│   ├── globals.css      # Глобальные стили
│   ├── components.css   # Стили компонентов
│   └── themes.css       # Переменные тем
└── types/
    ├── ui.ts            # Типы для UI компонентов
    └── business.ts      # Типы для бизнес-логики
```

## 2. Настройка Tailwind CSS

### 2.1 Обновление tailwind.config.js

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class', // Включаем тёмную тему через класс
  theme: {
    extend: {
      colors: {
        // Основная цветовая схема
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb', // Основной акцентный цвет
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
        // Фоны
        bg: {
          primary: '#f5f5f7',    // Очень светло-серый
          secondary: '#ffffff',   // Белый для карточек
          tertiary: '#fafafa',    // Дополнительный фон
        },
        // Текст
        text: {
          primary: '#111827',     // Основной текст
          secondary: '#6b7280',   // Вторичный текст
          tertiary: '#9ca3af',    // Менее важный текст
        },
        // Границы
        border: {
          DEFAULT: '#e5e7eb',    // Основная граница
        },
        // Статусы
        success: {
          50: '#f0fdf4',
          500: '#22c55e',
          600: '#16a34a',
        },
        warning: {
          50: '#fffbeb',
          500: '#f59e0b',
          600: '#d97706',
        },
        error: {
          50: '#fef2f2',
          500: '#ef4444',
          600: '#dc2626',
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
      },
      fontWeight: {
        'medium': '500',
        'semibold': '600',
      },
      borderRadius: {
        'sm': '0.5rem',    // 8px
        'md': '0.625rem',  // 10px
        'lg': '0.75rem',   // 12px
      },
      boxShadow: {
        'sm': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'md': '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'skeleton': 'skeleton 1.5s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        skeleton: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
};
```

### 2.2 Обновление globals.css

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* CSS переменные для тем */
:root {
  /* Светлая тема */
  --bg-primary: 243 245 247;    /* #f3f5f7 */
  --bg-secondary: 255 255 255;  /* #ffffff */
  --bg-tertiary: 250 250 250;   /* #fafafa */
  --text-primary: 17 24 39;     /* #111827 */
  --text-secondary: 107 114 128; /* #6b7280 */
  --text-tertiary: 156 163 175; /* #9ca3af */
  --border-color: 229 231 235;  /* #e5e7eb */
}

.dark {
  /* Тёмная тема */
  --bg-primary: 2 6 23;         /* #020617 */
  --bg-secondary: 17 24 39;     /* #111827 */
  --bg-tertiary: 15 23 42;      /* #0f172a */
  --text-primary: 229 231 235;  /* #e5e7eb */
  --text-secondary: 156 163 175; /* #9ca3af */
  --text-tertiary: 107 114 128; /* #6b7280 */
  --border-color: 31 41 55;     /* #1f2937 */
}

/* Базовые стили */
@layer base {
  html {
    font-family: 'Inter', system-ui, sans-serif;
  }
  
  body {
    @apply bg-bg-primary text-text-primary;
  }
}

/* Компонентные стили */
@layer components {
  /* Кнопки */
  .btn {
    @apply inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2;
  }
  
  .btn-primary {
    @apply bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500;
  }
  
  .btn-ghost {
    @apply bg-transparent border border-border-color text-text-secondary hover:bg-bg-tertiary hover:text-text-primary;
  }
  
  .btn-danger {
    @apply bg-error-500 text-white hover:bg-error-600 focus:ring-error-500;
  }
  
  /* Карточки */
  .card {
    @apply bg-bg-secondary border border-border-color rounded-md shadow-sm;
  }
  
  .card-hover {
    @apply transition-shadow duration-200 hover:shadow-md;
  }
  
  /* Формы */
  .input {
    @apply w-full px-3 py-2 text-sm border border-border-color rounded-md bg-bg-secondary text-text-primary placeholder-text-tertiary transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent;
  }
  
  .input-error {
    @apply border-error-500 focus:ring-error-500;
  }
  
  /* Таблицы */
  .table {
    @apply w-full bg-bg-secondary border border-border-color rounded-md overflow-hidden;
  }
  
  .table-header {
    @apply bg-bg-tertiary border-b border-border-color;
  }
  
  .table-row {
    @apply border-b border-border-color transition-colors duration-150 hover:bg-bg-tertiary;
  }
  
  .table-row:last-child {
    @apply border-b-0;
  }
  
  .table-cell {
    @apply px-4 py-3 text-sm text-text-primary;
  }
  
  /* Скелетоны */
  .skeleton {
    @apply bg-gradient-to-r from-bg-tertiary via-border-color to-bg-tertiary bg-[length:200%_100%] animate-skeleton;
  }
}

/* Утилитарные классы */
@layer utilities {
  .text-gradient {
    @apply bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent;
  }
  
  .hover-lift {
    @apply transition-transform duration-200 hover:-translate-y-1;
  }
  
  .focus-ring {
    @apply focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2;
  }
}
```

## 3. Хук для управления темой

### 3.1 useTheme.ts

```typescript
import { useState, useEffect } from 'react';

type Theme = 'light' | 'dark';

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    // Проверяем localStorage
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme') as Theme;
      if (savedTheme) return savedTheme;
      
      // Проверяем системные настройки
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    
    // Сохраняем в localStorage
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return { theme, toggleTheme };
}
```

## 4. Базовые компоненты

### 4.1 Button.tsx

```typescript
import React from 'react';
import clsx from 'clsx';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

export function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  children,
  onClick,
  type = 'button',
}: ButtonProps) {
  const baseClasses = 'btn';
  
  const variantClasses = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    ghost: 'btn-ghost',
    danger: 'btn-danger',
  };
  
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  const classes = clsx(
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    {
      'w-full': fullWidth,
      'opacity-50 cursor-not-allowed': disabled || loading,
    }
  );

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled || loading}
    >
      {loading && (
        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current border-t-transparent mr-2" />
      )}
      {leftIcon && <span className="mr-2">{leftIcon}</span>}
      {children}
      {rightIcon && <span className="ml-2">{rightIcon}</span>}
    </button>
  );
}
```

### 4.2 Card.tsx

```typescript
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
    {
      'card-hover cursor-pointer': hover || onClick,
    },
    className
  );

  return (
    <div className={classes} onClick={onClick}>
      {children}
    </div>
  );
}
```

## 5. Layout компоненты

### 5.1 Layout.tsx

```typescript
import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { useTheme } from '../hooks/useTheme';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  breadcrumbs?: { label: string; href?: string }[];
  actions?: React.ReactNode;
}

export function Layout({ 
  children, 
  title, 
  breadcrumbs = [], 
  actions 
}: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();

  const navigationItems = [
    { name: 'Dashboard', href: '/', icon: '📊' },
    { name: 'Suppliers', href: '/suppliers', icon: '📦' },
    { name: 'Sites', href: '/sites', icon: '🌐' },
    { name: 'Matching', href: '/matching', icon: '🔄' },
    { name: 'Exports', href: '/exports', icon: '📤' },
    { name: 'Settings', href: '/settings', icon: '⚙️' },
  ];

  return (
    <div className="min-h-screen bg-bg-primary">
      <Sidebar
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        navigationItems={navigationItems}
        currentPath={router.pathname}
        theme={theme}
        onThemeToggle={toggleTheme}
      />
      
      <div className="lg:pl-64">
        <Header
          title={title || ''}
          breadcrumbs={breadcrumbs}
          actions={actions}
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
        />
        
        <main className="py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
```

## 6. Порядок внедрения

### Этап 1: Базовая настройка (1 день)
1. Обновить `tailwind.config.js`
2. Обновить `globals.css`
3. Создать структуру директорий
4. Настроить хук `useTheme`

### Этап 2: Базовые компоненты (1-2 дня)
1. Создать базовые компоненты (Button, Card, Input)
2. Создать утилитарные компоненты (Skeleton, Spinner)
3. Создать Layout компоненты (Sidebar, Header)
4. Тестирование базовой функциональности

### Этап 3: Бизнес-компоненты (2-3 дня)
1. Создать MetricCard для Dashboard
2. Создать SupplierCard для страницы поставщиков
3. Создать StatusLabel и MatchingTable
4. Создать ExportBlock для страницы экспорта

### Этап 4: Миграция страниц (2-3 дня)
1. Обновить главную страницу с новым Layout
2. Мигрировать страницу поставщиков
3. Мигрировать страницу сопоставления
4. Мигрировать страницу экспорта
5. Мигрировать страницу сайтов

### Этап 5: Финализация (1 день)
1. Тестирование адаптивности
2. Проверка тёмной темы
3. Оптимизация производительности
4. Финальное тестирование UX

## 7. Рекомендации по разработке

### 7.1 Компонентный подход
- Каждый компонент должен быть независимым
- Используйте TypeScript для типизации пропсов
- Применяйте составной паттерн для сложных компонентов

### 7.2 Тестирование
- Тестируйте компоненты в обеих темах
- Проверяйте адаптивность на разных размерах экрана
- Используйте Storybook для документации компонентов

### 7.3 Производительность
- Используйте React.memo для чистых компонентов
- Оптимизируйте рендеринг таблиц с виртуализацией
- Лениво загружайте тяжёлые компоненты

### 7.4 Доступность
- Используйте семантическую HTML-разметку
- Обеспечьте навигацию с клавиатуры
- Добавьте ARIA-атрибуты для скринридеров

Это руководство обеспечит системный подход к внедрению нового UI в соответствии с архитектурным планом.