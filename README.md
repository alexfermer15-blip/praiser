# PRAISER - Сервис обработки прайсов поставщиков

![PRAISER Logo](https://via.placeholder.com/150x50/000000/FFFFFF?text=PRAISER)

Комплексный сервис для автоматизации обработки прайсов поставщиков с интеграцией Telegram бота.

## 🚀 Быстрый старт

### Требования
- Node.js 18+
- npm или yarn

### Установка и запуск
```bash
# 1. Клонирование репозитория
git clone <repository-url>
cd praiser

# 2. Установка зависимостей
npm install

# 3. Настройка переменных окружения
cp .env.example .env
# Отредактируйте .env файл с вашими настройками

# 4. Генерация Prisma клиента
cd backend && npx prisma generate

# 5. Заполнение базы данных демонстрационными данными
cd backend && npx ts-node prisma/seed.ts

# 6. Запуск бэкенда (порт 3001)
cd backend && npm run start:dev

# 7. Запуск фронтенда (порт 3000) - в новом терминале
cd frontend && npm run dev
```

### Docker запуск
```bash
# Запуск всех сервисов
docker-compose up -d
```

## 📋 Основные функции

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

## 🌐 Доступ к сервису

После запуска сервис будет доступен по адресам:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **Swagger Docs**: http://localhost:3001/api/docs
- **Health Check**: http://localhost:3001/api/auth/me

## 🔐 Аутентификация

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

## 📁 Структура проекта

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
├── docker-compose.yml     # Docker конфигурация
├── PROJECT_SUMMARY.md     # Детальная документация
└── README.md             # Этот файл
```

## ⚙️ Конфигурация

### Переменные окружения (.env)
```env
# База данных
SUPABASE_HOST=localhost
SUPABASE_DATABASE=sqlite
SUPABASE_USER=praiser
SUPABASE_PASSWORD=praiser123
SUPABASE_PORT=5432
SUPABASE_SSL=false
SUPABASE_ANON_KEY=demo-key

# Telegram бот
TELEGRAM_BOT_TOKEN=YOUR_BOT_TOKEN

# API
API_BASE_URL=http://localhost:3001
FILE_UPLOAD_DIR=./uploads
```

### Настройка для продакшена
```env
# PostgreSQL для продакшена
SUPABASE_HOST=your-host.supabase.co
SUPABASE_DATABASE=postgres
SUPABASE_USER=postgres
SUPABASE_PASSWORD=your-password
SUPABASE_PORT=5432
SUPABASE_SSL=true
SUPABASE_ANON_KEY=your-anon-key
```

## 🧪 Тестовые файлы

В папке `uploads/` находятся тестовые файлы:
- `test-apple-prices.txt` - Текстовый прайс Apple
- `test-garmin-prices.csv` - Табличный прайс Garmin

## 🔧 Разработка

### Запуск в режиме разработки
```bash
# Backend с hot reload
cd backend && npm run start:dev

# Frontend с hot reload  
cd frontend && npm run dev
```

### Тестирование
```bash
# Запуск тестов
npm test

# Тестирование с покрытием
npm run test:cov
```

### Линтинг
```bash
# Проверка кода
npm run lint

# Автофикс
npm run lint:fix
```

## 📊 Мониторинг

### Логи
- **Backend**: Консоль NestJS с детальными логами
- **Frontend**: Консоль браузера и терминал Next.js
- **Database**: Логи Prisma запросов

### Метрики
- Загружено товаров: 10 Apple, 10 Garmin
- Успешно обработано: 20 товаров
- Сопоставлено: 3 связи
- Экспортировано: CSV файлы для Woo и Bitrix

## 🚀 Развертывание

### Production сборка
```bash
# Сборка бэкенда
cd backend && npm run build

# Сборка фронтенда
cd frontend && npm run build
```

### Docker
```bash
# Сборка и запуск Docker образов
docker-compose -f docker-compose.prod.yml up --build
```

## 🔒 Безопасность

### Аутентификация
- Bearer токены для API доступа
- Валидация входных данных
- Защита от SQL инъекций через Prisma

### Рекомендации
- Используйте сложные API токены
- Регулярно обновляйте зависимости
- Настройте HTTPS для продакшена
- Ограничьте доступ по IP при необходимости

## 🤝 Поддержка

### Частые проблемы

1. **Prisma ошибки**:
   ```bash
   npx prisma generate
   npx prisma db push
   ```

2. **Проблемы с портами**:
   - Убедитесь что порты 3000 и 3001 свободны
   - Проверьте firewall настройки

3. **Ошибки TypeScript**:
   ```bash
   npm run build
   # Проверьте типы в IDE
   ```

### Получение помощи
1. Проверьте [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) для детальной информации
2. Изучите Swagger документацию: http://localhost:3001/api/docs
3. Проверьте логи в консоли

## 📝 Лицензия

MIT License - свободно для коммерческого использования

## 🔄 Версии

- **Node.js**: 18+
- **NestJS**: 10.x
- **Next.js**: 14.x
- **Prisma**: 5.x
- **TypeScript**: 5.x

---

**PRAISER** - Ваш надежный помощник в автоматизации обработки прайсов! 🎯