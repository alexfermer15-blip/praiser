import Head from 'next/head';
import { useState } from 'react';
import { Layout } from '../../components/layout/Layout';
import { Button } from '../../components/ui/Button';
import { PlusIcon, EyeIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';

export default function SitesPage() {
  const [sites] = useState([
    { id: 1, name: 'Demo WooCommerce Store', type: 'woo', productCount: 2 },
    { id: 2, name: 'Demo Bitrix Site', type: 'bitrix', productCount: 1 },
  ]);

  const handleAddSite = () => {
    console.log('Добавить сайт');
  };

  const handleViewSite = (id: number) => {
    console.log('Просмотр сайта:', id);
  };

  const handleEditSite = (id: number) => {
    console.log('Редактировать сайт:', id);
  };

  const handleDeleteSite = (id: number) => {
    console.log('Удалить сайт:', id);
  };

  return (
    <>
      <Head>
        <title>Сайты - PRAISER</title>
        <meta name="description" content="Управление сайтами" />
      </Head>

      <Layout
        title="Сайты"
        actions={
          <Button onClick={handleAddSite}>
            <PlusIcon className="w-4 h-4" />
            Добавить сайт
          </Button>
        }
      >
        <div className="space-y-6">
          {/* Sites Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sites.map((site) => (
              <div key={site.id} className="bg-bg-secondary border border-border-color rounded-md shadow-sm">
                <div className="p-6">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center text-white font-medium">
                      <span className="text-xl">{site.type === 'woo' ? 'W' : 'B'}</span>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-medium text-text-primary">{site.name}</h3>
                      <p className="mt-1 text-sm text-text-secondary">
                        Тип: {site.type === 'woo' ? 'WooCommerce' : 'Bitrix'}
                      </p>
                      <p className="text-sm text-text-secondary">
                        Товаров: {site.productCount}
                      </p>
                    </div>
                  </div>
                  <div className="flex justify-between mt-4">
                    <div className="flex space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleViewSite(site.id)}
                      >
                        <EyeIcon className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEditSite(site.id)}
                      >
                        <PencilIcon className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteSite(site.id)}
                        className="text-error-600 hover:text-error-700 hover:bg-error-50"
                      >
                        <TrashIcon className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {sites.length === 0 && (
            <div className="text-center py-12">
              <div className="text-text-secondary text-lg mb-4">
                Пока нет сайтов
              </div>
              <Button onClick={handleAddSite}>
                <PlusIcon className="w-4 h-4" />
                Добавить первый сайт
              </Button>
            </div>
          )}
        </div>
      </Layout>
    </>
  );
}