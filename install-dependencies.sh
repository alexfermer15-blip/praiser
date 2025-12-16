#!/bin/bash

echo "Установка зависимостей для проекта PRAISER..."

# Установка зависимостей для backend
echo "Установка зависимостей для backend..."
cd backend
npm install
npx prisma generate
cd ..

# Установка зависимостей для frontend
echo "Установка зависимостей для frontend..."
cd frontend
npm install
cd ..

# Установка зависимостей для telegram-bot
echo "Установка зависимостей для telegram-bot..."
cd telegram-bot
npm install
cd ..

echo "Все зависимости установлены!"
echo "Для запуска проекта выполните: docker-compose up -d"