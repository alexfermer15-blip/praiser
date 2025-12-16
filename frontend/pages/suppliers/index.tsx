import Head from 'next/head';
import { useState } from 'react';
import { Layout } from '../../components/layout/Layout';
import { SupplierCard } from '../../components/business/SupplierCard';
import { Button } from '../../components/ui/Button';
import { PlusIcon } from '@heroicons/react/24/outline';

export default function SuppliersPage() {
  const [suppliers] = useState([
    {
      id: 1,
      name: 'Apple Supplier',
      defaultCurrency: 'USD',
      productCount: 2,
      mappingProgress: 85,
      lastUpdate: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 часа назад
    },
    {
      id: 2,
      name: 'Garmin Supplier',
      defaultCurrency: 'USD',
      productCount: 1,
      mappingProgress: 62,
      lastUpdate: new Date(Date.now() - 24 * 60 * 60 * 1000), // 24 часа назад
    },
  ]);

  const handleAddSupplier = () => {
    console.log('Добавить поставщика');
  };

  const handleEditSupplier = (id: number) => {
    console.log('Редактировать поставщика:', id);
  };

  const handleDeleteSupplier = (id: number) => {
    console.log('Удалить поставщика:', id);
  };

  const handleViewProducts = (id: number) => {
    console.log('Просмотр товаров поставщика:', id);
  };

  return (
    <>
      <Head>
        <title>Поставщики - PRAISER</title>
        <meta name="description" content="Управление поставщиками" />
      </Head>

      <Layout
        title="Поставщики"
        actions={
          <Button onClick={handleAddSupplier}>
            <PlusIcon className="w-4 h-4" />
            Добавить поставщика
          </Button>
        }
      >
        <div className="space-y-6">
          {/* Suppliers Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {suppliers.map((supplier) => (
              <SupplierCard
                key={supplier.id}
                supplier={supplier}
                onEdit={() => handleEditSupplier(supplier.id)}
                onDelete={() => handleDeleteSupplier(supplier.id)}
                onViewProducts={() => handleViewProducts(supplier.id)}
              />
            ))}
          </div>

          {/* Empty State */}
          {suppliers.length === 0 && (
            <div className="text-center py-12">
              <div className="text-text-secondary text-lg mb-4">
                Пока нет поставщиков
              </div>
              <Button onClick={handleAddSupplier}>
                <PlusIcon className="w-4 h-4" />
                Добавить первого поставщика
              </Button>
            </div>
          )}
        </div>
      </Layout>
    </>
  );
}