import React from 'react';
import { useRouter } from 'next/router';
import clsx from 'clsx';
import { SunIcon, MoonIcon } from '@heroicons/react/24/outline';

interface NavigationItem {
  name: string;
  href: string;
  icon: string;
}

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  navigationItems: NavigationItem[];
  currentPath: string;
  theme: 'light' | 'dark';
  onThemeToggle: () => void;
}

export function Sidebar({
  isOpen,
  onToggle,
  navigationItems,
  currentPath,
  theme,
  onThemeToggle,
}: SidebarProps) {
  const router = useRouter();

  const handleNavigation = (href: string) => {
    router.push(href);
    // Закрываем сайдбар на мобильных устройствах
    if (window.innerWidth < 1024) {
      onToggle();
    }
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          onClick={onToggle}
        >
          <div className="absolute inset-0 bg-black opacity-50" />
        </div>
      )}

      {/* Sidebar */}
      <div
        className={clsx(
          'fixed inset-y-0 left-0 z-50 w-64 bg-bg-secondary border-r border-border-color transform transition-all duration-300 ease-in-out lg:translate-x-0 shadow-xl',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Logo */}
        <div className="flex items-center justify-center h-16 px-6 border-b border-border-color">
          <div className="flex items-center">
            <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-r from-primary-600 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-sm">
              P
            </div>
            <div className="ml-3 text-xl font-bold text-text-primary">
              RAISER
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-1">
          {navigationItems.map((item) => {
            const isActive = currentPath === item.href || 
              (item.href !== '/' && currentPath.startsWith(item.href));
            
            return (
              <button
                key={item.name}
                onClick={() => handleNavigation(item.href)}
                className={clsx(
                  'w-full group flex items-center px-3 py-2.5 text-sm font-medium rounded-md transition-all duration-200 hover:translate-x-1',
                  isActive
                    ? 'bg-primary-50 text-primary-600 border-r-2 border-primary-600 shadow-sm'
                    : 'text-text-secondary hover:bg-bg-tertiary hover:text-text-primary'
                )}
              >
                <span className="mr-3 text-lg">{item.icon}</span>
                {item.name}
              </button>
            );
          })}
        </nav>

        {/* Theme Toggle */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-border-color">
          <button
            onClick={onThemeToggle}
            className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium text-text-secondary bg-bg-tertiary border-border-color rounded-md hover:bg-bg-primary transition-all duration-200 shadow-sm"
          >
            <span>Тема</span>
            {theme === 'light' ? (
              <MoonIcon className="w-5 h-5" />
            ) : (
              <SunIcon className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>
    </>
  );
}