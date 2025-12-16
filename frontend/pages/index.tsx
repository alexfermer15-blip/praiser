import Head from 'next/head';
import { Layout } from '../components/layout/Layout';
import { MetricCard } from '../components/business';
import { Button } from '../components/ui';
import clsx from 'clsx';
import {
  ChartBarIcon,
  DocumentTextIcon,
  CurrencyDollarIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';

export default function Home() {
  // Моковые данные для метрик
  const metrics = [
    {
      title: 'Поставщики',
      value: 12,
      change: { value: 8.5, type: 'increase' as const },
      icon: <DocumentTextIcon className="w-5 h-5" />,
    },
    {
      title: 'Товаров обработано',
      value: '1,247',
      change: { value: 12.3, type: 'increase' as const },
      icon: <ChartBarIcon className="w-5 h-5" />,
    },
    {
      title: 'Последнее обновление',
      value: '2 часа назад',
      icon: <ArrowPathIcon className="w-5 h-5" />,
    },
    {
      title: 'Не смэтченных товаров',
      value: 23,
      change: { value: -5.2, type: 'decrease' as const },
      icon: <CurrencyDollarIcon className="w-5 h-5" />,
    },
  ];

  return (
    <>
      <Head>
        <title>PRAISER - Dashboard</title>
        <meta name="description" content="Сервис для обработки прайсов поставщиков" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Layout title="Dashboard">
        <div className="space-y-6 animate-fade-in-up">
          {/* Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {metrics.map((metric, index) => (
              <MetricCard
                key={index}
                title={metric.title}
                value={metric.value}
                change={metric.change}
                icon={metric.icon}
              />
            ))}
          </div>

          {/* Welcome Section */}
          <div className="bg-gradient-to-r from-primary-50 to-purple-50 rounded-lg p-8 border border-primary-100 shadow-card">
            <h2 className="text-2xl font-bold text-text-primary mb-2">Добро пожаловать в PRAISER!</h2>
            <p className="text-text-secondary mb-4">
              Сервис для обработки прайсов поставщиков и управления ценами в интернет-магазинах.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                variant="primary"
                className="hover-lift"
              >
                Начать работу
              </Button>
              <Button
                variant="ghost"
                className="hover-lift"
              >
                Документация API
              </Button>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-bg-secondary border border-border-color rounded-lg p-6 shadow-card">
            <h2 className="text-lg font-semibold text-text-primary mb-4">
              Быстрые действия
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Button variant="primary" className="w-full hover-lift">
                Загрузить прайс
              </Button>
              <Button variant="secondary" className="w-full hover-lift">
                Авто-сопоставление
              </Button>
              <Button variant="secondary" className="w-full hover-lift">
                Экспортировать цены
              </Button>
              <Button variant="secondary" className="w-full hover-lift">
                Настройки
              </Button>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-bg-secondary border border-border-color rounded-lg p-6 shadow-card">
            <h2 className="text-lg font-semibold text-text-primary mb-4">
              Последняя активность
            </h2>
            <div className="space-y-4">
              {[
                {
                  title: 'Загружен прайс от Apple Supplier',
                  time: '10 минут назад',
                  type: 'success'
                },
                {
                  title: 'Авто-сопоставление завершено',
                  time: '25 минут назад',
                  type: 'success'
                },
                {
                  title: 'Экспорт для Demo WooCommerce Store',
                  time: '1 час назад',
                  type: 'info'
                },
                {
                  title: 'Обновление курсов валют',
                  time: '2 часа назад',
                  type: 'info'
                },
              ].map((activity, index) => (
                <div key={index} className="flex items-center justify-between py-3 border-b border-border-color last:border-b-0 hover:bg-bg-tertiary transition-colors duration-200">
                  <div className="flex items-center space-x-3">
                    <div className={clsx(
                      'w-2 h-2 rounded-full',
                      {
                        'bg-success-500': activity.type === 'success',
                        'bg-primary-500': activity.type === 'info',
                      }
                    )} />
                    <span className="text-sm text-text-primary">
                      {activity.title}
                    </span>
                  </div>
                  <span className="text-xs text-text-secondary">
                    {activity.time}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
}