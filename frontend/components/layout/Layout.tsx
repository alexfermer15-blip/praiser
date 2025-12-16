import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { useTheme } from '../../hooks/useTheme';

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
    { name: 'Поставщики', href: '/suppliers', icon: '📦' },
    { name: 'Сайты', href: '/sites', icon: '🌐' },
    { name: 'Сопоставление', href: '/matching', icon: '🔄' },
    { name: 'Экспорт', href: '/export', icon: '📤' },
    { name: 'Настройки', href: '/settings', icon: '⚙️' },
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
      
      <div className="lg:pl-64 transition-all duration-300">
        <Header
          title={title || ''}
          breadcrumbs={breadcrumbs}
          actions={actions}
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          sidebarOpen={sidebarOpen}
        />
        
        <main className="py-6 transition-all duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="animate-fade-in">
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}