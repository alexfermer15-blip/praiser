import Head from 'next/head';
import { useRouter } from 'next/router';
import { PraisserLogo } from './PraisserLogo';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const router = useRouter();

  const isActive = (href: string) => {
    return router.pathname === href;
  };

  return (
    <>
      <Head>
        <title>PRAISER - Сервис обработки прайсов</title>
        <meta name="description" content="Сервис для обработки прайсов поставщиков" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gray-50">
        {/* Navigation */}
        <nav className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <PraisserLogo className="h-8 w-auto" />
                <h1 className="text-xl font-bold text-gray-900 ml-2">PRAISER</h1>
                <p className="text-sm text-gray-500">Сервис обработки прайсов поставщиков</p>
              </div>
              
              <div className="flex items-center space-x-4">
                <a
                  href="/"
                  className={`inline-flex items-center px-3 py-2 border-b-2 text-sm font-medium rounded-md ${
                    isActive('/') 
                      ? 'border-indigo-500 text-indigo-600' 
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  Главная
                </a>
                <a
                  href="/suppliers"
                  className={`inline-flex items-center px-3 py-2 border-b-2 text-sm font-medium rounded-md ${
                    isActive('/suppliers') 
                      ? 'border-indigo-500 text-indigo-600' 
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  Поставщики
                </a>
                <a
                  href="/sites"
                  className={`inline-flex items-center px-3 py-2 border-b-2 text-sm font-medium rounded-md ${
                    isActive('/sites') 
                      ? 'border-indigo-500 text-indigo-600' 
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  Сайты
                </a>
                <a
                  href="/pricing"
                  className={`inline-flex items-center px-3 py-2 border-b-2 text-sm font-medium rounded-md ${
                    isActive('/pricing') 
                      ? 'border-indigo-500 text-indigo-600' 
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  Ценообразование
                </a>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1">
          {children}
        </main>
      </div>
    </>
  );
}