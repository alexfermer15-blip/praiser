# PRAISER - Сервис обработки прайсов поставщиков

## Обзор

PRAISER - это комплексный сервис для автоматизации обработки прайсов поставщиков с интеграцией Telegram бота. Сервис позволяет загружать прайсы в различных форматах, конвертировать валюты, применять наценки, сопоставлять товары и экспортировать обновленные цены для популярных CMS.

## Архитектура

### Backend (NestJS + TypeScript)
- **Порт**: 3001
- **База данных**: SQLite (для разработки) / PostgreSQL (для продакшена)
- **ORM**: Prisma
- **Аутентификация**: Bearer токены
- **Документация**: Swagger UI по адресу http://localhost:3001/api/docs

### Frontend (Next.js + React)
- **Порт**: 3000
- **CSS**: Tailwind CSS
- **Статус**: Работает по адресу http://localhost:3000

### Telegram Bot
- **Интеграция**: Node.js с Telegraf
- **Функциональность**: Загрузка и обработка прайсов, экспорт цен

## Основные функции

### 1. Обработка прайсов поставщиков
- **Текстовые прайсы**: Парсинг формата Apple (название + цена)
- **Табличные прайсы**: Поддержка CSV/Excel с настраиваемыми колонками
- **Автоматическое распознавание**: Извлечение памяти, цвета, типа SIM для телефонов

### 2. Конвертация валют и наценки
- **Курсы валют**: Автоматическое получение курса USD/BYN от НБ РБ
- **Правила наценки**: Гибкая система правил (проценты или фиксированная сумма)
- **Кэширование**: Кэш курсов валют на 24 часа

### 3. Сопоставление товаров
- **Автоматическое**: По SKU и названию с алгоритмом схожести
- **Ручное**: Веб-интерфейс для ручного сопоставления
- **Уверенность匹配**: Оценка качества сопоставления от 0 до 1

### 4. Экспорт цен
- **WooCommerce**: CSV с колонками ID, Regular price, Stock
- **Bitrix**: CSV с колонками ID, PRICE, QUANTITY
- **Гибкие профили**: Настраиваемые профили экспорта

## Структура базы данных

### Основные таблицы:
- `suppliers` - Поставщики
- `sites` - Сайты/магазины (WooCommerce, Bitrix)
- `products` - Унифицированный каталог товаров поставщиков
- `site_products` - Товары сайтов
- `product_links` - Связи между товарами сайтов и поставщиков
- `pricing_rules` - Правила наценки
- `supplier_mappings` - Маппинг колонок для табличных прайсов
- `export_profiles` - Профили экспорта

## API Эндпоинты

### Аутентификация
- `POST /api/auth/generate-api-token` - Генерация API токена
- `GET /api/auth/me` - Информация о пользователе

### Поставщики
- `GET /api/suppliers` - Список поставщиков
- `POST /api/suppliers` - Создание поставщика
- `GET /api/suppliers/:id` - Информация о поставщике

### Сайты
- `GET /api/sites` - Список сайтов
- `POST /api/sites` - Создание сайта
- `GET /api/sites/:id` - Информация о сайте

### Обработка прайсов
- `POST /api/parsing/upload/:supplierId` - Загрузка файла прайса
- `POST /api/parsing/process/:priceListId` - Обработка загруженного прайса
- `GET /api/parsing/exchange-rate` - Текущий курс USD/BYN

### Ценообразование
- `GET /api/pricing/rules` - Правила наценки
- `POST /api/pricing/rules` - Создание правила
- `POST /api/pricing/apply` - Применение наценки

### Сопоставление
- `POST /api/matching/auto` - Автоматическое сопоставление
- `GET /api/matching/links/:siteId` - Связи товаров сайта

### Экспорт
- `GET /api/export/:siteId/woo_prices_csv` - Экспорт для WooCommerce
- `GET /api/export/:siteId/bitrix_prices_csv` - Экспорт для Bitrix

## Тестирование

