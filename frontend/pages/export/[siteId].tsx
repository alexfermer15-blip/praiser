import Head from 'next/head';
import { useState } from 'react';
import { useRouter } from 'next/router';
import { ArrowDownTrayIcon, DocumentArrowDownIcon } from '@heroicons/react/24/outline';

export default function ExportPage({ params }: { params: { siteId: string } }) {
  const router = useRouter();
  const siteId = parseInt(params.siteId);
  
  const [isExporting, setIsExporting] = useState(false);
  const [exportType, setExportType] = useState<'woo' | 'bitrix'>('woo');

  const handleExport = async (type: 'woo' | 'bitrix') => {
    setIsExporting(true);
    
    try {
      // Здесь будет вызов API для экспорта
      const response = await fetch(`/api/export/${siteId}/${type}_prices_csv`);
      
      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${type}_prices_${siteId}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      } else {
        throw new Error('Export failed');
      }
    } catch (error) {
      console.error('Export error:', error);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <>
      <Head>
        <title>Экспорт цен - PRAISER</title>
        <meta name="description" content="Экспорт обновленных цен для сайта" />
      </Head>

      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <div className="sm:flex sm:items-center sm:justify-between">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-900">Экспорт цен</h1>
              <p className="text-sm text-gray-500 ml-2">Сайт ID: {siteId}</p>
            </div>
            
            <button
              onClick={() => router.push('/')}
              className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-gray-500 hover:text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Назад
            </button>
          </div>
        </nav>

          <div className="bg-white shadow overflow-hidden sm:rounded-md">
            <div className="px-4 py-5 sm:p-6">
              <h2 className="text-2xl font-bold text-gray-900">
                Экспорт обновленных цен
              </h2>
              <p className="mt-2 text-gray-600">
                Выберите формат экспорта для обновления цен на вашем сайте.
              </p>

              <div className="mt-6 space-y-4">
                <button
                  onClick={() => setExportType('woo')}
                  className={`w-full flex items-center justify-center px-6 py-4 border-2 rounded-lg ${
                    exportType === 'woo' 
                      ? 'border-indigo-500 bg-indigo-600 text-white' 
                      : 'border-gray-200 bg-white text-gray-700'
                  } hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500`}
                >
                  <DocumentArrowDownIcon className="h-8 w-8 mr-3" aria-hidden="true" />
                  <div className="text-left">
                    <div className="text-lg font-medium">WooCommerce</div>
                    <p className="text-sm text-gray-500">CSV файл для импорта в WooCommerce</p>
                  </div>
                </button>

                <button
                  onClick={() => setExportType('bitrix')}
                  className={`w-full flex items-center justify-center px-6 py-4 border-2 rounded-lg ${
                    exportType === 'bitrix' 
                      ? 'border-indigo-500 bg-indigo-600 text-white' 
                      : 'border-gray-200 bg-white text-gray-700'
                  } hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500`}
                >
                  <DocumentArrowDownIcon className="h-8 w-8 mr-3" aria-hidden="true" />
                  <div className="text-left">
                    <div className="text-lg font-medium">Bitrix</div>
                    <p className="text-sm text-gray-500">CSV файл для импорта в Bitrix</p>
                  </div>
                </button>
              </div>

              <button
                onClick={handleExport}
                disabled={isExporting || !exportType}
                className="w-full flex items-center justify-center px-6 py-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed mt-6"
              >
                {isExporting ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-indigo-600 border-t-transparent mr-3"></div>
                    Экспорт...
                  </>
                ) : (
                  <>
                    <ArrowDownTrayIcon className="h-5 w-5" aria-hidden="true" />
                    Экспортировать {exportType === 'woo' ? 'WooCommerce' : 'Bitrix'}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}