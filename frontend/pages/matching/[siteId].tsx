import Head from 'next/head';
import { useState } from 'react';
import { useRouter } from 'next/router';
import { ArrowPathIcon, CheckIcon, XMarkIcon } from '@heroicons/react/24/outline';

export default function MatchingPage({ params }: { params: { siteId: string } }) {
  const router = useRouter();
  const siteId = parseInt(params.siteId);
  
  const [links, setLinks] = useState([
    {
      id: 1,
      siteProductId: 1,
      siteProduct: {
        id: 1,
        externalId: '123',
        name: 'Apple iPhone 15 256GB White',
        nameNormalized: 'apple iphone 15 256gb white',
        price: 1299.99,
        stock: 10,
        sku: 'IPHONE15-256-WHITE',
      },
      product: {
        id: 1,
        nameRaw: 'Apple iPhone 15 256 White (1Sim+eSim)',
        nameNormalized: 'apple iphone 15 256 white esim',
        finalPriceByn: 1429.99,
        supplier: {
          name: 'Apple Supplier',
        },
      },
      matchType: 'auto_name',
      confidence: 0.95,
    },
    {
      id: 2,
      siteProductId: 2,
      siteProduct: {
        id: 2,
        externalId: '124',
        name: 'Apple iPhone 15 512GB Black',
        nameNormalized: 'apple iphone 15 512gb black',
        price: 1499.99,
        stock: 5,
        sku: 'IPHONE15-512-BLACK',
      },
      product: null,
      matchType: null,
      confidence: null,
    },
  ]);

  return (
    <>
      <Head>
        <title>Сопоставление товаров - PRAISER</title>
        <meta name="description" content="Сопоставление товаров сайта с товарами поставщиков" />
      </Head>

      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          {/* Navigation */}
          <nav className="bg-white shadow-sm border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between h-16">
                <div className="flex items-center">
                  <h1 className="text-xl font-bold text-gray-900">PRAISER</h1>
                  <p className="text-sm text-gray-500 ml-2">Сопоставление товаров</p>
                </div>
                
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => router.push('/')}
                    className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-gray-500 hover:text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    Назад
                  </button>
                </div>
              </div>
            </div>
          </nav>

          {/* Header */}
          <div className="bg-white shadow">
            <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
              <div className="px-4 py-5">
                <h2 className="text-2xl font-bold text-gray-900">
                  Сопоставление для сайта ID: {siteId}
                </h2>
                <p className="mt-2 text-gray-600">
                  Здесь вы можете сопоставить товары вашего сайта с товарами от поставщиков.
                </p>
              </div>
            </div>
          </div>

          {/* Matching Controls */}
          <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
            <div className="bg-white shadow rounded-lg">
              <div className="px-4 py-5">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-medium text-gray-900">Управление сопоставлением</h3>
                  <button
                    onClick={() => {/* Логика авто-сопоставления */}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
                  >
                    Автоматическое сопоставление
                  </button>
                </div>
              </div>

              {/* Links Table */}
              <div className="overflow-x-auto shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
                <table className="min-w-full divide-y divide-gray-300">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Товар сайта
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Товар поставщика
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Тип сопоставления
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Уверенность
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Действия
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {links.map((link) => (
                      <tr key={link.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center space-x-2">
                            <div className="flex-shrink-0 w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center text-white font-medium">
                              {link.siteProduct.name}
                            </div>
                            <div className="text-sm text-gray-500">
                              {link.siteProduct.externalId}
                            </div>
                          </div>
                          <div className="flex-shrink-0 w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center text-white font-medium">
                              {link.product ? link.product.nameRaw : 'Не сопоставлен'}
                            </div>
                            <div className="text-sm text-gray-500">
                              {link.confidence ? `${(link.confidence * 100).toFixed(1)}%` : 'N/A'}
                            </div>
                          </div>
                          <div className="flex-shrink-0 w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center text-white font-medium">
                              <span className={`px-2 py-1 rounded text-xs font-medium ${
                                link.matchType === 'auto_name' ? 'bg-green-100 text-green-800' :
                                link.matchType === 'auto_sku' ? 'bg-blue-100 text-blue-800' :
                                link.matchType === 'manual' ? 'bg-purple-100 text-purple-800' :
                                'bg-gray-100 text-gray-800'
                              }`}>
                              {link.matchType === 'auto_name' ? 'Авто(имя)' :
                               link.matchType === 'auto_sku' ? 'Авто(SKU)' :
                               link.matchType === 'manual' ? 'Ручное' : 'N/A'}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <button className="text-indigo-600 hover:text-indigo-900">
                              <CheckIcon className="h-4 w-4" aria-hidden="true" />
                            </button>
                            <button className="text-red-600 hover:text-red-900">
                              <XMarkIcon className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}