### Демонстрационные данные
- **API токен**: `demo-api-token-12345`
- **Поставщики**: Apple Distributor, Garmin Official
- **Сайты**: Tech Store (WooCommerce), Sport Shop (Bitrix)

### Примеры запросов

#### Загрузка текстового прайса:
```bash
curl -X POST "http://localhost:3001/api/parsing/upload/1" \
  -H "Authorization: Bearer demo-api-token-12345" \
  -F "file=@uploads/test-apple-prices.txt" \
  -F "mode=text"
```

#### Обработка прайса:
```bash
curl -X POST "http://localhost:3001/api/parsing/process/FILE_ID" \
  -H "Authorization: Bearer demo-api-token-12345"
```

#### Автоматический матчинг:
```bash
curl -X POST "http://localhost:3001/api/matching/auto" \
  -H "Authorization: Bearer demo-api-token-12345" \
  -H "Content-Type: application/json" \
  -d '{"siteId": 1, "supplierId": 1}'
```

#### Экспорт для WooCommerce:
```bash
curl -X GET "http://localhost:3001/api/export/1/woo_prices_csv" \
  -H "Authorization: Bearer demo-api-token-12345"
```

## Запуск проекта

### Требования
- Node.js 18+
- npm или yarn

### Установка и запуск
```bash
# Клонирование репозитория
git clone <repository-url>
cd praiser

# Установка зависимостей
npm install

# Запуск бэкенда
cd backend
npm run start:dev

# Запуск фронтенда (в новом терминале)
cd frontend
npm run dev

# Заполнение базы данных демонстрационными данными
cd backend
npx ts-node prisma/seed.ts
```

### Docker
```bash
# Запуск всех сервисов
docker-compose up -d
```

## Файлы конфигурации

### .env
```env
SUPABASE_HOST=localhost
SUPABASE_DATABASE=sqlite
SUPABASE_USER=praiser
SUPABASE_PASSWORD=praiser123
SUPABASE_PORT=5432
SUPABASE_SSL=false
SUPABASE_ANON_KEY=demo-key

TELEGRAM_BOT_TOKEN=YOUR_BOT_TOKEN
API_BASE_URL=http://localhost:3001
FILE_UPLOAD_DIR=./uploads
```

## Структура проекта

```
praiser/
├── backend/                 # NestJS бэкенд
│   ├── src/
│   │   ├── auth/          # Аутентификация
│   │   ├── suppliers/      # Управление поставщиками
│   │   ├── sites/          # Управление сайтами
│   │   ├── products/       # Товары
│   │   ├── pricing/        # Ценообразование
│   │   ├── parsing/        # Парсинг прайсов
│   │   ├── matching/       # Сопоставление товаров
│   │   ├── export/         # Экспорт
│   │   ├── telegram/       # Telegram бот
│   │   └── database/       # База данных
│   ├── prisma/             # Схемы и миграции
│   └── uploads/            # Загруженные файлы
├── frontend/               # Next.js фронтенд
│   ├── pages/              # Страницы
│   ├── components/         # Компоненты
│   └── styles/            # Стили
├── database/              # Общие схемы БД
├── uploads/               # Тестовые файлы
└── docker-compose.yml     # Docker конфигурация
```

## Возможности для развития

1. **Поддержка更多 форматов**: JSON, XML, API интеграции
2. **Расширенная аналитика**: Отчеты по динамике цен
3. **Машинное обучение**: Улучшение алгоритмов сопоставления
4. **Интеграции**: Прямая интеграция с WooCommerce/Bitrix API
5. **Мультиязычность**: Поддержка разных языков интерфейса

## Технические особенности

- **Масштабируемость**: Микросервисная архитектура
- **Безопасность**: JWT токены, валидация данных
- **Производительность**: Кэширование, оптимизированные запросы
- **Мониторинг**: Логирование, обработка ошибок
- **Тестирование**: Seed данные для демонстрации

## Лицензия

MIT License

## Контакты

Для связи и поддержки: [контактная информация]