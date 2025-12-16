# Установка и запуск проекта PRAISER

## Требования

- Node.js 18+
- Docker & Docker Compose
- PostgreSQL (или используйте Docker)
- Git

## Быстрый запуск с Docker

1. Клонируйте репозиторий:
```bash
git clone <repository-url>
cd praiser
```

2. Создайте файл окружения:
```bash
cp .env.example .env
```

3. Отредактируйте `.env` файл:
- `TELEGRAM_BOT_TOKEN` - токен вашего Telegram бота
- `DATABASE_URL` - строка подключения к PostgreSQL
- Настройте другие переменные по необходимости

4. Запустите все сервисы:
```bash
docker-compose up -d
```

5. Установите зависимости для бэкенда:
```bash
cd backend
npm install
```

6. Сгенерируйте Prisma клиент:
```bash
cd backend
npx prisma generate
```

7. Примените миграции базы данных:
```bash
cd backend
npx prisma migrate dev
```

8. Запустите бэкенд в режиме разработки:
```bash
cd backend
npm run start:dev
```

9. Установите зависимости для фронтенда:
```bash
cd frontend
npm install
```

10. Запустите фронтенд:
```bash
cd frontend
npm run dev
```

11. Установите зависимости для Telegram бота:
```bash
cd telegram-bot
npm install
```

12. Запустите Telegram бота:
```bash
cd telegram-bot
npm run dev
```

## Доступ к сервисам

После запуска все сервисы будут доступны по адресам:

- **Backend API**: http://localhost:3001
- **Frontend**: http://localhost:3000
- **API Документация**: http://localhost:3001/api/docs
- **Telegram Bot**: Используйте команду `/start` в Telegram

## Полная установка без Docker

Если вы хотите установить проект без Docker:

1. Установите PostgreSQL и создайте базу данных `praiser`
2. Следуйте шагам 6-8 для каждого сервиса
3. Убедитесь, что переменные окружения настроены правильно

## Структура проекта

```
praiser/
├── backend/          # NestJS API
├── frontend/         # Next.js веб-интерфейс
├── telegram-bot/      # Telegram бот
├── database/         # Миграции и схема Prisma
├── uploads/          # Загруженные файлы
└── docker-compose.yml  # Docker конфигурация
```

## Полезные команды

```bash
# Просмотр логов Docker
docker-compose logs -f

# Перезапуск всех сервисов
docker-compose down && docker-compose up -d

# Очистка
docker-compose down -v
```

## Возможные проблемы

1. **Проблема с портами**: Убедитесь, что порты 3000, 3001, 3002 не заняты
2. **Проблема с PostgreSQL**: Проверьте настройки подключения в `.env`
3. **Проблема с токеном**: Убедитесь, что токен бота корректный и имеет права

## Поддержка

Если возникли проблемы, проверьте:
1. Логи в Docker контейнерах
2. Документацию API по адресу http://localhost:3001/api/docs
3. Конфигурацию в файлах `.env`